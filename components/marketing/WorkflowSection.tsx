"use client";

import React, { useState } from "react";
import { PlusCircle, Sliders, Share2, BarChart3, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function WorkflowSection() {
  const { language } = useLanguage();
  const [activeStep, setActiveStep] = useState<number>(0);
  const isFr = language === "fr";

  const steps = [
    {
      step: "01",
      icon: PlusCircle,
      title: isFr ? "Créer en 20 secondes" : "Create in 20 seconds",
      headline: isFr ? "Sélectionnez votre ressource" : "Choose your asset",
      desc: isFr
        ? "Collez une longue URL, téléversez un PDF ou créez un formulaire avec questions personnalisées. Interface épurée et sans friction."
        : "Paste a long destination URL, upload a catalog PDF or build a form questionnaire. Minimalist, friction-free interface.",
      detail: isFr ? "Raccourcisseur • QR • Fichiers • Formulaires" : "Links • QR • Files • Forms",
    },
    {
      step: "02",
      icon: Sliders,
      title: isFr ? "Personnaliser" : "Customize & Secure",
      headline: isFr ? "Adaptez à votre image de marque" : "Match your brand style",
      desc: isFr
        ? "Définissez votre propre slug court (blipzy.com/votre-nom), appliquez vos couleurs au QR code, ajoutez un mot de passe ou activez le mode examen."
        : "Choose a custom slug (blipzy.com/your-brand), apply brand colors to the QR code, set password locks or enable exam protection.",
      detail: isFr ? "Couleurs SVG • Mot de passe • Mode Examen" : "SVG Colors • Password • Exam Mode",
    },
    {
      step: "03",
      icon: Share2,
      title: isFr ? "Diffuser partout" : "Distribute Anywhere",
      headline: isFr ? "Du digital au physique" : "Digital to physical world",
      desc: isFr
        ? "Partagez directement par message WhatsApp, intégrez dans votre bio Instagram, ou imprimez le QR code sur vos menus de table et affiches."
        : "Broadcast on WhatsApp chats, Instagram bio links, or print physical QR codes on event flyers, tables and packaging.",
      detail: isFr ? "Optimisé mobile • Redirection < 200 ms" : "Mobile-first • < 200ms latency",
    },
    {
      step: "04",
      icon: BarChart3,
      title: isFr ? "Mesurer & Convertir" : "Track & Grow",
      headline: isFr ? "Suivez chaque interaction" : "Actionable real-time data",
      desc: isFr
        ? "Visualisez le nombre exact de clics, scans physiques, téléchargements et réponses reçues. Exportez les données propres en format Excel en 1 clic."
        : "Track total clicks, physical scans, download counts and incoming form submissions with instant CSV / Excel export.",
      detail: isFr ? "Statistiques en direct • Export CSV / Excel" : "Realtime logs • Instant CSV export",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#080B12] border-t border-white/5 text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#94A3B8] text-xs font-mono uppercase tracking-wider mb-4">
            {isFr ? "Processus fluide" : "Execution Workflow"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
            {isFr ? (
              <>
                De l'idée au partage en ligne, <br />
                <span className="text-[#64748B]">en quatre étapes transparentes.</span>
              </>
            ) : (
              <>
                From creation to distribution, <br />
                <span className="text-[#64748B]">in four friction-free steps.</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const isHovered = activeStep === index;
            return (
              <div
                key={item.step}
                onMouseEnter={() => setActiveStep(index)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isHovered
                    ? "bg-[#0E1322] border-neon-lime/40 -translate-y-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
                    : "bg-[#0B0E17] border-white/10 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-sm font-bold text-neon-lime">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#F8FAFC]">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] block mb-1">
                    {item.title}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-[#F8FAFC] mb-2.5">
                    {item.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-[#64748B]">
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
