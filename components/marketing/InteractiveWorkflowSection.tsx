"use client";

import React, { useState } from "react";
import { PlusCircle, Share2, ClipboardList, BarChart3, Zap, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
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
      title: isFr ? "Configurez votre ressource en 20 s" : "Configure your asset in 20s",
      summary: isFr
        ? "Collez un lien long, générez un QR code vectoriel, déposez un fichier lourd ou lancez un formulaire sans code."
        : "Paste a URL, customize dynamic QR vectors, drop a large file, or configure a mobile form without code.",
      icon: PlusCircle,
      detail: isFr ? "Liens · QR vectoriel · Fichiers 2 Go · Formulaires" : "Links · Vector QR · 2 GB Files · Custom Forms",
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
      detail: isFr ? "Optimisé WhatsApp · Redirection < 200 ms" : "WhatsApp-Ready · Sub-200ms Latency",
      highlightText: isFr ? "Omnicanal instantané" : "Instant Multichannel",
    },
    {
      num: "03",
      badge: isFr ? "COLLECTER" : "COLLECT",
      title: isFr ? "Réceptionnez les données et fichiers" : "Collect responses & submissions",
      summary: isFr
        ? "Récupérez commandes, formulaires d'inscriptions et devoirs avec Mode Examen anti-triche et alertes en direct."
        : "Gather customer orders, attendance RSVPs and student exam assessments with proctored tab-switch alerts.",
      icon: ClipboardList,
      detail: isFr ? "Mode Examen · Protection par code PIN" : "Exam Integrity · Password PINs",
      highlightText: isFr ? "Collecte fluide" : "Zero Data Loss",
    },
    {
      num: "04",
      badge: isFr ? "SUIVRE" : "TRACK",
      title: isFr ? "Analysez vos conversions en direct" : "Attribution & analytics dashboard",
      summary: isFr
        ? "Visualisez le volume de clics, scans géolocalisés, téléchargements et exports Excel complets en un seul clic."
        : "Access comprehensive logs of clicks, physical scans, download counts and export clean Excel reports with 1 click.",
      icon: BarChart3,
      detail: isFr ? "Export Excel 1-clic · Analytique unifiée" : "1-Click Excel Export · Realtime Timeline",
      highlightText: isFr ? "Analytique unifiée" : "Unified Analytics",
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
            <Zap className="w-3.5 h-3.5" />
            <span>{isFr ? "// LE PARCOURS BLIPZY" : "// THE BLIPZY WORKFLOW"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight">
            CRÉER → PARTAGER → COLLECTER → SUIVRE.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed max-w-2xl font-sans">
            {isFr
              ? "Une séquence sans couture, de la première émission du signal jusqu'à l'analyse complète de l'engagement."
              : "A seamless 4-stage pipeline taking you from asset creation to automated collection and conversion analysis."}
          </p>
        </motion.div>

        {/* 2-Column: Left 4-Ring Radar visualization, Right 4-Step cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 4-Ring Radar with cascade pulsing nodes */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-[#26304A] [html.light_&]:border-[#C8D0DE] bg-[#0F1424]/80 [html.light_&]:bg-white/80 p-4 shadow-xl flex items-center justify-center">
              {/* Concentric rings */}
              <div className="absolute inset-6 rounded-full border border-dashed border-[#26304A] [html.light_&]:border-[#C8D0DE]/80" />
              <div className="absolute inset-14 rounded-full border border-dashed border-[#26304A] [html.light_&]:border-[#C8D0DE]/80" />
              <div className="absolute inset-24 rounded-full border border-[#26304A] [html.light_&]:border-[#C8D0DE]/80" />
              <div className="absolute inset-36 rounded-full border border-[#0070F3]/30 bg-[#0070F3]/5" />

              {/* Crosshairs */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#26304A]/60 [html.light_&]:bg-[#C8D0DE]" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#26304A]/60 [html.light_&]:bg-[#C8D0DE]" />

              {/* Center emblem */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-[#0070F3] text-white flex flex-col items-center justify-center font-mono text-[10px] font-bold shadow-[0_0_30px_rgba(0,112,243,0.5)]">
                <span>BLIPZY</span>
                <span className="text-[8px] text-blue-200">HUB</span>
              </div>

              {/* 4 Cascading Pulsing Nodes (0s, 0.7s, 1.4s, 2.1s delay) */}
              {/* Node 1: Top (Créer) */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: 0,
                  ease: "easeInOut",
                }}
                onClick={() => setActiveStep(0)}
                className={`absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 cursor-pointer transition-transform hover:scale-110 z-20 ${
                  activeStep === 0 ? "scale-110" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#0070F3] text-white font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_15px_#0070F3]">
                  01
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0B0E1A] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-[10px] font-mono font-bold text-white [html.light_&]:text-[#0B0E1A] shadow-sm">
                  {isFr ? "CRÉER" : "CREATE"}
                </span>
              </motion.div>

              {/* Node 2: Right (Partager) */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: 0.7,
                  ease: "easeInOut",
                }}
                onClick={() => setActiveStep(1)}
                className={`absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer transition-transform hover:scale-110 z-20 ${
                  activeStep === 1 ? "scale-110" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#3862F6] text-white font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_15px_#3862F6]">
                  02
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0B0E1A] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-[10px] font-mono font-bold text-white [html.light_&]:text-[#0B0E1A] shadow-sm">
                  {isFr ? "PARTAGER" : "SHARE"}
                </span>
              </motion.div>

              {/* Node 3: Bottom (Collecter) */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: 1.4,
                  ease: "easeInOut",
                }}
                onClick={() => setActiveStep(2)}
                className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 cursor-pointer transition-transform hover:scale-110 z-20 ${
                  activeStep === 2 ? "scale-110" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.6)]">
                  03
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0B0E1A] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-[10px] font-mono font-bold text-white [html.light_&]:text-[#0B0E1A] shadow-sm">
                  {isFr ? "COLLECTER" : "COLLECT"}
                </span>
              </motion.div>

              {/* Node 4: Left (Suivre) */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: 2.1,
                  ease: "easeInOut",
                }}
                onClick={() => setActiveStep(3)}
                className={`absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer transition-transform hover:scale-110 z-20 ${
                  activeStep === 3 ? "scale-110" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.6)]">
                  04
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0B0E1A] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-[10px] font-mono font-bold text-white [html.light_&]:text-[#0B0E1A] shadow-sm">
                  {isFr ? "SUIVRE" : "TRACK"}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Right: 4 Sequential Step Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((st, idx) => {
              const Icon = st.icon;
              const isCurrent = activeStep === idx;
              return (
                <div
                  key={st.num}
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-[22px] p-6 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? "bg-[#0F1424] [html.light_&]:bg-white border-[#0070F3] shadow-[0_0_30px_rgba(0,112,243,0.2)] ring-1 ring-[#0070F3]"
                      : "bg-[#0F1424]/60 [html.light_&]:bg-white/80 border-[#26304A] [html.light_&]:border-[#C8D0DE] hover:border-[#3862F6]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors ${
                          isCurrent
                            ? "bg-[#0070F3] text-white"
                            : "bg-[#0070F3]/10 text-[#0070F3]"
                        }`}
                      >
                        {st.num} · {st.badge}
                      </span>
                      <Icon className={`w-5 h-5 ${isCurrent ? "text-[#0070F3]" : "text-[#CBD3E1] [html.light_&]:text-[#5A6580]"}`} />
                    </div>

                    <h3
                      className={`text-base sm:text-lg font-heading font-bold mb-2 transition-colors ${
                        isCurrent
                          ? "text-white [html.light_&]:text-[#0B0E1A]"
                          : "text-[#CBD3E1] [html.light_&]:text-[#2B3350]"
                      }`}
                    >
                      {st.title}
                    </h3>

                    <p className="text-xs text-[#CBD3E1]/90 [html.light_&]:text-[#5A6580] leading-relaxed mb-4 font-sans">
                      {st.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#26304A]/60 [html.light_&]:border-slate-100 flex items-center justify-between text-[11px] font-mono text-[#0070F3]">
                    <span>{st.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
