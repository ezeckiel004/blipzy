"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlusCircle, Share2, ClipboardList, BarChart3, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant } from "@/lib/motionVariants";

export function InteractiveWorkflowSection() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: "01",
      badge: isFr ? "CRÉER" : "CREATE",
      title: isFr ? "Configurez votre ressource en 20s" : "Build your asset in seconds",
      summary: isFr
        ? "Collez un lien long, générez un QR code vectoriel, déposez un fichier lourd ou lancez un formulaire sans code."
        : "Paste a URL, customize dynamic QR colors, drop a large file, or configure a mobile form without code.",
      icon: PlusCircle,
      detail: isFr ? "Liens • QR vectoriel • Fichiers 2 Go • Formulaires" : "Links • Vector QR • 2 GB Files • Custom Forms",
      highlightText: isFr ? "Interface sans friction" : "Friction-Free Builder",
    },
    {
      num: "02",
      badge: isFr ? "PARTAGER" : "SHARE",
      title: isFr ? "Diffusez sur le web et sur le terrain" : "Distribute across channels",
      summary: isFr
        ? "Partagez en 1 clic dans vos conversations WhatsApp, en bio Instagram ou imprimez sur vos emballages et menus physiques."
        : "Distribute seamlessly via WhatsApp status, Instagram bio, or print physical QR codes on tables and flyers.",
      icon: Share2,
      detail: isFr ? "Optimisé WhatsApp • Redirection &lt; 200ms" : "WhatsApp-Ready • Sub-200ms Latency",
      highlightText: isFr ? "Omnicanal instantané" : "Instant Multichannel",
    },
    {
      num: "03",
      badge: isFr ? "COLLECTER" : "COLLECT",
      title: isFr ? "Réceptionnez les données et fichiers" : "Collect responses & submissions",
      summary: isFr
        ? "Récupérez les commandes, formulaires d'inscriptions et devoirs d'étudiants avec Mode Examen anti-triche et alertes en direct."
        : "Gather customer orders, attendance RSVPs and student exam assessments with proctored tab-switch alerts.",
      icon: ClipboardList,
      detail: isFr ? "Mode Examen • Protection par mot de passe" : "Exam Integrity • Password PINs",
      highlightText: isFr ? "Collecte fluide" : "Zero Data Loss",
    },
    {
      num: "04",
      badge: isFr ? "MESURER" : "TRACK",
      title: isFr ? "Analysez vos conversions en direct" : "Attribution & analytics dashboard",
      summary: isFr
        ? "Visualisez le volume de clics, scans géolocalisés, téléchargements et exports Excel complets en un seul clic."
        : "Access comprehensive logs of clicks, physical scans, download counts and export clean Excel reports with 1 click.",
      icon: BarChart3,
      detail: isFr ? "Export Excel 1-clic • Métriques en temps réel" : "1-Click Excel Export • Realtime Timeline",
      highlightText: isFr ? "Analytique unifiée" : "Unified Analytics",
    },
  ];

  return (
    <section className="py-14 sm:py-20 relative bg-[#050E1B] [html.light_&]:bg-white overflow-hidden">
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
            <span>{isFr ? "LE WORKFLOW COMPLET" : "THE BLIPZY WORKFLOW"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            CREATE → SHARE → COLLECT → TRACK.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Une séquence claire et sans couture, du premier lien créé jusqu'au reporting final dans votre tableau de bord."
              : "A seamless 4-stage pipeline taking you from asset creation to automated collection and conversion analysis."}
          </p>
        </motion.div>

        {/* 4 Steps Interactive Horizontal Stepper */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            const isCurrent = activeStep === idx;
            return (
              <motion.div
                key={st.num}
                variants={cardItemVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                onClick={() => setActiveStep(idx)}
                className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "bg-[#091830] [html.light_&]:bg-white border-[#2563EB] shadow-[0_0_35px_rgba(37,99,235,0.25)] ring-1 ring-[#2563EB]/50"
                    : "bg-[#091830]/70 [html.light_&]:bg-slate-50 border-white/5 [html.light_&]:border-slate-200 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md transition-colors ${
                        isCurrent
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#2563EB]/15 text-[#45B8F5] [html.light_&]:text-[#2563EB]"
                      }`}
                    >
                      {st.badge}
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-[#1E3A5F] [html.light_&]:text-slate-200">
                      {st.num}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-heading font-bold mb-2 transition-colors ${
                      isCurrent ? "text-white [html.light_&]:text-[#071426]" : "text-[#CBD5E1] [html.light_&]:text-slate-700"
                    }`}
                  >
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                    {st.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#45B8F5] [html.light_&]:text-[#2563EB] font-semibold">
                    {st.highlightText}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isCurrent ? "bg-[#2563EB] text-white" : "bg-white/[0.04] [html.light_&]:bg-slate-200 text-[#94A3B8]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
