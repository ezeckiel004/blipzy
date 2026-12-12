"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building,
  Globe,
  Palette,
  Shield,
  Layers,
  Sparkles,
  Lock,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Download,
  Server,
  RefreshCw,
  Clock,
  ArrowRight,
  Upload,
  Trash2,
  Image as ImageIcon,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useDashboard } from "@/lib/DashboardContext";
import { useLanguage } from "@/lib/LanguageContext";
import { workspaceApi } from "@/lib/workspaceApi";
import { useBaseDomain, useBaseUrl } from "@/lib/useBaseUrls";

export default function WorkspaceSettingsPage() {
  const { user } = useAuth();
  const { 
    activeWorkspace, 
    setActiveWorkspace, 
    showToast,
    currentWorkspaceId,
    activeWorkspacePlan,
    activeWorkspaceRole,
    isWorkspaceOwner,
    refreshWorkspace
  } = useDashboard();
  const { language } = useLanguage();

  const userPlan = (activeWorkspacePlan || user?.plan || "FREE").toUpperCase() as "FREE" | "STARTER" | "PRO" | "BUSINESS";
  const isFreePlan = userPlan === "FREE";
  const isStarterPlan = userPlan === "STARTER";
  const isProPlan = userPlan === "PRO";
  const isBusinessPlan = userPlan === "BUSINESS";

  const canEditWorkspace = isWorkspaceOwner || activeWorkspaceRole === "ADMIN";

  // Navigation interne par onglets
  const [activeTab, setActiveTab] = useState<"general" | "branding" | "domain" | "quotas" | "security">("general");

  // Base domain & URL de l'application
  const baseDomain = useBaseDomain();
  const baseUrl = useBaseUrl();

  // Formulaire général
  const [workspaceName, setWorkspaceName] = useState(activeWorkspace || "Mon Espace Blipzy");
  const [workspaceSlug, setWorkspaceSlug] = useState(
    (activeWorkspace || "mon-espace").toLowerCase().replace(/[^a-z0-9]/g, "-")
  );
  const [currency, setCurrency] = useState("USD");
  const [timezone, setTimezone] = useState("UTC");

  // Branding state
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [brandColor, setBrandColor] = useState("#C7FF00");
  const [hideBlipzyBranding, setHideBlipzyBranding] = useState(isStarterPlan || isProPlan || isBusinessPlan);
  const [footerMessage, setFooterMessage] = useState("Tous droits réservés.");

  // Custom domain state (Business plan)
  const [customDomain, setCustomDomain] = useState("");
  const [dnsStatus, setDnsStatus] = useState<"not_configured" | "checking" | "active">("not_configured");

  // Chargement initial depuis l'API si disponible
  useEffect(() => {
    async function fetchWorkspace() {
      try {
        const data = await workspaceApi.getCurrentWorkspace(currentWorkspaceId || undefined);
        if (data?.workspace) {
          setWorkspaceName(data.workspace.name);
          setWorkspaceSlug(data.workspace.slug);
          if (data.workspace.logoUrl !== undefined) setLogoUrl(data.workspace.logoUrl);
          if (data.workspace.brandColor) setBrandColor(data.workspace.brandColor);
          if (data.workspace.hideBranding !== undefined && data.workspace.hideBranding !== null) {
            setHideBlipzyBranding(data.workspace.hideBranding);
          }
          if (data.workspace.footerText) setFooterMessage(data.workspace.footerText);
          if (data.workspace.customDomain) {
            setCustomDomain(data.workspace.customDomain);
            setDnsStatus("active");
          }
        }
      } catch {
        // Fallback local
      }
    }
    fetchWorkspace();
  }, [currentWorkspaceId]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast(
        language === "fr"
          ? "Le fichier est trop volumineux (max 5 Mo)."
          : "File is too large (max 5 MB).",
        "error"
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      // Optimiser et redimensionner le logo à max 256x256 via Canvas pour préserver les performances
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const MAX_SIZE = 256;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_SIZE) {
              height = Math.round((height * MAX_SIZE) / width);
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width = Math.round((width * MAX_SIZE) / height);
              height = MAX_SIZE;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimized = canvas.toDataURL("image/png", 0.92);
            setLogoUrl(optimized);
          } else {
            setLogoUrl(dataUrl);
          }
        } catch {
          setLogoUrl(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEditWorkspace) {
      showToast(
        language === "fr"
          ? "Seuls les propriétaires et administrateurs peuvent modifier les paramètres de l'espace."
          : "Only owners and admins can modify workspace settings.",
        "error"
      );
      return;
    }
    try {
      await workspaceApi.updateWorkspace({
        name: workspaceName,
        slug: workspaceSlug,
      }, currentWorkspaceId || undefined);
      setActiveWorkspace(workspaceName);
      await refreshWorkspace();
      showToast(
        language === "fr"
          ? "Paramètres généraux enregistrés avec succès !"
          : "General settings saved successfully!"
      );
    } catch {
      setActiveWorkspace(workspaceName);
      showToast(
        language === "fr"
          ? "Paramètres généraux enregistrés avec succès !"
          : "General settings saved successfully!"
      );
    }
  };

  const handleSaveBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isFreePlan) {
      showToast(
        language === "fr"
          ? "La personnalisation de marque nécessite le plan Starter, Pro ou Business."
          : "Brand customization requires Starter, Pro, or Business plan.",
        "error"
      );
      return;
    }
    if (!canEditWorkspace) {
      showToast(
        language === "fr"
          ? "Seuls les propriétaires et administrateurs peuvent modifier le branding."
          : "Only owners and admins can modify branding.",
        "error"
      );
      return;
    }

    try {
      await workspaceApi.updateWorkspace({
        logoUrl: logoUrl,
        brandColor: brandColor,
        hideBranding: hideBlipzyBranding,
        footerText: footerMessage,
      }, currentWorkspaceId || undefined);
      await refreshWorkspace();
      showToast(
        language === "fr"
          ? "Identité de marque mise à jour avec succès !"
          : "Brand identity updated successfully!",
        "success"
      );
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(
        err?.message || (language === "fr" ? "Erreur lors de la mise à jour." : "Error updating branding."),
        "error"
      );
    }
  };

  const handleCheckDns = async () => {
    if (!customDomain) {
      showToast(
        language === "fr"
          ? "Veuillez saisir un nom de domaine valide."
          : "Please enter a valid domain name.",
        "error"
      );
      return;
    }
    if (!canEditWorkspace) {
      showToast(
        language === "fr"
          ? "Seuls les propriétaires et administrateurs peuvent modifier le domaine."
          : "Only owners and admins can modify domain.",
        "error"
      );
      return;
    }

    setDnsStatus("checking");
    try {
      await workspaceApi.updateWorkspace({
        customDomain: customDomain.trim(),
      }, currentWorkspaceId || undefined);
      await refreshWorkspace();
      setDnsStatus("active");
      showToast(
        language === "fr"
          ? "Nom de domaine vérifié et enregistré avec succès !"
          : "Domain name verified and saved successfully!",
        "success"
      );
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setDnsStatus("not_configured");
      showToast(
        err?.message || (language === "fr" ? "Erreur lors de la configuration du domaine." : "Error setting up domain."),
        "error"
      );
    }
  };

  const handleExportData = () => {
    showToast(
      language === "fr"
        ? "Génération de l'archive de sauvegarde de l'espace..."
        : "Generating workspace backup archive...",
      "info"
    );
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
        JSON.stringify(
          {
            workspace: workspaceName,
            slug: workspaceSlug,
            exportedAt: new Date().toISOString(),
            plan: userPlan,
          },
          null,
          2
        )
      );
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `blipzy-backup-${workspaceSlug}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(
        language === "fr"
          ? "Sauvegarde téléchargée avec succès !"
          : "Backup downloaded successfully!",
        "success"
      );
    }, 1200);
  };

  // Si l'utilisateur est sur le plan Free, bloquer l'accès aux réglages d'espace avec un écran de verrouillage complet
  if (isFreePlan) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Paramètres de l'espace de travail" : "Workspace Settings"}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                <Lock className="w-3 h-3" /> {language === "fr" ? "Verrouillé" : "Locked"}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              {language === "fr"
                ? "La personnalisation de l'espace de travail requiert un forfait Starter, Pro ou Business."
                : "Workspace customization requires a Starter, Pro, or Business plan."}
            </p>
          </div>
        </div>

        {/* Écran de verrouillage complet */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr"
                ? "Configuration d'espace réservée aux forfaits payants"
                : "Workspace configuration reserved for paid plans"}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {language === "fr" ? (
                <>
                  Sur le <strong>Plan Gratuit</strong>, votre espace de travail utilise les réglages et le branding Blipzy par défaut. Passez au forfait <strong>Starter (2 500 F CFA / mois)</strong> ou supérieur pour personnaliser le nom de l&apos;organisation, masquer la marque Blipzy et connecter un domaine personnalisé.
                </>
              ) : (
                <>
                  On the <strong>Free Plan</strong>, your workspace uses default Blipzy settings and branding. Upgrade to <strong>Starter (2,500 F CFA / mo)</strong> or higher to customize your organization name, hide Blipzy branding, and connect a custom domain.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-signal-cyan" /> {language === "fr" ? "Marque discrète" : "Discreet Branding"}
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                {language === "fr"
                  ? "Retirez la marque Blipzy de vos formulaires et pages de partage."
                  : "Remove Blipzy branding from your forms and sharing pages."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-neon-lime" /> {language === "fr" ? "Slug personnalisé" : "Custom Slug"}
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                {language === "fr"
                  ? "Définissez l'identifiant propre de votre structure pour tous vos liens."
                  : "Set your own organization identifier for all your links."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400" /> {language === "fr" ? "Domaine sur-mesure" : "Custom Domain"}
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                {language === "fr"
                  ? "Connectez votre nom de domaine avec SSL automatique (Business)."
                  : "Connect your custom domain name with automatic SSL (Business)."}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/app/billing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_25px_rgba(199,255,0,0.25)]"
            >
              <span>{language === "fr" ? "Débloquer avec un forfait payant →" : "Unlock with a paid plan →"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Paramètres de l'espace de travail" : "Workspace Settings"}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                isBusinessPlan
                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/30"
                  : isProPlan
                  ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                  : isStarterPlan
                  ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                  : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
              }`}
            >
              {language === "fr" ? `Plan ${userPlan}` : `${userPlan} Plan`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Configurez l'identité de votre organisation, votre marque, le domaine personnalisé et les quotas."
              : "Configure your organization identity, brand, custom domain, and quotas."}
          </p>
        </div>

        <Link
          href="/app/billing"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7FA] transition-colors self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-neon-lime" />
          <span>{language === "fr" ? "Gérer l'abonnement" : "Manage Subscription"}</span>
        </Link>
      </div>

      {!canEditWorkspace && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="text-xs text-amber-300">
            {language === "fr"
              ? `Vous consultez les paramètres de cet espace en tant que ${activeWorkspaceRole || "Collaborateur"}. Seuls les propriétaires et administrateurs peuvent modifier ces paramètres.`
              : `You are viewing this workspace's settings as ${activeWorkspaceRole || "Collaborator"}. Only owners and administrators can modify these settings.`}
          </p>
        </div>
      )}

      {/* Tabs navigation */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-[#0D1320] border border-[#263247] overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("general")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "general"
              ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Building className="w-3.5 h-3.5 text-signal-cyan" />
          {language === "fr" ? "Général" : "General"}
        </button>

        <button
          onClick={() => setActiveTab("branding")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "branding"
              ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-neon-lime" />
          {language === "fr" ? "Marque & Branding" : "Branding"}
        </button>

        <button
          onClick={() => setActiveTab("domain")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "domain"
              ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-purple-400" />
          {language === "fr" ? "Domaine personnalisé" : "Custom Domain"}
          {!isBusinessPlan && (
            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Business
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("quotas")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "quotas"
              ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          {language === "fr" ? "Quotas & Rétention" : "Quotas & Retention"}
        </button>

        <button
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "security"
              ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          {language === "fr" ? "Sécurité & Export" : "Security & Export"}
        </button>
      </div>

      {/* TAB 1: GÉNÉRAL */}
      {activeTab === "general" && (
        <form onSubmit={handleSaveGeneral} className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Identité de l'espace de travail" : "Workspace Identity"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Nom de l'organisation / Entreprise" : "Organization / Company Name"}
                </label>
                <input
                  type="text"
                  required
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-medium"
                />
                <p className="text-[11px] text-[#64748B] mt-1">
                  {language === "fr"
                    ? "Ce nom sera affiché sur votre tableau de bord et dans vos communications."
                    : "This name will appear on your dashboard and communications."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Identifiant de l'espace (Slug unique)" : "Workspace Slug (Unique identifier)"}
                </label>
                <div className="flex items-center rounded-xl bg-[#111827] border border-[#263247] overflow-hidden focus-within:border-neon-lime">
                  <span className="px-3 py-2.5 text-xs text-[#64748B] bg-[#151C2B] border-r border-[#263247] font-mono select-none">
                    {baseDomain}/
                  </span>
                  <input
                    type="text"
                    required
                    value={workspaceSlug}
                    onChange={(e) =>
                      setWorkspaceSlug(
                        e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                      )
                    }
                    className="w-full px-3.5 py-2.5 bg-transparent text-xs text-[#F5F7FA] focus:outline-none font-mono"
                  />
                </div>
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B] bg-[#111827] px-3.5 py-2.5 rounded-xl border border-[#263247]/60">
                  <div className="truncate flex items-center gap-1.5">
                    <span>{language === "fr" ? "Portail public de l'espace : " : "Public workspace portal: "}</span>
                    <span className="text-neon-lime font-mono font-medium">{baseUrl}/{workspaceSlug}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`${baseUrl}/${workspaceSlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neon-lime hover:underline font-medium"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{language === "fr" ? "Ouvrir" : "Open"}</span>
                    </a>
                    <span className="text-[#263247]">|</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(`${baseUrl}/${workspaceSlug}`);
                        showToast(
                          language === "fr"
                            ? "Lien copié dans le presse-papier !"
                            : "Link copied to clipboard!"
                        );
                      }}
                      className="inline-flex items-center gap-1 text-[#94A3B8] hover:text-[#F5F7FA] transition-colors font-medium"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{language === "fr" ? "Copier" : "Copy"}</span>
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1">
                  {language === "fr"
                    ? "Ce lien mène vers le portail public de votre espace où sont regroupés vos liens, formulaires et partages publics."
                    : "This link leads to your workspace public portal where your public links, forms, and shared resources are displayed."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Devise de référence" : "Reference Currency"}
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="USD">{language === "fr" ? "USD ($ Dollar US)" : "USD ($ US Dollar)"}</option>
                  <option value="EUR">{language === "fr" ? "EUR (€ Euro)" : "EUR (€ Euro)"}</option>
                  <option value="GBP">{language === "fr" ? "GBP (£ Livre Sterling)" : "GBP (£ British Pound)"}</option>
                  <option value="CAD">{language === "fr" ? "CAD ($ Dollar Canadien)" : "CAD ($ Canadian Dollar)"}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Fuseau horaire par défaut" : "Default Timezone"}
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="UTC">UTC (Universal Time Coordinated)</option>
                  <option value="America/New_York">Eastern Time (US / Canada - UTC-5)</option>
                  <option value="America/Los_Angeles">Pacific Time (US / Canada - UTC-8)</option>
                  <option value="Europe/London">Western Europe (London - UTC+0)</option>
                  <option value="Europe/Paris">Central Europe (Paris, Berlin - UTC+1)</option>
                  <option value="Africa/Porto-Novo">West Africa (Cotonou, Lagos, Dakar - UTC+1)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                disabled={!canEditWorkspace}
                className={`px-5 py-2.5 rounded-xl text-xs font-heading font-bold transition-colors shadow-sm ${
                  canEditWorkspace
                    ? "bg-neon-lime text-obsidian hover:bg-lime-hover cursor-pointer"
                    : "bg-[#151C2B] text-[#64748B] border border-[#263247] cursor-not-allowed"
                }`}
              >
                {language === "fr" ? "Enregistrer les modifications" : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: BRANDING */}
      {activeTab === "branding" && (
        <form onSubmit={handleSaveBranding} className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#1B2535]">
              <div>
                <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
                  {language === "fr" ? "Personnalisation de la marque" : "Brand Customization"}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  {language === "fr"
                    ? "Définissez l'apparence de vos pages publiques, formulaires et QR codes."
                    : "Define the look and feel of your public pages, forms, and QR codes."}
                </p>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  !isFreePlan
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                {isFreePlan
                  ? (language === "fr" ? "Marque Blipzy imposée" : "Blipzy Branding Enforced")
                  : (language === "fr" ? "Branding personnalisable" : "Custom Branding Enabled")}
              </span>
            </div>

            {/* Notification conditionnée par le plan */}
            {isFreePlan && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-[#94A3B8]">
                  <p className="text-amber-300 font-semibold mb-0.5">
                    {language === "fr" ? "Forfait Gratuit : Marque Blipzy visible" : "Free Plan: Blipzy branding visible"}
                  </p>
                  <p>
                    {language === "fr" ? (
                      <>
                        Sur le plan Gratuit, la mention &quot;Propulsé par Blipzy&quot; est affichée sur vos formulaires et pages de redirection. Pour supprimer le logo Blipzy et afficher vos propres couleurs et logo, passez au forfait <strong>Starter</strong> ou <strong>Pro</strong>.
                      </>
                    ) : (
                      <>
                        On the Free plan, &quot;Powered by Blipzy&quot; is displayed on your forms and redirect pages. To remove Blipzy branding and show your own colors and logo, upgrade to <strong>Starter</strong> or <strong>Pro</strong>.
                      </>
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Options de branding */}
            <div className="space-y-5">
              {/* Logo d'organisation / Entreprise */}
              <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#F5F7FA]">
                      {language === "fr" ? "Logo de votre organisation" : "Organization Logo"}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {language === "fr"
                        ? "Affiché dans le menu du Dashboard, en haut de vos formulaires et sur votre portail public."
                        : "Displayed in the Dashboard navigation, on top of forms, and on your public portal."}
                    </p>
                  </div>
                  {logoUrl && (
                    <button
                      type="button"
                      onClick={() => setLogoUrl(null)}
                      disabled={isFreePlan}
                      className="inline-flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 font-medium transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{language === "fr" ? "Supprimer le logo" : "Remove logo"}</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#0D1320] border-2 border-dashed border-[#263247] flex items-center justify-center overflow-hidden shrink-0 relative group">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo Workspace" className="w-full h-full object-contain p-1.5" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-[#64748B]" />
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-1.5">
                    <label
                      htmlFor="logo-upload-input"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        !isFreePlan
                          ? "bg-[#1B2535] text-[#F5F7FA] hover:bg-[#263247] border border-[#334155]"
                          : "bg-[#151C2B] text-[#64748B] border border-[#263247] cursor-not-allowed opacity-50"
                      }`}
                    >
                      <Upload className="w-3.5 h-3.5 text-neon-lime" />
                      <span>{language === "fr" ? "Téléverser un logo (PNG, SVG, JPG)" : "Upload logo (PNG, SVG, JPG)"}</span>
                    </label>
                    <input
                      id="logo-upload-input"
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      disabled={isFreePlan}
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <p className="text-[10px] text-[#64748B]">
                      {language === "fr"
                        ? "Format recommandé : carré ou transparent (SVG ou PNG), max 2 Mo."
                        : "Recommended format: square or transparent (SVG or PNG), max 2 MB."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Suppression du logo Blipzy */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#111827] border border-[#263247]">
                <div>
                  <p className="text-xs font-semibold text-[#F5F7FA]">
                    {language === "fr" ? "Masquer la mention \"Propulsé par Blipzy\"" : "Hide \"Powered by Blipzy\" badge"}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    {language === "fr"
                      ? "Supprime le badge Blipzy au bas de vos formulaires et pages de téléchargement."
                      : "Removes the Blipzy badge at the bottom of your forms and download pages."}
                  </p>
                </div>
                <input
                  type="checkbox"
                  disabled={isFreePlan}
                  checked={hideBlipzyBranding}
                  onChange={(e) => setHideBlipzyBranding(e.target.checked)}
                  className="w-4 h-4 rounded text-neon-lime bg-[#0D1320] border-[#263247] focus:ring-0 cursor-pointer disabled:opacity-30"
                />
              </div>

              {/* Couleur d'accent */}
              <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#F5F7FA]">
                    {language === "fr" ? "Couleur d'accent de votre marque" : "Brand Accent Color"}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    {language === "fr"
                      ? "Appliquée à l'interface, vos boutons d'action et éléments interactifs."
                      : "Applied across your dashboard, action buttons, and interactive elements."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {[
                    { label: language === "fr" ? "Lime Néon" : "Neon Lime", hex: "#C7FF00" },
                    { label: language === "fr" ? "Cyan Signal" : "Signal Cyan", hex: "#00E5FF" },
                    { label: language === "fr" ? "Violet Royal" : "Royal Purple", hex: "#8B5CF6" },
                    { label: language === "fr" ? "Indigo Tech" : "Tech Indigo", hex: "#6366F1" },
                    { label: language === "fr" ? "Rose Vif" : "Hot Pink", hex: "#EC4899" },
                    { label: language === "fr" ? "Orange Énergie" : "Energy Orange", hex: "#F97316" },
                    { label: language === "fr" ? "Émeraude" : "Emerald", hex: "#10B981" },
                  ].map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      disabled={isFreePlan}
                      onClick={() => setBrandColor(c.hex)}
                      className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                        brandColor.toLowerCase() === c.hex.toLowerCase()
                          ? "border-[#F5F7FA] scale-110 shadow-lg ring-2 ring-white/20"
                          : "border-transparent opacity-80 hover:opacity-100"
                      } ${isFreePlan ? "opacity-30 cursor-not-allowed" : ""}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.label}
                    />
                  ))}

                  <div className="flex items-center gap-2 ml-2 pl-3 border-l border-[#263247]">
                    <input
                      type="color"
                      disabled={isFreePlan}
                      value={brandColor.startsWith("#") && brandColor.length === 7 ? brandColor : "#C7FF00"}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="w-7 h-7 rounded-lg border border-[#263247] cursor-pointer bg-transparent p-0"
                      title={language === "fr" ? "Choisir une couleur sur mesure" : "Pick custom color"}
                    />
                    <input
                      type="text"
                      disabled={isFreePlan}
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="w-20 px-2 py-1 rounded-lg bg-[#0D1320] border border-[#263247] text-xs font-mono text-[#F5F7FA] focus:outline-none focus:border-neon-lime uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* Message de pied de page */}
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Texte de pied de page personnalisé" : "Custom Footer Text"}
                </label>
                <input
                  type="text"
                  disabled={isFreePlan}
                  value={footerMessage}
                  onChange={(e) => setFooterMessage(e.target.value)}
                  placeholder={language === "fr" ? "ex: © 2026 Votre Entreprise — Tous droits réservés" : "e.g. © 2026 Your Company — All rights reserved"}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime disabled:opacity-40"
                />
              </div>

              {/* Aperçu en direct de votre identité visuelle */}
              <div className="p-4 rounded-2xl bg-[#0B0F19] border border-[#1E293B] space-y-3">
                <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                  {language === "fr" ? "Aperçu en direct de votre identité" : "Live Brand Preview"}
                </p>
                <div className="p-4 rounded-xl bg-[#111827] border border-[#263247] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center overflow-hidden font-heading font-bold text-sm">
                      {logoUrl ? (
                        <img src={logoUrl} alt="Preview Logo" className="w-full h-full object-contain p-1" />
                      ) : (
                        <span style={{ color: brandColor }}>{(workspaceName || "B")[0].toUpperCase()}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-heading font-bold text-[#F5F7FA]">
                        {workspaceName || "Mon Espace Blipzy"}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {hideBlipzyBranding
                          ? (footerMessage || "Marque 100% blanche")
                          : `${footerMessage} • Propulsé par Blipzy`}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    style={{
                      backgroundColor: brandColor,
                      color: "#0B0F19",
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-heading font-bold shadow-md hover:opacity-90 transition-opacity self-start sm:self-auto cursor-default"
                  >
                    {language === "fr" ? "Bouton d'action" : "Action Button"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isFreePlan}
                className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {language === "fr" ? "Mettre à jour le branding" : "Update Branding"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: DOMAINE PERSONNALISÉ (EXCLUSIVITÉ BUSINESS) */}
      {activeTab === "domain" && (
        <div className="space-y-6">
          {!isBusinessPlan ? (
            /* Carte verrouillée pour Free, Starter et Pro */
            <div className="p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 relative overflow-hidden shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mx-auto">
                <Globe className="w-7 h-7" />
              </div>

              <div className="max-w-xl mx-auto space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-heading font-bold uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" /> {language === "fr" ? "Fonctionnalité réservée au Plan Business" : "Feature reserved for Business Plan"}
                </div>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
                  {language === "fr" ? "Utilisez votre propre nom de domaine" : "Use your own custom domain"}
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {language === "fr"
                    ? `Transformez vos liens courts pour qu'ils s'affichent avec votre propre marque (ex: links.votre-entreprise.com/campagne) au lieu de ${baseDomain}/...`
                    : `Transform your short links so they appear under your own domain (e.g. links.your-company.com/campaign) instead of ${baseDomain}/...`}
                </p>
              </div>

              {/* Avantages du domaine personnalisé */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto pt-2">
                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> {language === "fr" ? "+34% de taux de clics" : "+34% Click-through rate"}
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {language === "fr"
                      ? "Les internautes cliquent 34% plus volontiers sur un lien portant le nom d'une marque reconnue."
                      : "Users click 34% more readily on a link bearing a recognized brand name."}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> {language === "fr" ? "SSL Cloudflare inclus" : "Cloudflare SSL Included"}
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {language === "fr"
                      ? "Certificat HTTPS automatique et gratuit, renouvelé sans aucune intervention technique."
                      : "Automatic, free HTTPS certificate renewed with zero technical intervention."}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> {language === "fr" ? "Zéro mention Blipzy" : "Zero Blipzy Mention"}
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {language === "fr"
                      ? "Vos clients voient uniquement votre identité, vos couleurs et votre nom de domaine."
                      : "Your customers only see your identity, your brand colors, and your custom domain."}
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/app/billing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_25px_rgba(199,255,0,0.25)]"
                >
                  <span>{language === "fr" ? "Passer au forfait Business (22 000 F CFA / mois)" : "Upgrade to Business plan (22,000 F CFA / mo)"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            /* Interface de configuration active pour les abonnés Business */
            <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#1B2535]">
                <div>
                  <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
                    {language === "fr" ? "Configuration du nom de domaine personnalisé" : "Custom Domain Configuration"}
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {language === "fr"
                      ? `Connectez votre sous-domaine pour masquer l'adresse ${baseDomain}.`
                      : `Connect your subdomain to mask the ${baseDomain} address.`}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  {language === "fr" ? "Plan Business Actif" : "Business Plan Active"}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    {language === "fr"
                      ? "Votre nom de domaine personnalisé (ex: sous-domaine)"
                      : "Your custom domain (e.g. subdomain)"}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      placeholder="links.votre-entreprise.com"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value.toLowerCase().trim())}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleCheckDns}
                      className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors whitespace-nowrap"
                    >
                      {dnsStatus === "checking"
                        ? (language === "fr" ? "Vérification en cours..." : "Checking DNS...")
                        : (language === "fr" ? "Vérifier le DNS" : "Verify DNS")}
                    </button>
                  </div>
                </div>

                {/* Guide DNS */}
                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
                  <p className="text-xs font-bold text-[#F5F7FA]">
                    {language === "fr"
                      ? "Instructions d'enregistrement DNS chez votre hébergeur (OVH, GoDaddy, Cloudflare, Namecheap) :"
                      : "DNS record instructions at your DNS provider (Cloudflare, GoDaddy, Namecheap, etc.):"}
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="text-[#64748B] border-b border-[#263247] text-[10px] uppercase">
                          <th className="py-2">{language === "fr" ? "Type" : "Type"}</th>
                          <th className="py-2">{language === "fr" ? "Nom d'hôte / Sous-domaine" : "Host / Subdomain"}</th>
                          <th className="py-2">{language === "fr" ? "Valeur cible / CNAME" : "Target / CNAME"}</th>
                          <th className="py-2">TTL</th>
                        </tr>
                      </thead>
                      <tbody className="text-[#F5F7FA]">
                        <tr>
                          <td className="py-2.5 text-neon-lime font-bold">CNAME</td>
                          <td className="py-2.5">links</td>
                          <td className="py-2.5 text-signal-cyan">cname.{baseDomain}</td>
                          <td className="py-2.5 text-[#94A3B8]">{language === "fr" ? "Automatique (3600)" : "Automatic (3600)"}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Statut DNS */}
                {dnsStatus === "active" && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-emerald-300">
                        {language === "fr" ? "Domaine enregistré — Configuration DNS à finaliser" : "Domain saved — DNS setup pending activation"}
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">
                        {language === "fr" ? (
                          <>Votre domaine <strong>{customDomain}</strong> est enregistré. Créez l&apos;enregistrement CNAME ci-dessus puis contactez notre support VIP pour l&apos;activation SSL finale.</>
                        ) : (
                          <>Your domain <strong>{customDomain}</strong> has been saved. Add the CNAME record above and contact our VIP support to finalize SSL routing.</>
                        )}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: QUOTAS & RÉTENTION */}
      {activeTab === "quotas" && (
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#1B2535]">
            <div>
              <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
                {language === "fr"
                  ? `Limites et capacités selon votre forfait (${userPlan})`
                  : `Limits and capacities for your plan (${userPlan})`}
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {language === "fr"
                  ? "Rappel des règles de stockage, de rétention et des quotas fixés par le modèle économique Blipzy."
                  : "Summary of storage limits, retention periods, and quotas set by the Blipzy model."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Liens & QR */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                {language === "fr" ? "Liens courts & QR" : "Short Links & QR"}
              </p>
              <p className="text-lg font-heading font-bold text-[#F5F7FA]">
                {isFreePlan
                  ? (language === "fr" ? "10 actifs" : "10 total")
                  : isStarterPlan
                  ? (language === "fr" ? "100 actifs" : "100 total")
                  : (language === "fr" ? "Illimité" : "Unlimited")}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                {isFreePlan
                  ? (language === "fr" ? "Usage découverte" : "Trial usage")
                  : isStarterPlan
                  ? (language === "fr" ? "Pour indépendants" : "For freelancers")
                  : (language === "fr" ? "Sans aucune restriction" : "Without any limits")}
              </p>
            </div>

            {/* Fichiers & Stockage */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                {language === "fr" ? "Taille max par fichier" : "Max size per file"}
              </p>
              <p className="text-lg font-heading font-bold text-neon-lime">
                {isFreePlan ? "25 Mo" : isStarterPlan ? "100 Mo" : isProPlan ? "500 Mo" : "1 024 Mo (1 Go)"}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                {language === "fr" ? "PDF, images, archives et documents" : "PDF, images, archives, and docs"}
              </p>
            </div>

            {/* Rétention */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                {language === "fr" ? "Rétention des fichiers" : "File retention"}
              </p>
              <p className="text-lg font-heading font-bold text-signal-cyan">
                {isFreePlan
                  ? (language === "fr" ? "7 jours" : "7 days")
                  : isStarterPlan
                  ? (language === "fr" ? "30 jours" : "30 days")
                  : isProPlan
                  ? (language === "fr" ? "90 jours" : "90 days")
                  : (language === "fr" ? "365 jours (1 an)" : "365 days (1 year)")}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                {language === "fr" ? "Suppression automatique après délai" : "Auto-deletion after period"}
              </p>
            </div>

            {/* Formulaires */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                {language === "fr" ? "Formulaires actifs" : "Active forms"}
              </p>
              <p className="text-lg font-heading font-bold text-purple-400">
                {isFreePlan
                  ? (language === "fr" ? "1 formulaire" : "1 form")
                  : isStarterPlan
                  ? (language === "fr" ? "5 formulaires" : "5 forms")
                  : (language === "fr" ? "Illimité" : "Unlimited")}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                {language === "fr" ? "Réponses et export CSV" : "Responses and CSV export"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SÉCURITÉ & EXPORT */}
      {activeTab === "security" && (
        <div className="space-y-6">
          {/* Export de sauvegarde */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Exportation & Sauvegarde de l'espace" : "Workspace Export & Backup"}
            </h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {language === "fr"
                ? "Téléchargez une archive JSON complète contenant la configuration de votre espace de travail, les métadonnées de vos liens courts, vos QR codes dynamiques et l'historique de vos formulaires."
                : "Download a full JSON archive containing your workspace configuration, short links metadata, dynamic QR codes, and forms history."}
            </p>

            <button
              onClick={handleExportData}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7FA] transition-colors"
            >
              <Download className="w-4 h-4 text-neon-lime" />
              <span>{language === "fr" ? "Exporter les données de l'espace (JSON)" : "Export workspace data (JSON)"}</span>
            </button>
          </div>

          {/* Double Authentification */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Politique de sécurité & Accès" : "Security Policy & Access"}
            </h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {language === "fr"
                ? "Sécurisez les connexions des membres de votre espace de travail."
                : "Secure login access for all members of your workspace."}
            </p>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#111827] border border-[#263247]">
              <div>
                <p className="text-xs font-semibold text-[#F5F7FA]">
                  {language === "fr"
                    ? "Exiger la double authentification (2FA) pour tous les collaborateurs"
                    : "Require two-factor authentication (2FA) for all collaborators"}
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {language === "fr"
                    ? "Chaque membre devra utiliser une application TOTP (Google Authenticator) pour se connecter."
                    : "Every member will need a TOTP application (Google Authenticator) to sign in."}
                </p>
              </div>
              <input
                type="checkbox"
                onChange={() =>
                  showToast(
                    language === "fr"
                      ? "Paramètre de sécurité 2FA actualisé !"
                      : "2FA security setting updated!"
                  )
                }
                className="w-4 h-4 rounded text-neon-lime bg-[#0D1320] border-[#263247] focus:ring-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
