"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  FileUp,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Shield,
  Zap,
  Lock,
  Clock,
  Sparkles,
  Smartphone,
  Eye,
  AlertTriangle,
  Download,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"link" | "qr" | "file" | "form">("link");

  // Tab 1 state: Link shortener
  const [customSlug, setCustomSlug] = useState("mon-offre-2026");
  const [copiedLink, setCopiedLink] = useState(false);

  // Tab 2 state: QR code
  const [qrColor, setQrColor] = useState<string>("#C7FF00"); // Lime
  const [qrTarget, setQrTarget] = useState("blipzy.com/menu-restaurant");

  // Tab 3 state: File share
  const [passwordProtected, setPasswordProtected] = useState(true);
  const [retentionDays, setRetentionDays] = useState(14);

  // Tab 4 state: Form Exam mode
  const [examModeActive, setExamModeActive] = useState(true);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://blipzy.com/${customSlug}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const isFr = language === "fr";

  return (
    <section className="relative pt-8 sm:pt-14 pb-20 sm:pb-28 overflow-hidden bg-transparent">
      {/* Ambient Radial Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-neon-lime/10 via-signal-cyan/5 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Quality Product Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-[#F8FAFC] mb-6 backdrop-blur-md shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-neon-lime animate-pulse" />
          <span className="text-[#CBD5E1]">
            {isFr
              ? "Écosystème professionnel tout-en-un"
              : "All-in-one sharing & collection toolkit"}
          </span>
          <span className="text-[#64748B]">•</span>
          <span className="text-neon-lime font-mono font-semibold">
            {isFr ? "30 jours offerts" : "30-day free trial"}
          </span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08] max-w-5xl mx-auto">
          {isFr ? (
            <>
              Tout ce que vous partagez, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-neon-lime via-[#93C5FD] to-emerald-400 bg-clip-text text-transparent">
                centralisé en un seul endroit.
              </span>
            </>
          ) : (
            <>
              Everything you share, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-neon-lime via-[#93C5FD] to-emerald-400 bg-clip-text text-transparent">
                unified in one single tool.
              </span>
            </>
          )}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-[#94A3B8] max-w-3xl mx-auto font-normal leading-relaxed">
          {isFr
            ? "Raccourcissez des liens avec statistiques complètes, imprimez des QR codes modifiables à distance, hébergez des fichiers sans compression et collectez des commandes ou des examens en ligne."
            : "Shorten links with deep analytics, print QR codes editable remotely, host full-resolution documents without messaging compression, and collect form submissions or anti-cheat tests."}
        </p>

        {/* Action CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-sm sm:text-base hover:bg-lime-hover transition-all shadow-[0_4px_24px_rgba(199,255,0,0.25)] active:scale-[0.98] cursor-pointer"
          >
            <span>{isFr ? "Démarrer l'essai gratuit 30 jours" : "Start 30-day free trial"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#interactive-demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F8FAFC] text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>{isFr ? "Tester le playground en direct" : "Try interactive playground"}</span>
          </a>
        </div>

        {/* Reassurance Checkmarks */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {isFr ? "Sans carte bancaire" : "No credit card required"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {isFr ? "Redirection ultra-rapide < 200ms" : "Ultra-fast redirection < 200ms"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {isFr ? "Mobile Money (MTN, Moov, Wave, Orange)" : "Mobile Money & Card payments"}
          </span>
        </div>

        {/* INTERACTIVE PLAYGROUND (The Living Software Sandbox) */}
        <div id="interactive-demo" className="mt-14 sm:mt-20 max-w-5xl mx-auto text-left">
          <div className="rounded-3xl bg-[#0B0E17] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden">
            {/* Console Window Header */}
            <div className="bg-[#0F1320] border-b border-white/10 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-[#64748B] hidden sm:inline">
                  blipzy.com/playground
                </span>
              </div>

              {/* 4 Interactive Switcher Tabs */}
              <div className="flex items-center gap-1 bg-[#080B12] p-1 rounded-xl border border-white/5 overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() => setActiveTab("link")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    activeTab === "link"
                      ? "bg-neon-lime text-obsidian shadow-sm"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{isFr ? "1. Liens courts" : "1. Short Links"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("qr")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    activeTab === "qr"
                      ? "bg-neon-lime text-obsidian shadow-sm"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{isFr ? "2. QR Codes" : "2. QR Codes"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("file")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    activeTab === "file"
                      ? "bg-neon-lime text-obsidian shadow-sm"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  <FileUp className="w-3.5 h-3.5" />
                  <span>{isFr ? "3. Fichiers" : "3. Files"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("form")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    activeTab === "form"
                      ? "bg-neon-lime text-obsidian shadow-sm"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>{isFr ? "4. Formulaires" : "4. Forms"}</span>
                </button>
              </div>
            </div>

            {/* TAB 1: SHORT LINK INTERACTIVE DEMO */}
            {activeTab === "link" && (
              <div className="p-5 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neon-lime">
                      {isFr ? "Générateur de lien court personnalisé" : "Custom Short Link Generator"}
                    </span>
                    <span className="text-xs text-emerald-400 font-mono">
                      {isFr ? "⚡ 142 ms de temps de réponse" : "⚡ 142 ms response time"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8FAFC]">
                    {isFr
                      ? "Transformez une longue URL illisible en un lien de marque percutant"
                      : "Turn long messy URLs into high-converting branded links"}
                  </h3>
                </div>

                {/* Live Input & Output Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left: Configuration */}
                  <div className="lg:col-span-7 space-y-3.5">
                    <div>
                      <label className="text-xs text-[#94A3B8] block mb-1">
                        {isFr ? "Votre URL de destination (WhatsApp, catalogue, page...) :" : "Original destination URL:"}
                      </label>
                      <div className="p-3 rounded-xl bg-[#080B12] border border-white/10 text-xs font-mono text-[#CBD5E1] truncate">
                        https://instagram.com/p/C7Xm2Pq0192_boutique_collection_automne
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-[#94A3B8] block mb-1">
                        {isFr ? "Personnalisez votre slug court :" : "Customize short slug:"}
                      </label>
                      <div className="flex items-center rounded-xl bg-[#080B12] border border-white/10 px-3 py-2 text-xs font-mono focus-within:border-neon-lime transition-colors">
                        <span className="text-[#64748B] select-none">blipzy.com/</span>
                        <input
                          type="text"
                          value={customSlug}
                          onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                          className="bg-transparent text-[#F8FAFC] font-bold focus:outline-none flex-1 ml-0.5"
                          placeholder="votre-lien"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-colors cursor-pointer"
                        >
                          {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedLink ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le lien court" : "Copy short link")}</span>
                        </button>
                        <span className="text-xs text-[#64748B] font-mono">
                          blipzy.com/{customSlug}
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold">
                        ✓ {isFr ? "Disponible" : "Available"}
                      </span>
                    </div>
                  </div>

                  {/* Right: Simulated Real-time Metrics Card */}
                  <div className="lg:col-span-5 bg-[#0E1322] rounded-2xl p-4 sm:p-5 border border-white/10 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <span className="text-xs font-semibold text-[#CBD5E1]">
                        {isFr ? "Statistiques en direct" : "Live Analytics"}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                        {isFr ? "En temps réel" : "Realtime"}
                      </span>
                    </div>

                    <div>
                      <p className="text-2xl font-heading font-bold text-[#F8FAFC]">1,842</p>
                      <p className="text-xs text-[#94A3B8]">{isFr ? "Clics enregistrés ce mois" : "Clicks this month"}</p>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <div className="flex justify-between text-[#94A3B8] mb-1">
                          <span>WhatsApp & Instagram</span>
                          <span className="text-neon-lime font-mono font-bold">78%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full bg-neon-lime rounded-full w-[78%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[#94A3B8] mb-1">
                          <span>{isFr ? "Mobile (iOS & Android)" : "Mobile Devices"}</span>
                          <span className="text-signal-cyan font-mono font-bold">92%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full bg-signal-cyan rounded-full w-[92%]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DYNAMIC QR CODE INTERACTIVE DEMO */}
            {activeTab === "qr" && (
              <div className="p-5 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neon-lime">
                      {isFr ? "QR Code Vectoriel & Modifiable à Distance" : "Dynamic Vector QR Code"}
                    </span>
                    <span className="text-xs text-neon-lime font-mono">
                      {isFr ? "✓ Ne réimprimez jamais vos supports" : "✓ Never reprint physical flyers"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8FAFC]">
                    {isFr
                      ? "Imprimez sur vos tables, flyers ou emballages : changez la destination quand vous voulez"
                      : "Print on menus, packaging or packaging: change target destination anytime"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left: Interactive Controls */}
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label className="text-xs text-[#94A3B8] block mb-1">
                        {isFr ? "Destination actuelle du QR Code :" : "Current destination URL:"}
                      </label>
                      <input
                        type="text"
                        value={qrTarget}
                        onChange={(e) => setQrTarget(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B12] border border-white/10 text-xs font-mono text-[#F8FAFC] focus:outline-none focus:border-neon-lime transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-[#94A3B8] block mb-2">
                        {isFr ? "Couleur de personnalisation de marque :" : "Brand color customization:"}
                      </label>
                      <div className="flex items-center gap-3">
                        {[
                          { name: "Lime", hex: "#C7FF00" },
                          { name: "Cyan", hex: "#06B6D4" },
                          { name: "Emerald", hex: "#10B981" },
                          { name: "Violet", hex: "#8B5CF6" },
                          { name: "Blanc", hex: "#FFFFFF" },
                        ].map((c) => (
                          <button
                            key={c.hex}
                            type="button"
                            onClick={() => setQrColor(c.hex)}
                            className={`w-8 h-8 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                              qrColor === c.hex ? "scale-110 border-white shadow-md" : "border-white/20 opacity-80"
                            }`}
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          >
                            {qrColor === c.hex && (
                              <Check className={`w-4 h-4 ${c.hex === "#FFFFFF" || c.hex === "#C7FF00" ? "text-black" : "text-white"}`} />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-neon-lime/10 border border-neon-lime/20 text-xs text-[#CBD5E1] space-y-1">
                      <p className="font-semibold text-neon-lime">
                        💡 {isFr ? "Le saviez-vous ?" : "Did you know?"}
                      </p>
                      <p className="text-[#94A3B8] leading-relaxed">
                        {isFr
                          ? "Si vous changez de numéro WhatsApp, de carte de restaurant ou de site web dans 6 mois, vos QR codes déjà imprimés restent fonctionnels. Vous mettez à jour l'URL depuis votre dashboard en 2 clics."
                          : "If your menu, WhatsApp number or offer changes, your printed QR codes keep working. Simply update the redirect URL in your dashboard."}
                      </p>
                    </div>
                  </div>

                  {/* Right: Live Dynamic SVG QR Simulation */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center">
                    <div className="p-6 bg-[#080B12] rounded-3xl border border-white/15 shadow-2xl flex flex-col items-center space-y-4">
                      {/* Responsive Styled SVG QR */}
                      <div className="w-44 h-44 bg-white p-3 rounded-2xl shadow-inner flex flex-col justify-between">
                        <div className="flex justify-between">
                          <div className="w-12 h-12 border-4 p-1 rounded-md" style={{ borderColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }}>
                            <div className="w-full h-full rounded-sm" style={{ backgroundColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }} />
                          </div>
                          <div className="w-12 h-12 border-4 p-1 rounded-md" style={{ borderColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }}>
                            <div className="w-full h-full rounded-sm" style={{ backgroundColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }} />
                          </div>
                        </div>

                        {/* QR Center Badge */}
                        <div className="text-[10px] font-heading font-extrabold text-center tracking-widest text-[#0F172A]">
                          BLIPZY
                        </div>

                        <div className="flex justify-between items-end">
                          <div className="w-12 h-12 border-4 p-1 rounded-md" style={{ borderColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }}>
                            <div className="w-full h-full rounded-sm" style={{ backgroundColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }} />
                          </div>
                          <div className="grid grid-cols-3 gap-1">
                            <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }} />
                            <span className="w-2 h-2 rounded-xs bg-[#0F172A]" />
                            <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: qrColor === "#FFFFFF" ? "#0F172A" : qrColor }} />
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-xs font-mono font-semibold text-[#F8FAFC]">
                          blipzy.com/qr/live
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {isFr ? "Export disponible en SVG vectoriel & PNG HD" : "Available in Vector SVG & High-Res PNG"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: FILE SHARING INTERACTIVE DEMO */}
            {activeTab === "file" && (
              <div className="p-5 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neon-lime">
                      {isFr ? "Partage de Fichiers & Catalogues Haute Vitesse" : "High-Speed Document & Media Delivery"}
                    </span>
                    <span className="text-xs text-signal-cyan font-mono">
                      Cloudflare R2 • {isFr ? "Sans compression WhatsApp" : "Zero compression"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8FAFC]">
                    {isFr
                      ? "Envoyez des PDF, vidéos et catalogues volumineux sans dégrader la qualité"
                      : "Send heavy PDF portfolios, videos and catalogs without quality loss"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: File Preview Card */}
                  <div className="lg:col-span-7 bg-[#080B12] rounded-2xl p-5 border border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold font-mono text-sm">
                          PDF
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#F8FAFC]">
                            Catalogue_Collection_2026.pdf
                          </p>
                          <p className="text-xs text-[#64748B]">
                            24.8 Mo • {isFr ? "Hébergé sur stockage sécurisé" : "Hosted on secure storage"}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                        {isFr ? "Téléchargement direct" : "Direct Download"}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0E1322] border border-white/5 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-[#94A3B8]">
                        <span className="flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-neon-lime" />
                          {isFr ? "Protection par mot de passe :" : "Password protection:"}
                        </span>
                        <span className="font-mono text-[#F8FAFC]">
                          {passwordProtected ? (isFr ? "Activée (clients autorisés)" : "Enabled") : (isFr ? "Désactivée" : "Disabled")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[#94A3B8]">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-signal-cyan" />
                          {isFr ? "Délai de rétention :" : "Retention period:"}
                        </span>
                        <span className="font-mono text-[#F8FAFC]">
                          {retentionDays} {isFr ? "jours (auto-nettoyage)" : "days (auto-cleanup)"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Security & Options toggles */}
                  <div className="lg:col-span-5 space-y-3">
                    <div
                      onClick={() => setPasswordProtected(!passwordProtected)}
                      className="p-3.5 rounded-2xl bg-[#080B12] border border-white/10 hover:border-white/20 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#F8FAFC]">
                          {isFr ? "Verrouillage par mot de passe" : "Password Lock"}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {isFr ? "Empêchez l'accès non autorisé à vos tarifs" : "Restrict access to authorized clients"}
                        </p>
                      </div>
                      <div className={`w-9 h-5 rounded-full transition-colors flex items-center px-0.5 ${passwordProtected ? "bg-neon-lime" : "bg-white/20"}`}>
                        <div className={`w-4 h-4 rounded-full bg-obsidian transition-transform ${passwordProtected ? "translate-x-4" : "translate-x-0"}`} />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#080B12] border border-white/10 space-y-2">
                      <p className="text-xs font-semibold text-[#F8FAFC]">
                        {isFr ? "Durée de validité du fichier" : "File expiration duration"}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {[7, 14, 30].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setRetentionDays(d)}
                            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                              retentionDays === d
                                ? "bg-neon-lime text-obsidian border-neon-lime"
                                : "bg-white/[0.03] text-[#94A3B8] border-white/10"
                            }`}
                          >
                            {d} {isFr ? "jours" : "days"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: ONLINE FORM & EXAM MODE DEMO */}
            {activeTab === "form" && (
              <div className="p-5 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neon-lime">
                      {isFr ? "Formulaires Intelligents & Mode Examen Certifié" : "Smart Forms & Anti-Cheat Exam Mode"}
                    </span>
                    <span className="text-xs text-rose-400 font-mono">
                      🛡️ {isFr ? "Anti-triche & export Excel" : "Anti-cheat & CSV export"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8FAFC]">
                    {isFr
                      ? "Créez des formulaires de commande, sondages ou examens surveillés sans écrire une ligne de code"
                      : "Create registration forms, orders or monitored exams without code"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left: Form preview */}
                  <div className="lg:col-span-7 bg-[#080B12] rounded-2xl p-5 border border-white/10 space-y-3.5">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <p className="text-xs font-semibold text-[#CBD5E1]">
                        {isFr ? "Aperçu répondant (Mobile & Web)" : "Respondent View"}
                      </p>
                      {examModeActive && (
                        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold">
                          <AlertTriangle className="w-3 h-3" />
                          {isFr ? "Mode Examen Activé" : "Exam Mode Active"}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="text-[#94A3B8] block mb-1">
                          {isFr ? "1. Votre nom ou raison sociale :" : "1. Your Full Name:"}
                        </label>
                        <input
                          type="text"
                          readOnly
                          value="Koffi Mensah"
                          className="w-full px-3 py-2 rounded-xl bg-[#0E1322] border border-white/10 text-[#F8FAFC] font-medium"
                        />
                      </div>

                      <div>
                        <label className="text-[#94A3B8] block mb-1">
                          {isFr ? "2. Numéro WhatsApp pour réception du reçu :" : "2. WhatsApp Number for confirmation:"}
                        </label>
                        <input
                          type="text"
                          readOnly
                          value="+229 97 00 12 34"
                          className="w-full px-3 py-2 rounded-xl bg-[#0E1322] border border-white/10 text-[#F8FAFC] font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right: Exam Mode Controls */}
                  <div className="lg:col-span-5 bg-[#0E1322] rounded-2xl p-5 border border-white/10 space-y-4">
                    <div
                      onClick={() => setExamModeActive(!examModeActive)}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#F8FAFC]">
                          {isFr ? "Mode Examen Anti-Triche" : "Anti-Cheat Exam Mode"}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {isFr ? "Surveille les sorties d'écran et bloque le copier-coller" : "Tracks tab switches & blocks copy-paste"}
                        </p>
                      </div>
                      <div className={`w-9 h-5 rounded-full transition-colors flex items-center px-0.5 ${examModeActive ? "bg-neon-lime" : "bg-white/20"}`}>
                        <div className={`w-4 h-4 rounded-full bg-obsidian transition-transform ${examModeActive ? "translate-x-4" : "translate-x-0"}`} />
                      </div>
                    </div>

                    {examModeActive && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 space-y-1">
                        <p className="font-semibold">{isFr ? "Règles actives du mode examen :" : "Active Exam rules:"}</p>
                        <p>• {isFr ? "Max 3 changements d'onglets avant disqualification" : "Max 3 tab switches before disqualification"}</p>
                        <p>• {isFr ? "Chronomètre avec soumission automatique" : "Timer countdown with auto-submit"}</p>
                        <p>• {isFr ? "Rapport d'intégrité joint à chaque réponse" : "Integrity log attached to responses"}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Brand Reassurance / Payment Logos */}
        <div className="mt-14 pt-10 border-t border-white/5 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <span className="font-medium">
            {isFr
              ? "Compatible avec tous vos moyens de paiement locaux & internationaux :"
              : "Accepted Payment Gateways & Protocols:"}
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#CBD5E1]">
              MTN Mobile Money
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#CBD5E1]">
              Moov Money
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#CBD5E1]">
              Wave
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#CBD5E1]">
              Orange Money
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#CBD5E1]">
              Visa / Mastercard
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
