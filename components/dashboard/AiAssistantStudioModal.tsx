"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  X,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  Layers,
  QrCode,
  Link2,
  Loader2,
  Copy,
  Check,
  Download,
  AlertCircle,
  GripVertical,
  Search,
  ArrowUp,
  RotateCcw,
  Pen,
  ExternalLink,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  aiAssistantApi,
  AiAssistantStatus,
  AiGenerationResult,
  AiGeneratedForm,
  AiGeneratedQr,
  AiGeneratedLink,
} from "@/lib/aiAssistantApi";
import { formsApi, normalizeFieldType } from "@/lib/formsApi";
import { qrCodesApi, QrCodeType, QrDotStyle, QrCornerStyle } from "@/lib/qrCodesApi";
import { linksApi } from "@/lib/linksApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { afterEffect } from "@/lib/deferred";

interface AiAssistantStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "auto" | "form" | "qr" | "link";
  onApplyToForm?: (formData: AiGeneratedForm) => void;
}

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  timestamp: Date;
  asset?: {
    type: "form" | "qr" | "link";
    title: string;
    slug: string;
    url?: string;
    id?: string;
    summary?: string;
    data?: unknown;
  };
}

interface QrDownloadData {
  content?: string;
  foreground?: string;
  background?: string;
  dotStyle?: string;
  cornerStyle?: string;
}

const uniqueId = (prefix: string) => `${prefix}-${Date.now().toString(36)}`;
const randomSuffix = () => Math.random().toString(36).substring(2, 6);

export function AiAssistantStudioModal({
  isOpen,
  onClose,
  defaultMode = "auto",
  onApplyToForm,
}: AiAssistantStudioModalProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { showToast, activeWorkspacePlan, activeWorkspaceRole } = useDashboard();
  const { language } = useLanguage();
  const isFr = language === "fr";

  const mode = defaultMode;
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<AiAssistantStatus | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Historique conversationnel
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Initialisation du message d'accueil
  useEffect(() => {
    if (messages.length > 0) return;
    const cancel = afterEffect(() => {
      setMessages((prev) =>
        prev.length > 0 ? prev : [
        {
          id: "welcome",
          sender: "assistant",
          text: isFr
            ? "Salut ! Je suis Blipzy AI, ton copilote pour booster tes conversions et gérer tes signaux numériques.\n\nPose-moi tes questions, brainstormons sur ta stratégie marketing ou dis-moi directement ce que tu souhaites concevoir (liens courts, QR codes stylisés, formulaires intelligents...)."
            : "Hey! I'm Blipzy AI, your co-pilot for boosting conversions and managing your digital signals.\n\nAsk me anything, let's brainstorm growth ideas, or tell me directly what you'd like to create (short links, custom QR codes, smart forms...).",
          timestamp: new Date(),
        },
        ]
      );
    });
    return cancel;
  }, [isFr, messages.length]);

  // Défilement automatique vers le dernier message
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages, isGenerating]);

  // Suggestions rapides sous forme de pills
  const quickPrompts = [
    {
      title: isFr ? "💡 Booster mes conversions" : "💡 Growth tips",
      prompt: isFr
        ? "Donne-moi 3 idées créatives pour booster les clics et conversions avec mes liens et QR codes Blipzy."
        : "Give me 3 creative tips to boost clicks and conversions with my Blipzy links and QR codes.",
      mode: "auto" as const,
    },
    {
      title: isFr ? "Lien court WhatsApp" : "WhatsApp short link",
      prompt: isFr
        ? "Crée un lien court pour ma boutique WhatsApp https://wa.me/22900000000 avec le tag promo"
        : "Create a short link for WhatsApp https://wa.me/22900000000 with summer campaign tag",
      mode: "link" as const,
    },
    {
      title: isFr ? "QR Code WiFi bureau" : "Office WiFi QR",
      prompt: isFr
        ? "Génère un QR code de connexion WiFi pour le bureau avec le mot de passe BlipzyHighSpeed2026"
        : "Generate a WiFi QR code for office guest network with password BlipzyHighSpeed2026",
      mode: "qr" as const,
    },
    {
      title: isFr ? "Formulaire avis client" : "Customer survey form",
      prompt: isFr
        ? "Crée un formulaire d'avis client avec note globale sur 5, questions de service et contact"
        : "Create a customer satisfaction questionnaire with 5-star rating, comments and email",
      mode: "form" as const,
    },
  ];

  // Vérification de licence
  useEffect(() => {
    if (!isOpen) return;
    const cancel = afterEffect(() => {
      setIsCheckingStatus(true);
      setError(null);
    });
    aiAssistantApi
      .getStatus()
      .then((res) => {
        setStatus(res);
      })
      .finally(() => {
        setIsCheckingStatus(false);
      });
    return cancel;
  }, [isOpen]);

  // Résolution multi-niveaux du statut Pro / Business / Admin
  const userPlan = (user?.plan || "").toUpperCase();
  const wsPlan = (activeWorkspacePlan || "").toUpperCase();
  const userRole = (user?.role || "").toUpperCase();
  const wsRole = (activeWorkspaceRole || "").toUpperCase();

  let storedPlan = "";
  let storedRole = "";
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("blipzy_user");
      if (raw) {
        const u = JSON.parse(raw);
        storedPlan = (u?.plan || "").toUpperCase();
        storedRole = (u?.role || "").toUpperCase();
      }
    } catch {}
  }

  const isProByContext =
    userPlan === "PRO" ||
    userPlan === "BUSINESS" ||
    wsPlan === "PRO" ||
    wsPlan === "BUSINESS" ||
    storedPlan === "PRO" ||
    storedPlan === "BUSINESS" ||
    userRole === "ADMIN" ||
    wsRole === "ADMIN" ||
    storedRole === "ADMIN";

  const hasAccess = Boolean(status?.hasProAccess || status?.role === "ADMIN" || isProByContext);

  if (!isOpen) return null;

  // Création concrète de l'actif en base de données
  const createAssetFromData = async (assetResult?: AiGenerationResult | null): Promise<{
    type: "form" | "qr" | "link";
    title: string;
    slug: string;
    url?: string;
    id?: string;
  }> => {
    if (!assetResult) {
      throw new Error(isFr ? "Aucune donnée générée par l'IA." : "No AI data generated.");
    }

    const assetType = assetResult.type || (mode === "qr" ? "qr" : mode === "form" ? "form" : "link");

    if (assetType === "form") {
      const formData = (assetResult.data || {}) as AiGeneratedForm;
      if (onApplyToForm) {
        onApplyToForm(formData);
        showToast(isFr ? "Formulaire injecté dans l'éditeur !" : "Form applied to editor!", "success");
        return {
          type: "form",
          title: formData.title || "Formulaire Blipzy",
          slug: formData.slug || "form",
        };
      }

      let currentSlug = formData.slug || uniqueId("form");
      let created;
      try {
        created = await formsApi.create({
          title: formData.title || (isFr ? "Nouveau formulaire IA" : "New AI Form"),
          description: formData.description,
          slug: currentSlug,
          submitButtonText: formData.submitButtonText || (isFr ? "Envoyer" : "Submit"),
          successMessage: formData.successMessage || (isFr ? "Merci pour votre réponse !" : "Thank you for your response!"),
          isExamMode: Boolean(formData.isExamMode),
          timeLimitMinutes: formData.timeLimitMinutes || undefined,
          blockCopyPaste: Boolean(formData.blockCopyPaste),
          fieldsConfig: (formData.fieldsConfig || []).map((field) => ({
            ...field,
            type: normalizeFieldType(field.type),
          })),
        });
      } catch (rawError) {
   const e = asCaughtError(rawError);
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${randomSuffix()}`;
          created = await formsApi.create({
            title: formData.title || (isFr ? "Nouveau formulaire IA" : "New AI Form"),
            description: formData.description,
            slug: currentSlug,
            submitButtonText: formData.submitButtonText || (isFr ? "Envoyer" : "Submit"),
            successMessage: formData.successMessage || (isFr ? "Merci pour votre réponse !" : "Thank you for your response!"),
            isExamMode: Boolean(formData.isExamMode),
            timeLimitMinutes: formData.timeLimitMinutes || undefined,
            blockCopyPaste: Boolean(formData.blockCopyPaste),
            fieldsConfig: (formData.fieldsConfig || []).map((field) => ({
              ...field,
              type: normalizeFieldType(field.type),
            })),
          });
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 Formulaire créé avec succès !" : "🎉 Form created successfully!", "success");
      return {
        type: "form",
        title: created.form?.title || formData.title,
        slug: created.slug || currentSlug,
        id: created.id,
        url: `/forms/${created.slug || currentSlug}`,
      };
    } else if (assetType === "qr") {
      const qrData = (assetResult.data || {}) as AiGeneratedQr;
      let currentSlug = qrData.slug || uniqueId("qr");
      let created;
      try {
        created = await qrCodesApi.create({
          title: qrData.title || (isFr ? "QR Code IA" : "AI QR Code"),
          slug: currentSlug,
          type: (qrData.type || "URL") as QrCodeType,
          content: qrData.content || qrData.destinationUrl || "https://blipzy.link",
          destinationUrl: qrData.destinationUrl || (qrData.type === "URL" ? qrData.content : undefined),
          isDynamic: qrData.isDynamic !== false,
          foreground: qrData.foreground || "#071426",
          background: qrData.background || "#FFFFFF",
          dotStyle: (qrData.dotStyle || "ROUNDED") as QrDotStyle,
          cornerStyle: (qrData.cornerStyle || "ROUNDED") as QrCornerStyle,
        });
      } catch (rawError) {
   const e = asCaughtError(rawError);
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${randomSuffix()}`;
          created = await qrCodesApi.create({
            title: qrData.title || (isFr ? "QR Code IA" : "AI QR Code"),
            slug: currentSlug,
            type: (qrData.type || "URL") as QrCodeType,
            content: qrData.content || qrData.destinationUrl || "https://blipzy.link",
            destinationUrl: qrData.destinationUrl || (qrData.type === "URL" ? qrData.content : undefined),
            isDynamic: qrData.isDynamic !== false,
            foreground: qrData.foreground || "#071426",
            background: qrData.background || "#FFFFFF",
            dotStyle: (qrData.dotStyle || "ROUNDED") as QrDotStyle,
            cornerStyle: (qrData.cornerStyle || "ROUNDED") as QrCornerStyle,
          });
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 QR Code créé avec succès !" : "🎉 QR code created successfully!", "success");
      return {
        type: "qr",
        title: qrData.title,
        slug: created.slug || currentSlug,
        id: created.id,
        url: `/qr/${created.slug || currentSlug}`,
      };
    } else {
      const linkData = (assetResult.data || {}) as AiGeneratedLink;
      let currentSlug = linkData.slug || uniqueId("link");
      let targetUrl = linkData.originalUrl;
      if (!targetUrl || !targetUrl.startsWith("http")) {
        const urlMatch = prompt.match(/https?:\/\/[^\s]+/i);
        targetUrl = urlMatch ? urlMatch[0] : "https://blipzy.link";
      }

      let createdLink: Awaited<ReturnType<typeof linksApi.create>>["link"] | undefined;
      try {
        const res = await linksApi.create({
          title: linkData.title || (isFr ? "Lien Court IA" : "AI Short Link"),
          originalUrl: targetUrl,
          slug: currentSlug,
          utmSource: linkData.utmSource || undefined,
          utmMedium: linkData.utmMedium || undefined,
          utmCampaign: linkData.utmCampaign || undefined,
        });
        createdLink = res.link;
      } catch (rawError) {
   const e = asCaughtError(rawError);
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${randomSuffix()}`;
          const res = await linksApi.create({
            title: linkData.title || (isFr ? "Lien Court IA" : "AI Short Link"),
            originalUrl: targetUrl,
            slug: currentSlug,
            utmSource: linkData.utmSource || undefined,
            utmMedium: linkData.utmMedium || undefined,
            utmCampaign: linkData.utmCampaign || undefined,
          });
          createdLink = res.link;
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 Lien court créé avec succès !" : "🎉 Short link created successfully!", "success");
      return {
        type: "link",
        title: linkData.title,
        slug: createdLink?.slug || currentSlug,
        id: createdLink?.id,
        url: `https://blipzy.link/${createdLink?.slug || currentSlug}`,
      };
    }
  };

  // Traitement d'envoi du message utilisateur
  const handleSendMessage = async (textToSend?: string) => {
    const activeText = (textToSend || prompt).trim();
    if (!activeText || isGenerating) return;

    setError(null);
    setPrompt("");

    // 1. Ajouter le message utilisateur à la conversation
    const userMsg: ChatMessage = {
      id: uniqueId("user"),
      sender: "user",
      text: activeText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      // 2. Préparer l'historique conversationnel récent (derniers 8 messages)
      const recentHistory = messages.slice(-8).map((m) => ({
        role: (m.sender === "assistant" ? "assistant" : "user") as "user" | "assistant",
        content: m.text,
      }));

      // 3. Appel génération IA avec la langue active de l'utilisateur et l'historique
      const currentLang = isFr ? "fr" : "en";
      const res = await aiAssistantApi.generate(activeText, mode, currentLang, recentHistory);
      const generated = res?.result;

      // 4. Distinction nette : Discussion pure vs Création concrète d'actif
      if (generated?.type === "chat" || !generated?.data) {
        // Discussion / Idées / Conseils : PAS de création en base de données
        const assistantMsg: ChatMessage = {
          id: uniqueId("assistant"),
          sender: "assistant",
          text: generated?.summary || (isFr ? "Je suis à votre écoute ! De quoi aimeriez-vous discuter ?" : "I'm listening! What would you like to discuss?"),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        // Consigne explicite de création détectée : création de la ressource en DB
        const createdAsset = await createAssetFromData(generated);

        const assistantMsg: ChatMessage = {
          id: uniqueId("assistant"),
          sender: "assistant",
          text: generated?.summary || (isFr ? "C'est prêt ! Voici votre ressource créée :" : "Done! Here is your created asset:"),
          timestamp: new Date(),
          asset: {
            ...createdAsset,
            summary: generated?.summary,
            data: generated?.data,
          },
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      if (err?.isPlanRestricted) {
        setStatus((prev) => (prev ? { ...prev, hasProAccess: false } : null));
      }
      const errMsg = err?.message || (isFr ? "Désolé, une erreur est survenue lors de l'échange." : "Interaction failed.");
      setError(errMsg);
      setMessages((prev) => [
        ...prev,
        {
          id: uniqueId("assistant-err"),
          sender: "assistant",
          text: isFr
            ? `Oups : ${errMsg}`
            : `Oops: ${errMsg}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    showToast(isFr ? "Copié dans le presse-papier !" : "Copied to clipboard!", "success");
  };

  const handleDownloadQr = async (assetData: unknown, title: string) => {
    if (!assetData || typeof assetData !== "object") return;
    const qr = assetData as QrDownloadData;
    await downloadStyledQr({
      title: title || "QR Code Blipzy",
      data: qr.content || "https://blipzy.link",
      foreground: qr.foreground || "#071426",
      background: qr.background || "#FFFFFF",
      dotStyle: qr.dotStyle || "ROUNDED",
      cornerStyle: qr.cornerStyle || "ROUNDED",
      format: "png",
    });
    showToast(isFr ? "QR Code téléchargé !" : "QR Code downloaded!", "success");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle Backing Click Area (non-obstructive) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
          />

          {/* RIGHT-SIDE FLYOUT DRAWER (DOCKED STRICTLY TO THE RIGHT EDGE - AI_Assistant.png) */}
          <motion.aside
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] max-w-[100vw] h-full sm:h-screen bg-[#071426] border-l border-[#2563EB]/40 shadow-[-15px_0_60px_rgba(3,8,18,0.95),-2px_0_20px_rgba(37,99,235,0.2)] flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Top Luminous Ambient Bar */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#45B8F5] to-transparent opacity-90" />

            {/* HEADER AREA */}
            <div className="relative px-5 pt-4 pb-3 flex items-center justify-between shrink-0 bg-[#071426]/80 backdrop-blur-md">
              {/* Organic Fluid Glowing Orb (Blipzy Colors: Electric Blue & Signal Cyan) */}
              <div className="relative flex items-center gap-3">
                <div className="relative w-11 h-11 flex items-center justify-center">
                  {/* Outer fluid blurred glow */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#45B8F5] to-white/80 blur-md opacity-80 animate-pulse" />
                  {/* Core morphing sphere */}
                  <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#45B8F5] via-[#2563EB] to-[#0A1A33] shadow-inner flex items-center justify-center border border-white/20">
                    <div className="absolute top-1.5 left-2 w-3 h-2 rounded-full bg-white/70 blur-[1px]" />
                    <Sparkles className="w-4 h-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-heading font-extrabold text-white tracking-tight">
                      Blipzy AI
                    </span>
                    <span className="px-1.5 py-0.2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[9px] font-mono font-bold tracking-wider">
                      PRO
                    </span>
                  </div>
                  <span className="text-[10px] text-[#94A3B8] font-mono">
                    {isGenerating ? (isFr ? "En train d'écrire..." : "Thinking...") : "Online"}
                  </span>
                </div>
              </div>

              {/* Action Buttons: Grip/Menu & Close */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  title={isFr ? "Nouvelle conversation" : "New Chat"}
                >
                  <GripVertical className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  title={isFr ? "Fermer" : "Close"}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CHECKING STATUS LOADING OR NON-PRO PAYWALL */}
            {isCheckingStatus && !isProByContext ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6">
                <Loader2 className="w-7 h-7 text-[#45B8F5] animate-spin" />
                <p className="text-xs font-mono text-[#94A3B8]">
                  {isFr ? "Validation des accès Pro..." : "Checking license..."}
                </p>
              </div>
            ) : !hasAccess ? (
              /* NON-PRO UPGRADE VIEW DOCKED INSIDE PANEL */
              <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-5">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#2563EB]/30 blur-xl animate-pulse" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/40 to-[#45B8F5]/30 border border-[#45B8F5]/50 flex items-center justify-center text-[#45B8F5]">
                    <Lock className="w-6 h-6" />
                  </div>
                </div>

                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                    {isFr ? "Réservé au Forfait Pro" : "Pro Plan Exclusive"}
                  </span>
                  <h3 className="mt-3 text-lg font-heading font-extrabold text-white">
                    {isFr ? "Débloquez l'Assistant IA Blipzy" : "Unlock Blipzy AI"}
                  </h3>
                  <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed">
                    {isFr
                      ? "Générez vos liens courts personnalisés, QR codes de marque et formulaires complets par simple consigne textuelle."
                      : "Create custom short links, styled QR codes, and forms instantly from chat prompts."}
                  </p>
                </div>

                <Link
                  href="/app/billing"
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-xs font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isFr ? "Passer au Plan Pro (30j Gratuit)" : "Upgrade to Pro"}</span>
                </Link>
              </div>
            ) : (
              /* CHAT STREAM (LIKE AI_Assistant.png) */
              <>
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                  {messages.map((msg) => {
                    const isAssistant = msg.sender === "assistant";

                    return (
                      <div
                        key={msg.id}
                        className={`group relative flex flex-col ${
                          isAssistant ? "items-start" : "items-end"
                        }`}
                      >
                        {/* Message Bubble */}
                        <div
                          className={`max-w-[88%] text-xs sm:text-sm leading-relaxed ${
                            isAssistant
                              ? "p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-[#E2E8F0] shadow-sm whitespace-pre-line"
                              : "p-3.5 rounded-2xl bg-[#0E2442] border border-[#2563EB]/40 text-white shadow-md"
                          }`}
                        >
                          {msg.text}
                        </div>

                        {/* Hover Action Toolbar for User Message (Exact like AI_Assistant.png) */}
                        {!isAssistant && (
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-1.5 flex items-center gap-1 px-2 py-1 rounded-lg bg-[#050E1B] border border-white/10 shadow-lg text-[#94A3B8]">
                            <button
                              type="button"
                              onClick={() => handleSendMessage(msg.text)}
                              className="p-1 hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                              title={isFr ? "Régénérer" : "Regenerate"}
                            >
                              <RotateCcw className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPrompt(msg.text);
                                inputRef.current?.focus();
                              }}
                              className="p-1 hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                              title={isFr ? "Modifier" : "Edit"}
                            >
                              <Pen className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyText(msg.text, msg.id)}
                              className="p-1 hover:text-white rounded hover:bg-white/5 transition-colors cursor-pointer"
                              title={isFr ? "Copier" : "Copy"}
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        )}

                        {/* Interactive Dark Asset Pill Card (Exact like Top_20_SaaS_Companies.csv in screenshot) */}
                        {msg.asset && (
                          <div className="mt-2.5 w-full max-w-[94%] space-y-2">
                            <div className="flex items-center justify-between p-3 rounded-2xl bg-[#030914] border border-white/10 hover:border-[#45B8F5]/50 transition-all shadow-xl group/card">
                              <div className="flex items-center gap-2.5 min-w-0">
                                {/* Type icon badge */}
                                <div
                                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                                    msg.asset.type === "form"
                                      ? "bg-emerald-500/20 text-emerald-400"
                                      : msg.asset.type === "qr"
                                      ? "bg-purple-500/20 text-purple-400"
                                      : "bg-[#2563EB]/20 text-[#45B8F5]"
                                  }`}
                                >
                                  {msg.asset.type === "form" ? (
                                    <FileText className="w-4 h-4" />
                                  ) : msg.asset.type === "qr" ? (
                                    <QrCode className="w-4 h-4" />
                                  ) : (
                                    <Link2 className="w-4 h-4" />
                                  )}
                                </div>

                                <div className="truncate">
                                  <p className="text-xs font-mono font-bold text-white truncate">
                                    {msg.asset.type === "form"
                                      ? `${msg.asset.title}.form`
                                      : msg.asset.type === "qr"
                                      ? `QR_${msg.asset.slug}.png`
                                      : `blipzy.link/${msg.asset.slug}`}
                                  </p>
                                  <span className="text-[10px] text-[#64748B] block truncate">
                                    {isFr ? "Enregistré dans votre compte" : "Saved in your dashboard"}
                                  </span>
                                </div>
                              </div>

                              {/* Right Icon Button */}
                              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                {msg.asset.type === "qr" ? (
                                  <button
                                    type="button"
                                    onClick={() => handleDownloadQr(msg.asset?.data, msg.asset!.title)}
                                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                                    title={isFr ? "Télécharger le QR Code" : "Download QR"}
                                  >
                                    <Download className="w-4 h-4" />
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopyText(
                                        msg.asset?.url || `https://blipzy.link/${msg.asset?.slug}`,
                                        msg.id
                                      )
                                    }
                                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                                    title={isFr ? "Copier le lien" : "Copy link"}
                                  >
                                    {copiedId === msg.id ? (
                                      <Check className="w-4 h-4 text-emerald-400" />
                                    ) : (
                                      <Copy className="w-4 h-4" />
                                    )}
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Direct Open Action Button */}
                            <div className="flex items-center gap-2">
                              {msg.asset.type === "form" && msg.asset.id && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    router.push(`/app/forms/${msg.asset!.id}/edit`);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB]/20 hover:bg-[#2563EB]/30 border border-[#2563EB]/40 text-[#45B8F5] text-xs font-semibold transition-all cursor-pointer"
                                >
                                  <span>{isFr ? "Modifier le formulaire" : "Edit Form"}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </button>
                              )}

                              {msg.asset.type === "qr" && msg.asset.id && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    router.push(`/app/qr-codes/${msg.asset!.id}`);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB]/20 hover:bg-[#2563EB]/30 border border-[#2563EB]/40 text-[#45B8F5] text-xs font-semibold transition-all cursor-pointer"
                                >
                                  <span>{isFr ? "Gérer le QR Code" : "Manage QR"}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </button>
                              )}

                              {msg.asset.type === "link" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    router.push("/app/links");
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB]/20 hover:bg-[#2563EB]/30 border border-[#2563EB]/40 text-[#45B8F5] text-xs font-semibold transition-all cursor-pointer"
                                >
                                  <span>{isFr ? "Voir mes liens" : "View my links"}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Pulsing Dots Typing Indicator (Exact like in AI_Assistant.png) */}
                  {isGenerating && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 p-3 rounded-2xl bg-white/[0.04] border border-white/10 w-fit"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#45B8F5] animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#45B8F5] animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#45B8F5] animate-bounce" />
                    </motion.div>
                  )}

                  {/* Quick Suggestions Chips (only if conversation just started) */}
                  {messages.length <= 1 && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider">
                        {isFr ? "Suggestions rapides :" : "Quick Prompts :"}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {quickPrompts.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSendMessage(q.prompt)}
                            className="px-2.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#45B8F5]/40 text-xs text-[#CBD5E1] transition-all cursor-pointer text-left"
                          >
                            <span>{q.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* BOTTOM FLOATING INPUT BAR (EXACT DESIGN AS SCREENSHOT) */}
                <div className="p-3 sm:p-4 border-t border-white/5 bg-[#050E1B]/90 backdrop-blur-md shrink-0">
                  <div className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 focus-within:border-[#45B8F5]/60 focus-within:bg-[#071426] focus-within:shadow-[0_0_20px_rgba(69,184,245,0.2)] transition-all">
                    {/* Left Search / Sparkle Icon */}
                    <Search className="w-4 h-4 text-[#64748B] shrink-0" />

                    {/* Center Text Input */}
                    <input
                      ref={inputRef}
                      type="text"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder={
                        isFr
                          ? "Pose une question, discute d'une idée ou crée un lien/QR..."
                          : "Ask anything, brainstorm an idea or create an asset..."
                      }
                      disabled={isGenerating}
                      className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder-[#64748B] focus:outline-none"
                    />

                    {/* Right Send Arrow Button */}
                    <button
                      type="button"
                      onClick={() => handleSendMessage()}
                      disabled={isGenerating || !prompt.trim()}
                      className="p-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-all cursor-pointer shadow-md shrink-0"
                    >
                      {isGenerating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ArrowUp className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
