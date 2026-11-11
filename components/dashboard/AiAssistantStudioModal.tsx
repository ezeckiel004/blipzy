"use client";

import React, { useState, useEffect } from "react";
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
  FileSpreadsheet,
  Clock,
  ShieldCheck,
  Flame,
  ChevronRight,
  ExternalLink,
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
import { formsApi } from "@/lib/formsApi";
import { qrCodesApi } from "@/lib/qrCodesApi";
import { linksApi } from "@/lib/linksApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";

interface AiAssistantStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "auto" | "form" | "qr" | "link";
  onApplyToForm?: (formData: AiGeneratedForm) => void;
}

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

  const [mode, setMode] = useState<"auto" | "form" | "qr" | "link">(defaultMode);
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<AiAssistantStatus | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreatingAsset, setIsCreatingAsset] = useState(false);
  const [result, setResult] = useState<AiGenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Exemples de prompts rapides selon le mode
  const quickPrompts = [
    {
      title: isFr ? "Formulaire avis restaurant" : "Restaurant Feedback Form",
      icon: "🍽️",
      prompt: isFr
        ? "Formulaire d'avis client pour un restaurant avec note sur 5, plat préféré, qualité du service et contact WhatsApp."
        : "Customer feedback form for a restaurant with 5-star rating, favorite dish, service quality, and WhatsApp contact.",
      mode: "form" as const,
    },
    {
      title: isFr ? "QR Code WiFi Boutique" : "Store WiFi QR Code",
      icon: "📶",
      prompt: isFr
        ? "QR code de connexion WiFi pour la boutique 'Mode & Style' avec le mot de passe 'fashion2026' en bleu et blanc."
        : "WiFi connection QR code for 'Mode & Style' store with password 'fashion2026' styled in blue and white.",
      mode: "qr" as const,
    },
    {
      title: isFr ? "Lien promo pub Facebook" : "Facebook Ad Short Link",
      icon: "🎯",
      prompt: isFr
        ? "Raccourcis le lien https://ma-boutique.com/promo-ete avec un slug court et les balises UTM Facebook cpc été."
        : "Shorten https://my-store.com/summer-sale with a short slug and Facebook CPC UTM tracking tags.",
      mode: "link" as const,
    },
    {
      title: isFr ? "Quiz Examen avec anti-triche" : "Proctored Exam Quiz",
      icon: "🎓",
      prompt: isFr
        ? "Examen en ligne de mathématiques de 30 minutes avec nom, matricule, 3 questions et Mode Examen anti-triche activé."
        : "30-minute online math exam with name, student ID, 3 questions, and proctored anti-cheat mode enabled.",
      mode: "form" as const,
    },
  ];

  useEffect(() => {
    if (isOpen) {
      setIsCheckingStatus(true);
      setError(null);
      aiAssistantApi
        .getStatus()
        .then((res) => {
          setStatus(res);
        })
        .finally(() => {
          setIsCheckingStatus(false);
        });
    }
  }, [isOpen]);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  if (!isOpen) return null;

  const createAssetFromData = async (assetResult?: AiGenerationResult | null) => {
    if (!assetResult) {
      throw new Error(isFr ? "Aucune donnée générée par l'IA à créer." : "No AI data to create.");
    }

    const assetType = assetResult.type || (mode === "qr" ? "qr" : mode === "form" ? "form" : "link");

    if (assetType === "form") {
      const formData = (assetResult.data || {}) as AiGeneratedForm;
      if (onApplyToForm) {
        onApplyToForm(formData);
        showToast(isFr ? "Formulaire injecté dans l'éditeur !" : "Form applied to editor!", "success");
        onClose();
        return;
      }

      let currentSlug = formData.slug || `form-${Date.now().toString(36)}`;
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
          fieldsConfig: (formData.fieldsConfig || []) as any,
        });
      } catch (e: any) {
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${Math.random().toString(36).substring(2, 6)}`;
          created = await formsApi.create({
            title: formData.title || (isFr ? "Nouveau formulaire IA" : "New AI Form"),
            description: formData.description,
            slug: currentSlug,
            submitButtonText: formData.submitButtonText || (isFr ? "Envoyer" : "Submit"),
            successMessage: formData.successMessage || (isFr ? "Merci pour votre réponse !" : "Thank you for your response!"),
            isExamMode: Boolean(formData.isExamMode),
            timeLimitMinutes: formData.timeLimitMinutes || undefined,
            blockCopyPaste: Boolean(formData.blockCopyPaste),
            fieldsConfig: (formData.fieldsConfig || []) as any,
          });
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 Formulaire créé avec succès !" : "🎉 Form created successfully!", "success");
      onClose();
      router.push(`/app/forms/${created.id}/edit`);
    } else if (assetType === "qr") {
      const qrData = (assetResult.data || {}) as AiGeneratedQr;
      let currentSlug = qrData.slug || `qr-${Date.now().toString(36)}`;
      let created;
      try {
        created = await qrCodesApi.create({
          title: qrData.title || (isFr ? "QR Code IA" : "AI QR Code"),
          slug: currentSlug,
          type: (qrData.type || "URL") as any,
          content: qrData.content || qrData.destinationUrl || "https://blipzy.link",
          destinationUrl: qrData.destinationUrl || (qrData.type === "URL" ? qrData.content : undefined),
          isDynamic: qrData.isDynamic !== false,
          foreground: qrData.foreground || "#071426",
          background: qrData.background || "#FFFFFF",
          dotStyle: (qrData.dotStyle || "ROUNDED") as any,
          cornerStyle: (qrData.cornerStyle || "ROUNDED") as any,
        });
      } catch (e: any) {
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${Math.random().toString(36).substring(2, 6)}`;
          created = await qrCodesApi.create({
            title: qrData.title || (isFr ? "QR Code IA" : "AI QR Code"),
            slug: currentSlug,
            type: (qrData.type || "URL") as any,
            content: qrData.content || qrData.destinationUrl || "https://blipzy.link",
            destinationUrl: qrData.destinationUrl || (qrData.type === "URL" ? qrData.content : undefined),
            isDynamic: qrData.isDynamic !== false,
            foreground: qrData.foreground || "#071426",
            background: qrData.background || "#FFFFFF",
            dotStyle: (qrData.dotStyle || "ROUNDED") as any,
            cornerStyle: (qrData.cornerStyle || "ROUNDED") as any,
          });
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 QR Code créé avec succès !" : "🎉 QR code created successfully!", "success");
      onClose();
      router.push(`/app/qr-codes/${created.id}`);
    } else if (assetType === "link") {
      const linkData = (assetResult.data || {}) as AiGeneratedLink;
      let currentSlug = linkData.slug || `link-${Date.now().toString(36)}`;
      let targetUrl = linkData.originalUrl;
      if (!targetUrl || !targetUrl.startsWith("http")) {
        const urlMatch = prompt.match(/https?:\/\/[^\s]+/i);
        targetUrl = urlMatch ? urlMatch[0] : "https://blipzy.link";
      }

      try {
        await linksApi.create({
          title: linkData.title || (isFr ? "Lien Court IA" : "AI Short Link"),
          originalUrl: targetUrl,
          slug: currentSlug,
          utmSource: linkData.utmSource || undefined,
          utmMedium: linkData.utmMedium || undefined,
          utmCampaign: linkData.utmCampaign || undefined,
        });
      } catch (e: any) {
        if (e?.message?.includes("déjà utilisé") || e?.message?.includes("slug")) {
          currentSlug = `${currentSlug}-${Math.random().toString(36).substring(2, 6)}`;
          await linksApi.create({
            title: linkData.title || (isFr ? "Lien Court IA" : "AI Short Link"),
            originalUrl: targetUrl,
            slug: currentSlug,
            utmSource: linkData.utmSource || undefined,
            utmMedium: linkData.utmMedium || undefined,
            utmCampaign: linkData.utmCampaign || undefined,
          });
        } else {
          throw e;
        }
      }

      showToast(isFr ? "🎉 Lien court créé avec succès !" : "🎉 Short link created successfully!", "success");
      onClose();
      router.push("/app/links");
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const res = await aiAssistantApi.generate(prompt, mode);
      setResult(res.result);
      showToast(isFr ? "✨ Aperçu IA généré !" : "✨ AI preview ready!", "success");
    } catch (err: any) {
      if (err?.isPlanRestricted) {
        setStatus((prev) => (prev ? { ...prev, hasProAccess: false } : null));
      }
      setError(err?.message || (isFr ? "Erreur de génération." : "Generation failed."));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateAndCreate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);

    try {
      const res = await aiAssistantApi.generate(prompt, mode);
      const generated = res.result;
      setResult(generated);

      setIsCreatingAsset(true);
      await createAssetFromData(generated);
    } catch (err: any) {
      if (err?.isPlanRestricted) {
        setStatus((prev) => (prev ? { ...prev, hasProAccess: false } : null));
      }
      setError(err?.message || (isFr ? "Erreur de génération ou de création." : "Generation failed."));
      showToast(err?.message || (isFr ? "Erreur de création." : "Creation failed."), "error");
    } finally {
      setIsGenerating(false);
      setIsCreatingAsset(false);
    }
  };

  const handleCreateAssetDirectly = async () => {
    if (!result) return;
    setIsCreatingAsset(true);
    try {
      await createAssetFromData(result);
    } catch (err: any) {
      showToast(err?.message || (isFr ? "Erreur de création." : "Creation failed."), "error");
      setError(err?.message || (isFr ? "Erreur de création." : "Creation failed."));
    } finally {
      setIsCreatingAsset(false);
    }
  };

  const handleCopySlug = (slugText: string) => {
    navigator.clipboard.writeText(slugText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQrSample = async () => {
    if (!result || result.type !== "qr") return;
    const qrData = result.data as AiGeneratedQr;
    await downloadStyledQr({
      title: qrData.title,
      data: qrData.content,
      foreground: qrData.foreground,
      background: qrData.background,
      dotStyle: qrData.dotStyle,
      cornerStyle: qrData.cornerStyle,
      format: "png",
    });
  };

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#030812]/80 backdrop-blur-md"
      />

      {/* Main Studio Modal Window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl bg-[#071426] border border-[#2563EB]/40 rounded-3xl shadow-[0_20px_80px_rgba(37,99,235,0.35)] overflow-hidden z-10 flex flex-col max-h-[92vh]"
      >
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#45B8F5] to-transparent opacity-80" />

        {/* Ambient Radial Lights */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2563EB]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#45B8F5]/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Header */}
        <div className="relative px-6 py-5 border-b border-white/10 flex items-center justify-between shrink-0 bg-[#050E1B]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#45B8F5] text-white shadow-[0_0_20px_rgba(69,184,245,0.5)]">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#071426] shadow-[0_0_8px_#34D399]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-heading font-extrabold text-white tracking-tight">
                  Blipzy AI Studio
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-[0_0_12px_rgba(37,99,235,0.6)]">
                  PRO
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">
                {isFr
                  ? "Concevez vos formulaires, QR codes et liens par simple description"
                  : "Generate forms, dynamic QR codes, and short links with natural prompts"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Status Loading */}
          {isCheckingStatus && !isProByContext ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 text-[#45B8F5] animate-spin" />
              <p className="text-xs font-mono text-[#94A3B8]">
                {isFr ? "Vérification des accès Pro..." : "Validating Pro license..."}
              </p>
            </div>
          ) : !hasAccess ? (
            /* NON-PRO HOLOGRAPHIC UPGRADE EXPERIENCE */
            <div className="py-6 px-4 sm:px-8 text-center max-w-2xl mx-auto space-y-6">
              <div className="relative inline-flex items-center justify-center p-4 rounded-3xl bg-gradient-to-br from-[#2563EB]/20 to-[#45B8F5]/20 border border-[#45B8F5]/40 shadow-[0_0_40px_rgba(37,99,235,0.3)]">
                <Lock className="w-10 h-10 text-[#45B8F5]" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                  {isFr ? "Fonctionnalité Réservée au Plan Pro" : "Pro Plan Exclusive"}
                </span>

                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white leading-tight">
                  {isFr ? (
                    <>
                      Automatisez votre création avec <br />
                      <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                        l&apos;Intelligence Artificielle Blipzy
                      </span>
                    </>
                  ) : (
                    <>
                      Supercharge your workflows with <br />
                      <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                        Blipzy Generative AI
                      </span>
                    </>
                  )}
                </h3>

                <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed max-w-lg mx-auto">
                  {isFr
                    ? "L'Assistant IA Blipzy transforme n'importe quelle consigne en formulaires complexes multi-questions, QR codes prêts à imprimer et campagnes de liens courts instantanés."
                    : "Blipzy AI turns any natural language request into full questionnaires, print-ready QR codes, and trackable links in seconds."}
                </p>
              </div>

              {/* 3 Capabilities Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#45B8F5]">
                    <Layers className="w-4 h-4" />
                    <span className="text-xs font-bold text-white">Formulaires IA</span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    Questions, options, barèmes, boutons et mode examen créés en 3 secondes.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#2563EB]">
                    <QrCode className="w-4 h-4" />
                    <span className="text-xs font-bold text-white">QR Codes Thématiques</span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    Détection WiFi, WhatsApp, cartes de visite avec styles et couleurs adaptés.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#45B8F5]">
                    <Link2 className="w-4 h-4" />
                    <span className="text-xs font-bold text-white">Liens & Balises UTM</span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    Génération de slugs mémorables et balisage de campagnes publicitaires.
                  </p>
                </div>
              </div>

              {/* Upgrade Actions */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/app/billing"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white font-semibold text-xs sm:text-sm shadow-[0_0_25px_rgba(37,99,235,0.5)] active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isFr ? "Passer au Plan Pro (Essai 30j Gratuit)" : "Upgrade to Pro (30-day Free Trial)"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/pricing"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#CBD5E1] transition-colors"
                >
                  <span>{isFr ? "Voir la grille tarifaire" : "View Pricing"}</span>
                </Link>
              </div>

              <div className="pt-2 text-[11px] font-mono text-[#64748B]">
                {isFr
                  ? "Paiements locaux Mobile Money (Wave, Orange, MTN, Moov) & Cartes Bancaires acceptés."
                  : "Local Mobile Money & Credit Cards accepted seamlessly."}
              </div>
            </div>
          ) : (
            /* FULL PRO AI STUDIO COCKPIT */
            <div className="space-y-6">
              {/* Mode Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#050E1B] border border-white/10 w-fit">
                {[
                  { id: "auto", label: isFr ? "🪄 Tout-en-un (Auto)" : "🪄 Auto Detect" },
                  { id: "form", label: isFr ? "📋 Formulaire" : "📋 Form Builder" },
                  { id: "qr", label: isFr ? "📱 Code QR" : "📱 QR Code" },
                  { id: "link", label: isFr ? "🔗 Lien & UTM" : "🔗 Short Link" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMode(t.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      mode === t.id
                        ? "bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white shadow-md shadow-blue-500/20"
                        : "text-[#94A3B8] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Quick Suggestions Chips */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider block">
                  {isFr ? "Idées & Inspirations rapides :" : "Quick Prompts & Ideas:"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setPrompt(q.prompt);
                        setMode(q.mode);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#45B8F5]/40 text-xs text-[#CBD5E1] transition-all cursor-pointer"
                    >
                      <span>{q.icon}</span>
                      <span>{q.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt Input Area */}
              <div className="relative rounded-2xl bg-[#091830] border border-white/10 focus-within:border-[#45B8F5] shadow-inner transition-all p-3">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={
                    isFr
                      ? "Décrivez ce que vous souhaitez concevoir... ex: 'Formulaire d'inscription pour mon atelier de formation avec nom, email, profession et choix de la date' ou 'QR code WiFi de mon bureau'."
                      : "Describe what you want to create... e.g. 'Customer survey for my coffee shop with 5-star rating, comments, and WhatsApp number' or 'WiFi QR code for guests'."
                  }
                  rows={3}
                  className="w-full bg-transparent text-sm text-white placeholder-[#64748B] focus:outline-none resize-none leading-relaxed"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-white/5">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#64748B]">
                    <span className="w-2 h-2 rounded-full bg-[#45B8F5] animate-ping" />
                    <span>Gemini 2.0 / 1.5 Flash • Ultra-fast</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleGenerate}
                      disabled={isGenerating || isCreatingAsset || !prompt.trim()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-40 text-xs text-[#CBD5E1] transition-all cursor-pointer"
                      title={isFr ? "Voir l'aperçu avant d'enregistrer" : "Preview before saving"}
                    >
                      <Layers className="w-3.5 h-3.5 text-[#45B8F5]" />
                      <span>{isFr ? "Prévisualiser" : "Preview"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleGenerateAndCreate}
                      disabled={isGenerating || isCreatingAsset || !prompt.trim()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-95 transition-all cursor-pointer"
                    >
                      {isGenerating || isCreatingAsset ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>
                            {isCreatingAsset
                              ? isFr
                                ? "Enregistrement en cours..."
                                : "Saving..."
                              : isFr
                                ? "Conception par l'IA..."
                                : "Generating..."}
                          </span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                          <span>{isFr ? "⚡ Générer & Créer directement" : "⚡ Generate & Create"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* RESULTS PREVIEW CANVAS */}
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-[#050E1B] border border-[#2563EB]/40 p-5 space-y-4 shadow-xl"
                >
                  {/* Top Notification Banner with 1-click Save */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#2563EB]/20 via-[#45B8F5]/15 to-transparent border border-[#45B8F5]/40 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-white">
                      <Sparkles className="w-4 h-4 text-[#45B8F5] shrink-0" />
                      <span className="font-medium">
                        {isFr
                          ? "Aperçu prêt ! Cliquez ci-contre pour l'enregistrer dans votre compte."
                          : "Preview ready! Click to save this to your account."}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCreateAssetDirectly}
                      disabled={isCreatingAsset}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:opacity-95 text-white text-xs font-bold shadow-[0_0_15px_rgba(69,184,245,0.4)] transition-all cursor-pointer"
                    >
                      {isCreatingAsset ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isFr ? "Enregistrer dans mon compte" : "Save to my account"}</span>
                    </button>
                  </div>

                  {/* Summary Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-emerald-400/20 text-emerald-400 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold text-white">
                        {result.summary}
                      </span>
                    </div>

                    <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-mono uppercase text-[#45B8F5]">
                      Type: {result.type.toUpperCase()}
                    </span>
                  </div>

                  {/* FORM PREVIEW */}
                  {result.type === "form" && (
                    <div className="space-y-4">
                      {(() => {
                        const f = result.data as AiGeneratedForm;
                        return (
                          <>
                            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                              <div className="flex items-center justify-between">
                                <h4 className="text-base font-heading font-bold text-white">
                                  {f.title}
                                </h4>
                                {f.isExamMode && (
                                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-bold flex items-center gap-1">
                                    <ShieldCheck className="w-3 h-3" />
                                    <span>Mode Examen ({f.timeLimitMinutes || 30} min)</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#94A3B8]">{f.description}</p>
                              <div className="pt-1 flex items-center gap-2 text-[11px] font-mono text-[#64748B]">
                                <span>Slug:</span>
                                <span className="text-[#45B8F5]">{f.slug}</span>
                              </div>
                            </div>

                            {/* Generated Fields List */}
                            <div className="space-y-2">
                              <span className="text-xs font-mono text-[#94A3B8]">
                                Questions générées ({f.fieldsConfig?.length || 0}) :
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                                {f.fieldsConfig?.map((field, idx) => (
                                  <div
                                    key={field.id || idx}
                                    className="p-3 rounded-xl bg-[#091830] border border-white/5 flex items-start justify-between gap-2 text-xs"
                                  >
                                    <div>
                                      <div className="flex items-center gap-1.5">
                                        <span className="font-semibold text-white">
                                          {idx + 1}. {field.label}
                                        </span>
                                        {field.required && (
                                          <span className="text-rose-400 font-bold">*</span>
                                        )}
                                      </div>
                                      {field.placeholder && (
                                        <span className="text-[10px] text-[#64748B] block mt-0.5">
                                          ex: {field.placeholder}
                                        </span>
                                      )}
                                      {field.options && field.options.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-1.5">
                                          {field.options.map((opt, oi) => (
                                            <span
                                              key={oi}
                                              className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-[#94A3B8]"
                                            >
                                              {opt}
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                    <span className="px-1.5 py-0.5 rounded bg-[#2563EB]/15 text-[#45B8F5] text-[10px] font-mono uppercase shrink-0">
                                      {field.type}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {/* QR CODE PREVIEW */}
                  {result.type === "qr" && (
                    <div className="space-y-4">
                      {(() => {
                        const q = result.data as AiGeneratedQr;
                        return (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                            <div className="sm:col-span-4 p-4 rounded-xl bg-white flex flex-col items-center justify-center shadow-lg">
                              {/* Simple SVG QR rendering mockup based on colors */}
                              <svg viewBox="0 0 100 100" className="w-28 h-28">
                                <rect width="100" height="100" fill={q.background || "#FFFFFF"} />
                                <rect x="10" y="10" width="30" height="30" fill={q.foreground || "#071426"} rx={q.cornerStyle === "ROUNDED" ? 8 : 2} />
                                <rect x="16" y="16" width="18" height="18" fill={q.background || "#FFFFFF"} rx={q.cornerStyle === "ROUNDED" ? 4 : 1} />
                                <rect x="22" y="22" width="6" height="6" fill={q.foreground || "#071426"} rx={2} />
                                <rect x="60" y="10" width="30" height="30" fill={q.foreground || "#071426"} rx={q.cornerStyle === "ROUNDED" ? 8 : 2} />
                                <rect x="66" y="16" width="18" height="18" fill={q.background || "#FFFFFF"} rx={q.cornerStyle === "ROUNDED" ? 4 : 1} />
                                <rect x="72" y="22" width="6" height="6" fill={q.foreground || "#071426"} rx={2} />
                                <rect x="10" y="60" width="30" height="30" fill={q.foreground || "#071426"} rx={q.cornerStyle === "ROUNDED" ? 8 : 2} />
                                <rect x="16" y="66" width="18" height="18" fill={q.background || "#FFFFFF"} rx={q.cornerStyle === "ROUNDED" ? 4 : 1} />
                                <rect x="22" y="72" width="6" height="6" fill={q.foreground || "#071426"} rx={2} />
                                <rect x="46" y="12" width="8" height="8" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="46" y="28" width="8" height="8" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="46" y="44" width="8" height="8" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="60" y="48" width="10" height="6" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="80" y="58" width="6" height="14" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="46" y="68" width="8" height="8" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="62" y="72" width="10" height="6" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                                <rect x="44" y="84" width="24" height="6" fill={q.foreground || "#071426"} rx={q.dotStyle === "DOTS" ? 4 : 1} />
                              </svg>
                              <span className="text-[10px] font-mono text-[#071426] mt-2 font-bold">
                                {q.type}
                              </span>
                            </div>

                            <div className="sm:col-span-8 space-y-2 text-xs">
                              <h4 className="text-sm font-heading font-bold text-white">
                                {q.title}
                              </h4>
                              <div className="p-2.5 rounded-lg bg-[#091830] border border-white/5 font-mono text-[11px] text-[#45B8F5] break-all">
                                {q.content}
                              </div>
                              <div className="flex items-center gap-3 text-[11px] text-[#94A3B8]">
                                <span className="flex items-center gap-1.5">
                                  <span
                                    className="w-3.5 h-3.5 rounded border border-white/20 inline-block"
                                    style={{ backgroundColor: q.foreground }}
                                  />
                                  <span>Module: {q.foreground}</span>
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <span
                                    className="w-3.5 h-3.5 rounded border border-white/20 inline-block"
                                    style={{ backgroundColor: q.background }}
                                  />
                                  <span>Fond: {q.background}</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* LINK PREVIEW */}
                  {result.type === "link" && (
                    <div className="space-y-3">
                      {(() => {
                        const l = result.data as AiGeneratedLink;
                        return (
                          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-xs">
                            <h4 className="text-sm font-heading font-bold text-white">
                              {l.title}
                            </h4>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#091830] border border-white/5">
                              <div className="flex items-center gap-2">
                                <span className="text-[#94A3B8]">Lien court :</span>
                                <span className="font-mono text-[#45B8F5] font-semibold">
                                  blipzy.link/{l.slug}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopySlug(`https://blipzy.link/${l.slug}`)}
                                className="inline-flex items-center gap-1 text-[11px] text-[#CBD5E1] hover:text-white cursor-pointer"
                              >
                                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copied ? "Copié !" : "Copier"}</span>
                              </button>
                            </div>

                            <div className="text-[11px] text-[#94A3B8] break-all">
                              <span>Destination : </span>
                              <span className="text-white">{l.originalUrl}</span>
                            </div>

                            {(l.utmSource || l.utmMedium || l.utmCampaign) && (
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono">
                                {l.utmSource && (
                                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                    source: {l.utmSource}
                                  </span>
                                )}
                                {l.utmMedium && (
                                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                    medium: {l.utmMedium}
                                  </span>
                                )}
                                {l.utmCampaign && (
                                  <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                    campaign: {l.utmCampaign}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* ACTION BAR */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="px-4 py-2 rounded-xl text-xs text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      {isFr ? "Recommencer" : "Reset"}
                    </button>

                    <div className="flex items-center gap-2">
                      {result.type === "qr" && (
                        <button
                          type="button"
                          onClick={handleDownloadQrSample}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isFr ? "Télécharger le QR" : "Download QR"}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCreateAssetDirectly}
                        disabled={isCreatingAsset}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] disabled:opacity-50 text-white text-xs font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
                      >
                        {isCreatingAsset ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{isFr ? "Enregistrement..." : "Saving..."}</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {result.type === "form"
                                ? isFr
                                  ? onApplyToForm
                                    ? "Appliquer à ce formulaire"
                                    : "Créer ce formulaire"
                                  : onApplyToForm
                                    ? "Apply to Form"
                                    : "Create Form"
                                : result.type === "qr"
                                  ? isFr
                                    ? "Enregistrer ce QR Code"
                                    : "Save this QR Code"
                                  : isFr
                                    ? "Créer ce lien court"
                                    : "Create this Short Link"}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
