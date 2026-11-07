"use client";

import React from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  FileUp,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Smartphone,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function FeaturesPillars() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section id="features" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-18 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0066FF]/10 [html.light_&]:bg-blue-50 border border-[#0066FF]/30 [html.light_&]:border-blue-200 text-xs font-semibold text-[#38BDF8] [html.light_&]:text-[#0284C7] mb-4">
            <Zap className="w-3.5 h-3.5 text-[#00D2FF]" />
            <span>{isFr ? "Architecture modulaire 4-en-1" : "Modular 4-in-1 Stack"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-tight">
            {isFr ? (
              <>
                Quatre piliers essentiels. <br />
                <span className="text-[#64748B]">Zéro abonnement redondant.</span>
              </>
            ) : (
              <>
                Four vital capabilities. <br />
                <span className="text-[#64748B]">Zero bloated software stack.</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Plutôt que de payer Bitly, Linktree, WeTransfer et Google Forms séparément, Blipzy rassemble vos outils de partage quotidiens dans un espace de travail unifié."
              : "Instead of paying separately for Bitly, Linktree, file transfer services and forms, Blipzy brings your essential online workflow under one fast roof."}
          </p>
        </div>

        {/* Asymmetric Modern Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* BENTO 1: Raccourcisseur d'URL (Large 7 Cols) */}
          <div className="lg:col-span-7 bg-[#070D1B]/80 [html.light_&]:bg-white rounded-3xl p-6 sm:p-8 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#0066FF]/60 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/30 flex items-center justify-center text-[#38BDF8]">
                  <Link2 className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-[#94A3B8] [html.light_&]:text-slate-600">
                  {isFr ? "Redirection < 200ms" : "< 200ms Redirection"}
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#0F172A] mb-3">
                {isFr ? "Liens courts de marque & suivi analytique" : "Branded Short URLs & Tracking"}
              </h3>
              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                {isFr
                  ? "Sur WhatsApp, Instagram et SMS, un lien long et suspect fait chuter vos clics de plus de 30%. Créez des liens courts nets et professionnels (ex: blipzy.com/votre-offre) avec détection de pays, appareil et source."
                  : "On mobile and chat apps, messy long URLs kill trust. Generate clean branded links with precise breakdown by operating system, referral platform and geolocations."}
              </p>

              {/* Visual Demo Card */}
              <div className="rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 p-4 border border-white/10 [html.light_&]:border-slate-200 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[#64748B]">
                  <span className="truncate max-w-[240px]">docs.google.com/forms/d/e/1FAIpQLSc...</span>
                  <span className="text-rose-400 font-semibold">{isFr ? "Lien brut illisible" : "Messy raw link"}</span>
                </div>
                <div className="flex items-center justify-between bg-white/[0.04] [html.light_&]:bg-white p-3 rounded-xl border border-[#0066FF]/40 text-[#38BDF8] [html.light_&]:text-[#0066FF]">
                  <span className="font-bold">blipzy.com/catalogue-promo</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/30 font-semibold">
                    {isFr ? "Prêt à partager" : "Ready to share"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                {isFr ? "Protection par mot de passe & ciblage UTM" : "Password lock & UTM parameters"}
              </span>
              <Link
                href="/features#links"
                className="font-semibold text-white [html.light_&]:text-[#0F172A] group-hover:text-[#38BDF8] [html.light_&_group-hover]:text-[#0066FF] transition-colors inline-flex items-center gap-1"
              >
                <span>{isFr ? "Détails" : "Details"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* BENTO 2: QR Codes Dynamiques (5 Cols) */}
          <div className="lg:col-span-5 bg-[#070D1B]/80 [html.light_&]:bg-white rounded-3xl p-6 sm:p-8 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#00D2FF]/60 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-2xl bg-[#00D2FF]/15 border border-[#00D2FF]/30 flex items-center justify-center text-[#00D2FF]">
                  <QrCode className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-[#00D2FF] [html.light_&]:text-[#0284C7]">
                  {isFr ? "Modifiable à vie" : "Always Editable"}
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#0F172A] mb-3">
                {isFr ? "QR Codes Dynamiques pour le terrain" : "Dynamic Physical QR Codes"}
              </h3>
              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                {isFr
                  ? "Imprimez vos cartes de visite, affiches d'événements ou chevalets de table en toute confiance. Vous pouvez modifier la destination en ligne sans jamais réimprimer."
                  : "Print once on physical tables, menus, badges or store packaging. Update the destination URL remotely at any moment without reprinting."}
              </p>

              <div className="rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 p-4 border border-white/10 [html.light_&]:border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00D2FF]/20 border border-[#00D2FF]/30 flex items-center justify-center font-mono font-bold text-[#00D2FF] text-sm shrink-0">
                  QR
                </div>
                <div className="text-xs space-y-1">
                  <p className="font-semibold text-white [html.light_&]:text-[#0F172A]">{isFr ? "Menu Table #04 Restaurant" : "Table #04 Menu"}</p>
                  <p className="text-[#64748B] font-mono">blipzy.com/menu-terroir</p>
                  <p className="text-emerald-400 [html.light_&]:text-emerald-600 text-[11px] font-medium">✓ {isFr ? "Mis à jour à distance" : "Remotely updated"}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                {isFr ? "Export Vectoriel SVG & HD" : "Vector SVG & High-Res PNG"}
              </span>
              <Link
                href="/features#qr"
                className="font-semibold text-white [html.light_&]:text-[#0F172A] group-hover:text-[#00D2FF] [html.light_&_group-hover]:text-[#0284C7] transition-colors inline-flex items-center gap-1"
              >
                <span>{isFr ? "Détails" : "Details"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* BENTO 3: Partage de Fichiers Pro (5 Cols) */}
          <div className="lg:col-span-5 bg-[#070D1B]/80 [html.light_&]:bg-white rounded-3xl p-6 sm:p-8 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#0066FF]/60 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/30 flex items-center justify-center text-[#38BDF8]">
                  <FileUp className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-[#38BDF8] [html.light_&]:text-[#0284C7]">
                  {isFr ? "Jusqu'à 2 Go" : "Up to 2 GB"}
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#0F172A] mb-3">
                {isFr ? "Fichiers & Catalogues sans compression" : "Lossless Document & File Sharing"}
              </h3>
              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                {isFr
                  ? "Envoyez des brochures PDF, présentations ou vidéos sans les détériorer par la compression WhatsApp. Page de téléchargement épurée et sans publicité."
                  : "Deliver high-resolution PDF lookbooks, video masters or contracts without messaging compression or unwanted ads."}
              </p>

              <div className="rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 p-4 border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0066FF]/20 text-[#38BDF8] font-bold flex items-center justify-center font-mono">
                    PDF
                  </div>
                  <div>
                    <p className="font-semibold text-white [html.light_&]:text-[#0F172A]">Brochure_Entreprise.pdf</p>
                    <p className="text-[#64748B]">18.4 Mo • Cloudflare R2</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.05] [html.light_&]:bg-slate-200 text-[#94A3B8] [html.light_&]:text-slate-700 text-[11px]">
                  {isFr ? "Protégé" : "Protected"}
                </span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                {isFr ? "Auto-nettoyage & mot de passe" : "Auto-cleanup & Password"}
              </span>
              <Link
                href="/features#files"
                className="font-semibold text-white [html.light_&]:text-[#0F172A] group-hover:text-[#38BDF8] [html.light_&_group-hover]:text-[#0066FF] transition-colors inline-flex items-center gap-1"
              >
                <span>{isFr ? "Détails" : "Details"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* BENTO 4: Formulaires & Mode Examen (Large 7 Cols) */}
          <div className="lg:col-span-7 bg-[#070D1B]/80 [html.light_&]:bg-white rounded-3xl p-6 sm:p-8 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#00D2FF]/60 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-2xl bg-[#00D2FF]/15 border border-[#00D2FF]/30 flex items-center justify-center text-[#00D2FF]">
                  <FileSpreadsheet className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  {isFr ? "Mode Examen Certifié" : "Anti-Cheat Certified"}
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#0F172A] mb-3">
                {isFr ? "Formulaires sans code & Surveillance anti-triche" : "Smart Forms & Anti-Cheat Examination"}
              </h3>
              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                {isFr
                  ? "Créez des formulaires de commande, sondages ou tests d'évaluation. Activez le Mode Examen pour surveiller les sorties d'écran des candidats, bloquer le copier-coller et exporter les réponses propres en Excel."
                  : "Build registration questionnaires, WhatsApp order forms or certified online tests with screen monitoring, tab-switch penalties and instant Excel/CSV export."}
              </p>

              <div className="rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 p-4 border border-white/10 [html.light_&]:border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#CBD5E1] [html.light_&]:text-slate-700">
                  <span className="font-semibold">{isFr ? "Test de recrutement & compétences" : "Skill Assessment Form"}</span>
                  <span className="text-rose-400 font-mono text-[11px] font-semibold">
                    {isFr ? "3 alertes avant exclusion" : "3 alerts max"}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between text-[#64748B]">
                  <span>{isFr ? "Copier / Coller" : "Copy / Paste"}</span>
                  <span className="text-rose-400 font-semibold">{isFr ? "Verrouillé" : "Locked"}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                {isFr ? "Export CSV instantané & impressions fiches" : "Instant CSV export & printable response sheets"}
              </span>
              <Link
                href="/features#forms"
                className="font-semibold text-white [html.light_&]:text-[#0F172A] group-hover:text-[#00D2FF] [html.light_&_group-hover]:text-[#0284C7] transition-colors inline-flex items-center gap-1"
              >
                <span>{isFr ? "Détails" : "Details"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
