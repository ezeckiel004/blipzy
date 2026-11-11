"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  FileText,
  Layers,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Zap,
  Lock,
  Download,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
  Clock,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export function ProductShowcaseInteractive() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [activeTab, setActiveTab] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [inputUrl, setInputUrl] = useState<string>("https://my-store.africa/promotions-summer");
  const [inputSlug, setInputSlug] = useState<string>("summer-sale");
  const [qrColor, setQrColor] = useState<string>("#2563EB");
  const [isExamMode, setIsExamMode] = useState<boolean>(true);
  const [hasPassword, setHasPassword] = useState<boolean>(true);

  const tabs = [
    {
      id: "links",
      num: "01",
      title: isFr ? "Raccourcir un lien" : "Shorten a link",
      headline: isFr ? "Créez des liens propres et traçables en quelques secondes" : "Create clean, trackable short links in seconds",
      desc: isFr
        ? "Remplacez des URL à rallonge par des liens de marque mémorables (blipzy.com/votre-nom) avec redirection ultra-rapide inférieure à 200ms."
        : "Turn cluttered URLs into memorable branded short links (blipzy.com/your-brand) with lightning sub-200ms global redirects.",
      href: "/products/short-links",
      icon: Link2,
    },
    {
      id: "qr",
      num: "02",
      title: isFr ? "Générer un QR Code" : "Generate a QR code",
      headline: isFr ? "QR codes dynamiques et modifiables sans rien réimprimer" : "Dynamic physical QR codes you can edit after printing",
      desc: isFr
        ? "Changez la destination de votre QR code à tout moment sans réimprimer vos affiches, menus ou packagings. Exportez en SVG vectoriel net."
        : "Update your target destination URL remotely at any time without reprinting flyers or table tents. Export in crisp vector SVG.",
      href: "/products/qr-codes",
      icon: QrCode,
    },
    {
      id: "files",
      num: "03",
      title: isFr ? "Partager un fichier" : "Share a file",
      headline: isFr ? "Transfert sans compression jusqu'à 2 Go avec mot de passe" : "Lossless delivery up to 2 GB with password locks",
      desc: isFr
        ? "Hébergez vos devis, catalogues PDF et vidéos sur notre CDN haute vitesse. Définissez un mot de passe et une date d'autodestruction."
        : "Distribute proposals, PDF lookbooks and videos via Cloudflare R2 storage with password protection and auto-expiry dates.",
      href: "/products/file-sharing",
      icon: FileText,
    },
    {
      id: "forms",
      num: "04",
      title: isFr ? "Créer un formulaire" : "Create a form",
      headline: isFr ? "Collectez des données mobiles et surveillez les examens" : "Collect mobile submissions with anti-cheat Exam Mode",
      desc: isFr
        ? "Formulaires ultra-légers pour WhatsApp, sondages d'audience et Mode Examen certifié avec détection de changement d'onglets."
        : "Lightweight mobile-optimized surveys, order forms and certified Exam Mode with browser tab-switch detection.",
      href: "/products/forms",
      icon: Layers,
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://blipzy.com/${inputSlug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentTab = tabs[activeTab];

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-[#071426] [html.light_&]:bg-slate-50">
      {/* Subtle radial ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#2563EB]/15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#45B8F5]" />
            <span>{isFr ? "DÉMONSTRATION INTERACTIVE" : "INTERACTIVE PRODUCT SHOWCASE"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr ? (
              <>
                Découvrez la puissance de Blipzy <br />
                <span className="bg-gradient-to-r from-[#45B8F5] to-[#2563EB] bg-clip-text text-transparent">
                  en action directe.
                </span>
              </>
            ) : (
              <>
                Experience Blipzy's engine <br />
                <span className="bg-gradient-to-r from-[#45B8F5] to-[#2563EB] bg-clip-text text-transparent">
                  through live interaction.
                </span>
              </>
            )}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Naviguez entre les modules essentiels. Chaque outil a été conçu pour éliminer la friction et accélérer vos résultats."
              : "Switch between core tools to see how Blipzy streamlines creation, distribution, collection and conversion."}
          </p>
        </div>

        {/* 4 Feature Tabs Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`relative p-3.5 sm:p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-[#0B1C33] [html.light_&]:bg-white border-[#2563EB] shadow-[0_0_25px_rgba(37,99,235,0.3)] ring-1 ring-[#2563EB]/50"
                    : "bg-[#091830]/70 [html.light_&]:bg-white/70 border-white/5 [html.light_&]:border-slate-200 hover:border-white/20 [html.light_&:hover]:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? "text-[#45B8F5] [html.light_&]:text-[#2563EB]" : "text-[#64748B]"
                    }`}
                  >
                    {tab.num}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-[#2563EB] text-white"
                        : "bg-white/[0.04] [html.light_&]:bg-slate-100 text-[#94A3B8]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h4
                  className={`text-xs sm:text-sm font-heading font-bold truncate ${
                    isActive ? "text-white [html.light_&]:text-[#071426]" : "text-[#CBD5E1] [html.light_&]:text-slate-700"
                  }`}
                >
                  {tab.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Stage */}
        <div className="rounded-3xl bg-[#091830]/95 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-slate-200 [html.light_&]:shadow-xl overflow-hidden p-6 sm:p-10 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Stage Column: Narrative & Action */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] flex items-center gap-1.5">
                <currentTab.icon className="w-4 h-4" />
                {currentTab.title}
              </span>

              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white [html.light_&]:text-[#071426] leading-tight">
                {currentTab.headline}
              </h3>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
                {currentTab.desc}
              </p>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  href={currentTab.href}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-md shadow-blue-500/25 transition-all"
                >
                  <span>{isFr ? "Explorer ce produit" : "Explore Feature"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="https://blipzy-ecru.vercel.app/register"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                >
                  <span>{isFr ? "Essayer en direct →" : "Try live →"}</span>
                </Link>
              </div>
            </div>

            {/* Right Stage Column: Dynamic Live Simulated Product UI */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#050E1B] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-300 p-5 sm:p-6 shadow-2xl relative">
                {/* Browser-like window header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/5 [html.light_&]:border-slate-200 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="ml-2 font-mono text-[11px] text-[#64748B]">blipzy-workspace / live-preview</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#2563EB]/20 text-[#45B8F5] font-semibold">
                    ⚡ {isFr ? "Moteur actif" : "Live Engine"}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {/* TAB 01: SHORT LINKS */}
                  {activeTab === 0 && (
                    <motion.div
                      key="links-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[11px] font-mono text-[#94A3B8] [html.light_&]:text-slate-600 block mb-1">
                          {isFr ? "URL de destination originale :" : "Original destination URL:"}
                        </label>
                        <input
                          type="text"
                          value={inputUrl}
                          onChange={(e) => setInputUrl(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#091830] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-300 text-xs text-white [html.light_&]:text-[#071426] focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-[#94A3B8] [html.light_&]:text-slate-600 block mb-1">
                          {isFr ? "Lien court personnalisé Blipzy :" : "Custom Blipzy short slug:"}
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 flex items-center px-3 py-2 rounded-xl bg-[#0B1C33] [html.light_&]:bg-white border border-[#2563EB]/40 [html.light_&]:border-blue-300 text-xs">
                            <span className="text-[#64748B]">blipzy.com/</span>
                            <input
                              type="text"
                              value={inputSlug}
                              onChange={(e) => setInputSlug(e.target.value)}
                              className="bg-transparent text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold focus:outline-none flex-1 ml-0.5"
                            />
                          </div>
                          <button
                            onClick={handleCopyLink}
                            className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#1D4ED8] transition-colors"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier" : "Copy")}</span>
                          </button>
                        </div>
                      </div>

                      {/* Live Link Stats Preview */}
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 text-center">
                          <span className="text-[10px] text-[#94A3B8] block">{isFr ? "Clics enregistrés" : "Total Clicks"}</span>
                          <span className="text-base font-heading font-extrabold text-white [html.light_&]:text-[#071426]">1,482</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 text-center">
                          <span className="text-[10px] text-[#94A3B8] block">{isFr ? "Temps de redirection" : "Redirect Latency"}</span>
                          <span className="text-base font-heading font-extrabold text-emerald-400">142ms</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 text-center">
                          <span className="text-[10px] text-[#94A3B8] block">{isFr ? "Taux WhatsApp" : "Mobile Share"}</span>
                          <span className="text-base font-heading font-extrabold text-[#45B8F5]">89.4%</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 02: DYNAMIC QR CODE */}
                  {activeTab === 1 && (
                    <motion.div
                      key="qr-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        {/* Live QR visual preview */}
                        <div className="relative p-3.5 rounded-2xl bg-white shadow-xl flex items-center justify-center shrink-0">
                          <QrCode className="w-28 h-28" style={{ color: qrColor }} />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center font-heading font-extrabold text-[10px] text-[#2563EB] shadow-md">
                              B
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 space-y-3 w-full">
                          <div>
                            <span className="text-[11px] font-mono text-[#94A3B8] [html.light_&]:text-slate-600 block mb-1">
                              {isFr ? "Couleur dynamique du code :" : "Accent brand color:"}
                            </span>
                            <div className="flex items-center gap-2">
                              {[
                                { name: "Electric Blue", color: "#2563EB" },
                                { name: "Signal Cyan", color: "#0ea5e9" },
                                { name: "Obsidian", color: "#0F172A" },
                                { name: "Emerald", color: "#10B981" },
                              ].map((c) => (
                                <button
                                  key={c.color}
                                  onClick={() => setQrColor(c.color)}
                                  className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                                    qrColor === c.color ? "scale-115 border-white shadow-md" : "border-transparent"
                                  }`}
                                  style={{ backgroundColor: c.color }}
                                  aria-label={c.name}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="p-2.5 rounded-xl bg-[#091830] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 text-xs">
                            <span className="text-[10px] text-[#94A3B8] block">{isFr ? "Destination modifiable :" : "Active Target:"}</span>
                            <span className="text-white [html.light_&]:text-[#071426] font-mono text-[11px] truncate block">
                              https://blipzy.com/{inputSlug}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <button className="flex-1 py-1.5 px-3 rounded-lg bg-[#2563EB] text-white text-xs font-semibold flex items-center justify-center gap-1">
                              <Download className="w-3 h-3" />
                              <span>{isFr ? "SVG Vectoriel" : "Vector SVG"}</span>
                            </button>
                            <button className="flex-1 py-1.5 px-3 rounded-lg bg-white/10 [html.light_&]:bg-slate-200 text-white [html.light_&]:text-[#071426] text-xs font-semibold flex items-center justify-center gap-1">
                              <span>PNG HD</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 03: FILE SHARING */}
                  {activeTab === 2 && (
                    <motion.div
                      key="files-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* File Card Preview */}
                      <div className="p-3.5 rounded-xl bg-[#091830] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#2563EB]/20 text-[#45B8F5] flex items-center justify-center font-bold text-xs">
                            PDF
                          </div>
                          <div>
                            <span className="font-semibold text-white [html.light_&]:text-[#071426] text-xs block">
                              Catalog_Collections_2026.pdf
                            </span>
                            <span className="text-[10px] text-[#94A3B8]">18.4 MB • CDN Cloudflare R2</span>
                          </div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                          {isFr ? "Prêt à partager" : "Ready"}
                        </span>
                      </div>

                      {/* Security Parameters */}
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-[#94A3B8] flex items-center gap-1">
                              <Lock className="w-3 h-3 text-[#45B8F5]" />
                              {isFr ? "Code PIN requis" : "PIN Password"}
                            </span>
                            <input
                              type="checkbox"
                              checked={hasPassword}
                              onChange={(e) => setHasPassword(e.target.checked)}
                              className="accent-[#2563EB]"
                            />
                          </div>
                          <span className="font-mono text-white [html.light_&]:text-[#071426] text-xs block font-bold">
                            {hasPassword ? "••••••••" : (isFr ? "Désactivé" : "Disabled")}
                          </span>
                        </div>

                        <div className="p-3 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 space-y-1">
                          <span className="text-[11px] text-[#94A3B8] flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#45B8F5]" />
                            {isFr ? "Autodestruction" : "Auto-Expiry"}
                          </span>
                          <span className="font-semibold text-white [html.light_&]:text-[#071426] text-xs block">
                            {isFr ? "7 jours après l'envoi" : "7 days after upload"}
                          </span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-[#0B1C33]/60 [html.light_&]:bg-blue-50/50 border border-white/5 text-[11px] text-[#94A3B8] flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{isFr ? "Lien de téléchargement direct sans pub ni popup." : "Direct clean download without intrusive ads."}</span>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 04: ONLINE FORMS & EXAM MODE */}
                  {activeTab === 3 && (
                    <motion.div
                      key="forms-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* Form Header */}
                      <div className="p-3 rounded-xl bg-[#091830] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-white [html.light_&]:text-[#071426] block">
                            {isFr ? "Évaluation QCM — Marketing Digital" : "Quiz Assessment — Digital Marketing"}
                          </span>
                          <span className="text-[10px] text-[#94A3B8]">15 questions • 45 minutes</span>
                        </div>
                        <button
                          onClick={() => setIsExamMode(!isExamMode)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                            isExamMode
                              ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                              : "bg-white/10 text-[#94A3B8]"
                          }`}
                        >
                          <ShieldCheck className="w-3 h-3" />
                          <span>{isExamMode ? (isFr ? "Mode Examen ON" : "Exam Mode ON") : (isFr ? "Standard" : "Standard")}</span>
                        </button>
                      </div>

                      {/* Proctoring features list */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 text-[11px] text-[#CBD5E1] [html.light_&]:text-slate-700 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{isFr ? "Plein écran imposé" : "Fullscreen enforced"}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 text-[11px] text-[#CBD5E1] [html.light_&]:text-slate-700 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{isFr ? "Détection d'abandon d'onglet" : "Tab blur alerts tracked"}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 text-[11px] text-[#CBD5E1] [html.light_&]:text-slate-700 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{isFr ? "Copier-coller verrouillé" : "Copy-paste disabled"}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/5 text-[11px] text-[#CBD5E1] [html.light_&]:text-slate-700 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{isFr ? "Export Excel instantané" : "Instant Excel export"}</span>
                        </div>
                      </div>

                      <div className="pt-1 flex items-center justify-between text-xs text-[#94A3B8]">
                        <span>{isFr ? "248 soumissions enregistrées" : "248 submissions recorded"}</span>
                        <span className="text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold">100% WhatsApp Ready</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
