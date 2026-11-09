"use client";

import React from "react";
import { PlusCircle, Share2, BarChart3, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, staggerContainer, cardItemVariant } from "@/lib/motionVariants";

export function HowItWorksSection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const steps = [
    {
      num: "01",
      badge: isFr ? "CRÉER" : "CREATE",
      title: isFr ? "Construisez votre ressource" : "Build your asset",
      desc: isFr
        ? "Créez votre lien court de marque, concevez un QR code dynamique, téléversez vos fichiers ou paramétrez un formulaire en ligne sans code."
        : "Build your link, QR code, file resource or form in seconds with a clean, friction-free interface.",
      icon: PlusCircle,
    },
    {
      num: "02",
      badge: isFr ? "PARTAGER" : "SHARE",
      title: isFr ? "Diffusez sur tous vos canaux" : "Distribute across channels",
      desc: isFr
        ? "Diffusez vos ressources par messages WhatsApp, sur votre site internet, vos réseaux sociaux ou sur des supports imprimés physiques."
        : "Distribute your resources through messages, websites, social media and printed materials.",
      icon: Share2,
    },
    {
      num: "03",
      badge: isFr ? "MESURER & COLLECTER" : "TRACK & COLLECT",
      title: isFr ? "Analysez l'impact et les réponses" : "Access insights & responses",
      desc: isFr
        ? "Consultez les statistiques d'engagement disponibles (clics, scans, appareils) et organisez les réponses collectées avec export Excel."
        : "Access available analytics and collected responses in one clear, actionable dashboard.",
      icon: BarChart3,
    },
  ];

  return (
    <section className="py-10 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl mb-10 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
            <Zap className="w-3.5 h-3.5 text-[#45B8F5]" />
            <span>{isFr ? "FONCTIONNEMENT" : "HOW IT WORKS"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr ? "De la création au partage en trois étapes simples." : "From creation to connection in three simple steps."}
          </h2>
        </motion.div>

        {/* 3 Steps Refined Visual Process */}
        <motion.div
          variants={staggerContainer(0.14, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={cardItemVariant}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="relative rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/50 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#2563EB]/15 text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                      {step.badge}
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-[#1E3A5F] [html.light_&]:text-slate-200 group-hover:text-[#45B8F5] transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-end">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] [html.light_&]:bg-slate-100 flex items-center justify-center text-[#45B8F5] [html.light_&]:text-[#2563EB] group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
