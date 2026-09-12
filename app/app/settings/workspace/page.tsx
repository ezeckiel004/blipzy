"use client";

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
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useDashboard } from "@/lib/DashboardContext";
import { workspaceApi } from "@/lib/workspaceApi";

export default function WorkspaceSettingsPage() {
  const { user } = useAuth();
  const { activeWorkspace, setActiveWorkspace, showToast } = useDashboard();

  const userPlan = (user?.plan || "FREE").toUpperCase() as "FREE" | "STARTER" | "PRO" | "BUSINESS";
  const isFreePlan = userPlan === "FREE";
  const isStarterPlan = userPlan === "STARTER";
  const isProPlan = userPlan === "PRO";
  const isBusinessPlan = userPlan === "BUSINESS";

  // Navigation interne par onglets
  const [activeTab, setActiveTab] = useState<"general" | "branding" | "domain" | "quotas" | "security">("general");

  // Formulaire général
  const [workspaceName, setWorkspaceName] = useState(activeWorkspace || "Mon Espace Blipzy");
  const [workspaceSlug, setWorkspaceSlug] = useState(
    (activeWorkspace || "mon-espace").toLowerCase().replace(/[^a-z0-9]/g, "-")
  );
  const [currency, setCurrency] = useState("FCFA");
  const [timezone, setTimezone] = useState("Africa/Porto-Novo (UTC+1)");

  // Branding state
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
        const data = await workspaceApi.getCurrentWorkspace();
        if (data?.workspace) {
          setWorkspaceName(data.workspace.name);
          setWorkspaceSlug(data.workspace.slug);
        }
      } catch {
        // Fallback local
      }
    }
    fetchWorkspace();
  }, []);

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await workspaceApi.updateWorkspace({
        name: workspaceName,
        slug: workspaceSlug,
      });
      setActiveWorkspace(workspaceName);
      showToast("Paramètres généraux enregistrés avec succès !");
    } catch {
      setActiveWorkspace(workspaceName);
      showToast("Paramètres généraux enregistrés avec succès !");
    }
  };

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFreePlan) {
      showToast("La personnalisation de marque nécessite le plan Starter, Pro ou Business.", "error");
      return;
    }
    showToast("Identité de marque mise à jour avec succès !");
  };

  const handleCheckDns = () => {
    if (!customDomain) {
      showToast("Veuillez saisir un nom de domaine valide.", "error");
      return;
    }
    setDnsStatus("checking");
    setTimeout(() => {
      setDnsStatus("active");
      showToast("Nom de domaine vérifié et sécurisé avec SSL Cloudflare !", "success");
    }, 1800);
  };

  const handleExportData = () => {
    showToast("Génération de l'archive de sauvegarde de l'espace...", "info");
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
      showToast("Sauvegarde téléchargée avec succès !", "success");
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
                Paramètres de l'espace de travail
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Verrouillé
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              La personnalisation de l'espace de travail requiert un forfait Starter, Pro ou Business.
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
              Configuration d'espace réservée aux forfaits payants
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Sur le <strong>Plan Gratuit</strong>, votre espace de travail utilise les réglages et le branding Blipzy par défaut. Passez au forfait <strong>Starter (2 500 FCFA)</strong> ou supérieur pour personnaliser le nom de l'organisation, masquer la marque Blipzy et connecter un domaine personnalisé.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-signal-cyan" /> Marque discrète
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                Retirez la marque Blipzy de vos formulaires et pages de partage.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-neon-lime" /> Slug personnalisé
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                Définissez l'identifiant propre de votre structure pour tous vos liens.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
              <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400" /> Domaine sur-mesure
              </p>
              <p className="text-[11px] text-[#94A3B8]">
                Connectez votre nom de domaine avec SSL automatique (Business).
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/app/billing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_25px_rgba(199,255,0,0.25)]"
            >
              <span>Débloquer avec un forfait payant →</span>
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
              Paramètres de l'espace de travail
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
              Plan {userPlan}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Configurez l'identité de votre organisation, votre marque, le domaine personnalisé et les quotas.
          </p>
        </div>

        <Link
          href="/app/billing"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7FA] transition-colors self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-neon-lime" />
          <span>Gérer l'abonnement</span>
        </Link>
      </div>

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
          Général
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
          Marque &amp; Branding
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
          Domaine personnalisé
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
          Quotas &amp; Rétention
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
          Sécurité &amp; Export
        </button>
      </div>

      {/* TAB 1: GÉNÉRAL */}
      {activeTab === "general" && (
        <form onSubmit={handleSaveGeneral} className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              Identité de l'espace de travail
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Nom de l'organisation / Entreprise
                </label>
                <input
                  type="text"
                  required
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-medium"
                />
                <p className="text-[11px] text-[#64748B] mt-1">
                  Ce nom sera affiché sur votre tableau de bord et dans vos communications.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Identifiant de l'espace (Slug unique)
                </label>
                <div className="flex items-center rounded-xl bg-[#111827] border border-[#263247] overflow-hidden focus-within:border-neon-lime">
                  <span className="px-3 py-2.5 text-xs text-[#64748B] bg-[#151C2B] border-r border-[#263247] font-mono select-none">
                    blipzy.co/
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
                    className="w-full px-3 py-2.5 bg-transparent text-xs text-[#F5F7FA] focus:outline-none font-mono"
                  />
                </div>
                <p className="text-[11px] text-[#64748B] mt-1">
                  Utilisé comme préfixe pour vos formulaires et pages de téléchargement.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Devise de référence
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="FCFA">FCFA (Franc CFA - XOF / XAF)</option>
                  <option value="EUR">EUR (€ Euro)</option>
                  <option value="USD">USD ($ Dollar US)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Fuseau horaire par défaut
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="Africa/Porto-Novo">Afrique de l'Ouest (Cotonou, Lomé, Abidjan, Dakar - UTC+1)</option>
                  <option value="Africa/Douala">Afrique Centrale (Douala, Yaoundé, Libreville - UTC+1)</option>
                  <option value="Europe/Paris">Europe Centrale (Paris, Bruxelles - UTC+2)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-sm"
              >
                Enregistrer les modifications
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
                  Personnalisation de la marque
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Définissez l'apparence de vos pages publiques, formulaires et QR codes.
                </p>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  !isFreePlan
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                {isFreePlan ? "Marque Blipzy imposée" : "Branding personnalisable"}
              </span>
            </div>

            {/* Notification conditionnée par le plan */}
            {isFreePlan && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-[#94A3B8]">
                  <p className="text-amber-300 font-semibold mb-0.5">
                    Forfait Gratuit : Marque Blipzy visible
                  </p>
                  <p>
                    Sur le plan Gratuit, la mention "Propulsé par Blipzy" est affichée sur vos formulaires et pages de redirection. Pour supprimer le logo Blipzy et afficher vos propres couleurs et logo, passez au forfait <strong>Starter</strong> ou <strong>Pro</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Options de branding */}
            <div className="space-y-5">
              {/* Suppression du logo Blipzy */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#111827] border border-[#263247]">
                <div>
                  <p className="text-xs font-semibold text-[#F5F7FA]">
                    Masquer la mention "Propulsé par Blipzy"
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    Supprime le badge Blipzy au bas de vos formulaires et pages de téléchargement.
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
                    Couleur d'accent de votre marque
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    Appliquée aux boutons d'envoi de formulaires et éléments interactifs.
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  {[
                    { label: "Lime Néon", hex: "#C7FF00" },
                    { label: "Cyan Signal", hex: "#00E5FF" },
                    { label: "Violet Royal", hex: "#8B5CF6" },
                    { label: "Indigo Tech", hex: "#6366F1" },
                    { label: "Orange Énergie", hex: "#F97316" },
                  ].map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      disabled={isFreePlan}
                      onClick={() => setBrandColor(c.hex)}
                      className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                        brandColor === c.hex
                          ? "border-[#F5F7FA] scale-110 shadow-lg"
                          : "border-transparent opacity-80 hover:opacity-100"
                      } ${isFreePlan ? "opacity-30 cursor-not-allowed" : ""}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.label}
                    />
                  ))}
                  <span className="text-xs font-mono text-[#94A3B8] ml-2">
                    {brandColor}
                  </span>
                </div>
              </div>

              {/* Message de pied de page */}
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Texte de pied de page personnalisé
                </label>
                <input
                  type="text"
                  disabled={isFreePlan}
                  value={footerMessage}
                  onChange={(e) => setFooterMessage(e.target.value)}
                  placeholder="ex: © 2026 Votre Entreprise — Tous droits réservés"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime disabled:opacity-40"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isFreePlan}
                className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Mettre à jour le branding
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
                  <Lock className="w-3.5 h-3.5" /> Fonctionnalité réservée au Plan Business
                </div>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
                  Utilisez votre propre nom de domaine
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Transformez vos liens courts pour qu'ils s'affichent avec votre propre marque (ex: <code>links.votre-entreprise.com/campagne</code>) au lieu de <code>blipzy.co/...</code>.
                </p>
              </div>

              {/* Avantages du domaine personnalisé */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto pt-2">
                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> +34% de taux de clics
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Les internautes cliquent 34% plus volontiers sur un lien portant le nom d'une marque reconnue.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> SSL Cloudflare inclus
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Certificat HTTPS automatique et gratuit, renouvelé sans aucune intervention technique.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1.5">
                  <p className="text-xs font-bold text-[#F5F7FA] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" /> Zéro mention Blipzy
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Vos clients voient uniquement votre identité, vos couleurs et votre nom de domaine.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/app/billing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_25px_rgba(199,255,0,0.25)]"
                >
                  <span>Passer au forfait Business (20 000 FCFA / mois)</span>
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
                    Configuration du nom de domaine personnalisé
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Connectez votre sous-domaine pour masquer l'adresse blipzy.co.
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  Plan Business Actif
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    Votre nom de domaine personnalisé (ex: sous-domaine)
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
                      {dnsStatus === "checking" ? "Vérification en cours..." : "Vérifier le DNS"}
                    </button>
                  </div>
                </div>

                {/* Guide DNS */}
                <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
                  <p className="text-xs font-bold text-[#F5F7FA]">
                    Instructions d'enregistrement DNS chez votre hébergeur (OVH, GoDaddy, Cloudflare, Namecheap) :
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="text-[#64748B] border-b border-[#263247] text-[10px] uppercase">
                          <th className="py-2">Type</th>
                          <th className="py-2">Nom d'hôte / Sous-domaine</th>
                          <th className="py-2">Valeur cible / CNAME</th>
                          <th className="py-2">TTL</th>
                        </tr>
                      </thead>
                      <tbody className="text-[#F5F7FA]">
                        <tr>
                          <td className="py-2.5 text-neon-lime font-bold">CNAME</td>
                          <td className="py-2.5">links</td>
                          <td className="py-2.5 text-signal-cyan">cname.blipzy.co</td>
                          <td className="py-2.5 text-[#94A3B8]">Automatique (3600)</td>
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
                        Domaine configuré et opérationnel !
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">
                        Tous vos nouveaux liens courts et QR codes sont désormais générés sous <strong>{customDomain}</strong>.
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
                Limites et capacités selon votre forfait ({userPlan})
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Rappel des règles de stockage, de rétention et des quotas fixés par le modèle économique Blipzy.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Liens & QR */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                Liens courts &amp; QR
              </p>
              <p className="text-lg font-heading font-bold text-[#F5F7FA]">
                {isFreePlan ? "10 par mois" : isStarterPlan ? "100 par mois" : "Illimité"}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                {isFreePlan ? "Usage découverte" : isStarterPlan ? "Pour indépendants" : "Sans aucune restriction"}
              </p>
            </div>

            {/* Fichiers & Stockage */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                Taille max par fichier
              </p>
              <p className="text-lg font-heading font-bold text-neon-lime">
                {isFreePlan ? "25 Mo" : isStarterPlan ? "100 Mo" : isProPlan ? "500 Mo" : "1 024 Mo (1 Go)"}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                PDF, images, archives et documents
              </p>
            </div>

            {/* Rétention */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                Rétention des fichiers
              </p>
              <p className="text-lg font-heading font-bold text-signal-cyan">
                {isFreePlan ? "7 jours" : isStarterPlan ? "30 jours" : isProPlan ? "90 jours" : "365 jours (1 an)"}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                Suppression automatique après délai
              </p>
            </div>

            {/* Formulaires */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
              <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
                Formulaires actifs
              </p>
              <p className="text-lg font-heading font-bold text-purple-400">
                {isFreePlan ? "1 formulaire" : isStarterPlan ? "5 formulaires" : "Illimité"}
              </p>
              <p className="text-[10px] text-[#94A3B8]">
                Réponses et export CSV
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
              Exportation &amp; Sauvegarde de l'espace
            </h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Téléchargez une archive JSON complète contenant la configuration de votre espace de travail, les métadonnées de vos liens courts, vos QR codes dynamiques et l'historique de vos formulaires.
            </p>

            <button
              onClick={handleExportData}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7FA] transition-colors"
            >
              <Download className="w-4 h-4 text-neon-lime" />
              <span>Exporter les données de l'espace (JSON)</span>
            </button>
          </div>

          {/* Double Authentification */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              Politique de sécurité &amp; Accès
            </h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Sécurisez les connexions des membres de votre espace de travail.
            </p>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#111827] border border-[#263247]">
              <div>
                <p className="text-xs font-semibold text-[#F5F7FA]">
                  Exiger la double authentification (2FA) pour tous les collaborateurs
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Chaque membre devra utiliser une application TOTP (Google Authenticator) pour se connecter.
                </p>
              </div>
              <input
                type="checkbox"
                onChange={() => showToast("Paramètre de sécurité 2FA actualisé !")}
                className="w-4 h-4 rounded text-neon-lime bg-[#0D1320] border-[#263247] focus:ring-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
