"use client";

import React from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  FileText,
  Layers,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Download,
  Lock,
  Clock,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant } from "@/lib/motionVariants";

export function CoreCapabilitiesAsymmetric() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="py-14 sm:py-20 relative bg-[#050E1B] [html.light_&]:bg-white overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E3A5F15_1px,transparent_1px),linear-gradient(to_bottom,#1E3A5F15_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl mb-12 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>{isFr ? "CAPACITÉS FONDAMENTALES" : "FOUR CORE CAPABILITIES"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr ? "Quatre outils majeurs. Une seule plateforme intégrée." : "Four core engines. One coherent ecosystem."}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Chaque outil dispose de sa propre puissance professionnelle pour vous faire gagner du temps et démultiplier vos conversions."
              : "Built with specialized depth so you never need separate subscriptions for link shortening, QR generation, asset delivery and form intake."}
          </p>
        </motion.div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CAPABILITY 1: Short Links (Wide 7 cols) */}
          <motion.div
            variants={cardItemVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="lg:col-span-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/60 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                  <Link2 className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                  ⚡ &lt; 200ms Global CDN
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                {isFr ? "Liens courts de marque & Traçabilité totale" : "Branded Short URLs & Precision Click Attribution"}
              </h3>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed mb-6">
                {isFr
                  ? "Personnalisez vos liens avec votre propre marque. Suivez précisément les canaux WhatsApp, Instagram et campagnes payantes avec géolocalisation et appareils en direct."
                  : "Replace long messy destinations with memorable branded links. Measure exact traffic origin, device breakdown and campaign attribution in real-time."}
              </p>

              {/* Realistic Link UI Preview */}
              <div className="rounded-2xl bg-[#050E1B] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 p-4 space-y-2.5 text-xs font-mono mb-6">
                <div className="flex items-center justify-between text-[#64748B]">
                  <span className="truncate max-w-[200px]">https://mon-site.com/produits/catalogue-2026</span>
                  <span className="text-[#45B8F5]">blipzy.com/catalogue</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5 [html.light_&]:border-slate-100">
                  <span className="text-white [html.light_&]:text-[#071426] font-semibold">3,892 {isFr ? "clics uniques" : "unique clicks"}</span>
                  <span className="text-emerald-400 font-bold">+28.4% {isFr ? "cette semaine" : "this week"}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between">
              <Link
                href="/products/short-links"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
              >
                <span>{isFr ? "En savoir plus sur les Liens Courts" : "Explore Branded Links"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* CAPABILITY 2: Dynamic QR Codes (5 cols) */}
          <motion.div
            variants={cardItemVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="lg:col-span-5 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/60 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                  <QrCode className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-[#45B8F5] border border-blue-500/20 font-semibold">
                  SVG Vectoriel HD
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                {isFr ? "QR Codes Dynamiques Éditables" : "Dynamic Physical QR Codes"}
              </h3>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed mb-6">
                {isFr
                  ? "Imprimez vos supports une seule fois. Modifiez la destination du code en direct depuis votre tableau de bord sans réimprimer vos bâches, affiches ou menus."
                  : "Print physical signage once and update destinations remotely forever. Download crisp SVG vectors for giant banners, restaurant tables, and packaging."}
              </p>

              {/* Realistic QR Preview */}
              <div className="rounded-2xl bg-[#050E1B] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 p-4 flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-md">
                  <QrCode className="w-full h-full text-slate-900" />
                </div>
                <div className="text-xs space-y-1 min-w-0">
                  <span className="font-bold text-white [html.light_&]:text-[#071426] block truncate">
                    {isFr ? "Stand Événementiel Bâche #04" : "Event Banner Roll-Up #04"}
                  </span>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    {isFr ? "Redirection instantanée" : "Instant cloud update"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between">
              <Link
                href="/products/qr-codes"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
              >
                <span>{isFr ? "Découvrir les QR Codes" : "Explore Dynamic QRs"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* CAPABILITY 3: File Sharing (5 cols) */}
          <motion.div
            variants={cardItemVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="lg:col-span-5 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/60 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                  <FileText className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-semibold">
                  Jusqu'à 2 Go
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                {isFr ? "Partage de Fichiers Sécurisé" : "Frictionless & Protected File Sharing"}
              </h3>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed mb-6">
                {isFr
                  ? "Transférez des documents lourds et vidéos sans compression. Protégez par mot de passe et fixez une date d'expiration pour garder le contrôle total."
                  : "Deliver large PDF brochures, press kits and deliverables without compression. Add PIN passcodes and self-destruct timers for complete governance."}
              </p>

              {/* Realistic File UI */}
              <div className="rounded-2xl bg-[#050E1B] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 p-4 space-y-2 text-xs mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#45B8F5]" />
                    <span className="text-white [html.light_&]:text-[#071426] font-semibold">Devis_Client_Confidentiel.pdf</span>
                  </div>
                  <span className="text-[10px] text-[#94A3B8]">4.2 MB</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#64748B] pt-1">
                  <span>{isFr ? "Accès protégé par mot de passe" : "Protected with passcode"}</span>
                  <span className="text-[#45B8F5]">Cloudflare R2</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between">
              <Link
                href="/products/file-sharing"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
              >
                <span>{isFr ? "Voir le Partage de Fichiers" : "Explore File Delivery"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* CAPABILITY 4: Online Forms & Exam Mode (Wide 7 cols) */}
          <motion.div
            variants={cardItemVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="lg:col-span-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/60 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                  <Layers className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Mode Examen Anti-Triche
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                {isFr ? "Formulaires Intelligents & Mode Examen Certifié" : "Smart Mobile Forms & Proctored Exam Mode"}
              </h3>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed mb-6">
                {isFr
                  ? "Créez des formulaires réactifs sans code pour collecter des leads, commandes WhatsApp et retours. Activez le Mode Examen pour verrouiller l'écran et auditer les changements d'onglets."
                  : "Build frictionless forms optimized for mobile shoppers. Toggle Exam Mode for universities and training centers to lock fullscreen and log tab-switch alerts."}
              </p>

              {/* Realistic Form Preview */}
              <div className="rounded-2xl bg-[#050E1B] [html.light_&]:bg-white border border-white/5 [html.light_&]:border-slate-200 p-4 space-y-2 text-xs mb-6">
                <div className="flex items-center justify-between font-mono">
                  <span className="text-white [html.light_&]:text-[#071426] font-bold">{isFr ? "Formulaire de commande WhatsApp" : "WhatsApp Order Sheet"}</span>
                  <span className="text-emerald-400 font-bold">142 {isFr ? "réponses reçues" : "responses"}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span>{isFr ? "Champs personnalisés • Téléchargement pièces jointes" : "Custom Fields • Attachment Uploads"}</span>
                  <span className="text-[#45B8F5]">{isFr ? "Export Excel en 1 clic" : "Instant Excel Export"}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between">
              <Link
                href="/products/forms"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
              >
                <span>{isFr ? "Explorer les Formulaires & Examens" : "Explore Forms & Proctoring"}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
