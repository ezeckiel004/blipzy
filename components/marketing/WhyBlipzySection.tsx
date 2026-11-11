"use client";

import React from "react";
import Link from "next/link";
import {
  Layers,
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
      title: isFr ? "1 seul abonnement au lieu de 4" : "1 Unified Plan Instead of 4",
      desc: isFr
        ? "Remplacez Bitly (35$/m), QR Tiger (15$/m), WeTransfer (12$/m) et Typeform (29$/m) par une plateforme unique commençant à seulement 2 500 F CFA/mois."
        : "Eliminate separate SaaS invoices for URL shorteners, dynamic QR generators, file transfer services and forms with one consolidated, high-performing hub.",
      icon: DollarSign,
      badge: isFr ? "Économies jusqu'à 80%" : "Save up to 80%",
    },
    {
      title: isFr ? "Zéro réimpression en cas de changement" : "Zero Reprinting Costs",
      desc: isFr
        ? "Une promotion se termine ? Une carte de restaurant évolue ? Changez l'URL derrière vos QR codes physiques en 2 clics sans jamais jeter vos affiches ou menus."
        : "When campaigns change or menus update, re-point the destination URL remotely in seconds without discarding physical stands or packaging.",
      icon: Repeat,
      badge: isFr ? "QR Dynamique à vie" : "Dynamic QR Lifecycle",
    },
    {
      title: isFr ? "Optimisé pour WhatsApp & Réseaux Mobiles" : "Engineered for WhatsApp & Mobile",
      desc: isFr
        ? "Vos liens s'ouvrent en moins de 200ms même sur réseaux 3G/4G légers. Formulaires et fichiers PDF s'affichent sans bug sur smartphone."
        : "Ultra-lightweight links and lossless mobile PDF viewing engineered for African and international mobile networks without friction.",
      icon: Smartphone,
      badge: isFr ? "Ultra-rapide 4G" : "Low Bandwidth First",
    },
    {
      title: isFr ? "Partage sécurisé avec mot de passe & expiration" : "Protected Asset Distribution",
      desc: isFr
        ? "Garantissez la confidentialité de vos devis et contrats avec un code PIN et une date de fin programmée. Fini les fichiers publics qui traînent sur le web."
        : "Lock sensitive proposals and proprietary decks with PIN codes and self-destruct countdowns. Total access governance.",
      icon: ShieldCheck,
      badge: isFr ? "Chiffrement AES" : "PIN & Auto-Expiry",
    },
    {
      title: isFr ? "Données d'engagement centralisées" : "Unified Interaction Analytics",
      desc: isFr
        ? "Ne comparez plus des métriques éparpillées : visualisez clics, scans QR, téléchargements de fichiers et réponses aux formulaires sur un seul graphique."
        : "One unified timeline tracking link clicks, physical scans, file downloads, and form submissions with single-click Excel / CSV export.",
      icon: BarChart3,
      badge: isFr ? "Export Excel 1-clic" : "Consolidated Timeline",
    },
    {
      title: isFr ? "Mode Examen anti-triche certifié" : "Proctored Exam Mode",
      desc: isFr
        ? "Pour les universités et centres de formation : imposez le plein écran, détectez chaque changement d'onglet et verrouillez les formulaires à la seconde près."
        : "For universities, academies and corporate certifications: enforce locked browser fullscreen, track tab-switch blur events and set strict timers.",
      icon: Zap,
      badge: isFr ? "Audit d'intégrité" : "Anti-Cheat Focus",
    },
  ];

  return (
    <section className="py-14 sm:py-20 relative bg-[#071426] [html.light_&]:bg-slate-50 overflow-hidden">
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
            <Sparkles className="w-3.5 h-3.5 text-[#45B8F5]" />
            <span>{isFr ? "POURQUOI CHOISIR BLIPZY" : "WHY TEAMS CHOOSE BLIPZY"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr
              ? "Moins d'outils dispersés. Plus d'efficacité au quotidien."
              : "Less software bloat. More momentum every single day."}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Découvrez pourquoi commerçants, agences, indépendants et formateurs centralisent leur présence numérique sur BLIPZY."
              : "See how merchants, agencies, creators and educators save hours and reduce redundant monthly SaaS bills with Blipzy."}
          </p>
        </motion.div>

        {/* 6 Benefits Grid (3x2) */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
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
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="rounded-3xl bg-[#091830]/85 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/60 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 [html.light_&]:bg-slate-100 text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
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
