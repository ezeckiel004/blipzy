"use client";

import React from "react";
import {
  Sparkles,
  Zap,
  Repeat,
  ShieldCheck,
  Smartphone,
  BarChart3,
  DollarSign,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

export function WhyBlipzySection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = [
    {
      num: "01",
      badge: isFr ? "-80 % DE COÛT" : "80% COST SAVINGS",
      title: isFr ? "1 seul abonnement au lieu de 4" : "1 Unified Plan Instead of 4",
      desc: isFr
        ? "Bitly (35$/m) + QR Tiger (15$/m) + WeTransfer (12$/m) + Typeform (29$/m) = 91$/m. Blipzy démarre à seulement 2 500 F CFA/mois (~4$)."
        : "Eliminate separate bills for Bitly ($35/m), QR Tiger ($15/m), WeTransfer ($12/m) and Typeform ($29/m) with a single hub starting at 2,500 F CFA/mo.",
      icon: DollarSign,
    },
    {
      num: "02",
      badge: isFr ? "QR DYNAMIQUE" : "DYNAMIC QR",
      title: isFr ? "Zéro réimpression en cas de changement" : "Zero Reprinting Costs",
      desc: isFr
        ? "Une promo se termine ? Le menu change ? Modifiez la destination du QR code en 2 clics sans jamais jeter vos affiches ou emballages."
        : "When campaigns update or menus change, re-point your QR destination instantly without reprinting signs or packaging.",
      icon: Repeat,
    },
    {
      num: "03",
      badge: isFr ? "FAIBLE LATENCE" : "LOW LATENCY",
      title: isFr ? "Optimisé pour WhatsApp & réseaux mobiles" : "Engineered for WhatsApp & Mobile",
      desc: isFr
        ? "Vos liens s'ouvrent en moins de 200 ms même sur réseaux 3G légers. Formulaires et fichiers PDF s'affichent sans bug sur smartphone."
        : "Ultra-fast opening under 200ms even on lightweight 3G connections. Forms and PDFs render flawlessly on all phones.",
      icon: Smartphone,
    },
    {
      num: "04",
      badge: isFr ? "CONFIDENTIALITÉ" : "CONFIDENTIALITY",
      title: isFr ? "Partage sécurisé avec PIN & expiration" : "PIN Protection & Auto-Expiry",
      desc: isFr
        ? "Garantissez la confidentialité de vos devis et contrats avec un code PIN et une date de fin programmée. Fini les documents publics perdus."
        : "Lock sensitive proposals and confidential files with PIN codes and self-destruct timers. Absolute data privacy.",
      icon: ShieldCheck,
    },
    {
      num: "05",
      badge: isFr ? "ANALYTIQUE UNIFIÉE" : "UNIFIED ANALYTICS",
      title: isFr ? "Toutes vos métriques sur un seul écran" : "Consolidated Real-Time Metrics",
      desc: isFr
        ? "Ne comparez plus des métriques éparpillées : visualisez clics, scans QR, téléchargements et réponses aux formulaires sur un seul graphique."
        : "View link clicks, QR scans, file downloads, and form submissions on a single unified timeline with 1-click export.",
      icon: BarChart3,
    },
    {
      num: "06",
      badge: isFr ? "ANTI-TRICHE" : "ANTI-CHEAT INTEGRITY",
      title: isFr ? "Mode Examen surveillé & anti-triche" : "Proctored Exam & Anti-Cheat Mode",
      desc: isFr
        ? "Pour formateurs et universités : imposez le plein écran, détectez chaque sortie d'onglet et verrouillez les épreuves à la seconde près."
        : "For educators and academies: enforce fullscreen browser lock, detect tab blur switches, and set precision countdowns.",
      icon: Zap,
    },
  ];

  return (
    <section className="py-16 sm:py-24 relative bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] overflow-hidden transition-colors border-t border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl mb-12 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0070F3]/10 [html.light_&]:bg-blue-100 border border-[#0070F3]/30 [html.light_&]:border-blue-300 text-xs font-mono font-semibold text-[#0070F3] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0070F3]" />
            <span>{isFr ? "// POURQUOI LES ÉQUIPES CHOISISSENT BLIPZY" : "// WHY TEAMS CHOOSE BLIPZY"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight">
            {isFr ? (
              <>
                Moins de bruit. Plus de{" "}
                <span className="text-[#0070F3]">signal, chaque jour.</span>
              </>
            ) : (
              <>
                Less noise. More{" "}
                <span className="text-[#0070F3]">signal, every day.</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed max-w-2xl font-sans">
            {isFr
              ? "Remplacez 4 abonnements SaaS dispersés par une seule onde unifiée et reprenez le contrôle complet de vos flux digitaux."
              : "Replace 4 fragmented SaaS subscriptions with one unified wave and regain full command of your digital touchpoints."}
          </p>
        </motion.div>

        {/* 4 Subscriptions -> 1 Plan Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-4 sm:p-5 rounded-2xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4 text-xs font-mono"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 text-[#CBD3E1] [html.light_&]:text-[#2B3350]">
            <span className="px-3 py-1.5 rounded-lg bg-[#0B0E1A] [html.light_&]:bg-slate-100 border border-[#26304A]/60 [html.light_&]:border-slate-300">
              {isFr ? "Liens (Bitly)" : "Links (Bitly)"}
            </span>
            <span className="text-[#0070F3] font-bold">+</span>
            <span className="px-3 py-1.5 rounded-lg bg-[#0B0E1A] [html.light_&]:bg-slate-100 border border-[#26304A]/60 [html.light_&]:border-slate-300">
              {isFr ? "QR Codes (QR Tiger)" : "QR (QR Tiger)"}
            </span>
            <span className="text-[#0070F3] font-bold">+</span>
            <span className="px-3 py-1.5 rounded-lg bg-[#0B0E1A] [html.light_&]:bg-slate-100 border border-[#26304A]/60 [html.light_&]:border-slate-300">
              {isFr ? "Fichiers (WeTransfer)" : "Files (WeTransfer)"}
            </span>
            <span className="text-[#0070F3] font-bold">+</span>
            <span className="px-3 py-1.5 rounded-lg bg-[#0B0E1A] [html.light_&]:bg-slate-100 border border-[#26304A]/60 [html.light_&]:border-slate-300">
              {isFr ? "Formulaires (Typeform)" : "Forms (Typeform)"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-white [html.light_&]:text-[#0B0E1A] font-bold px-4 py-2 rounded-xl bg-gradient-to-r from-[#0070F3]/20 to-[#3862F6]/20 border border-[#0070F3]/40">
            <span className="text-[#0070F3]">➔</span>
            <span>BLIPZY · 1 PLAN UNIFIÉ</span>
            <span className="text-[10px] text-emerald-400 font-normal">
              {isFr ? "(-60 % à -80 %)" : "(-60% to -80%)"}
            </span>
          </div>
        </motion.div>

        {/* 6 Benefits Grid (3x2) */}
        <motion.div
          variants={staggerContainer(0.08, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardItemVariant}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="rounded-[22px] bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] p-7 sm:p-8 flex flex-col justify-between hover:border-[#3862F6] transition-all group shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#0070F3]/10 border border-[#0070F3]/30 flex items-center justify-center text-[#0070F3] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#0070F3]/10 text-[#0070F3] font-bold tracking-wider">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#0B0E1A] mb-3 group-hover:text-[#0070F3] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#26304A]/60 [html.light_&]:border-slate-100 flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isFr ? "Inclus dans tous les plans éligibles" : "Included in eligible plans"}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
