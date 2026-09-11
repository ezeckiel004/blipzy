"use client";

import React, { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PlusCircle, Share2, Inbox, LineChart } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Create",
    headline: "Créez en 20 secondes",
    desc: "Collez une URL longue, uploadez un fichier ou composez un formulaire avec nos blocs intuitifs.",
    icon: PlusCircle,
  },
  {
    step: "02",
    title: "Share",
    headline: "Partagez n'importe où",
    desc: "Diffusez votre lien court sur WhatsApp, imprimez le QR code haute définition sur vos supports.",
    icon: Share2,
  },
  {
    step: "03",
    title: "Collect",
    headline: "Collectez les réponses",
    desc: "Recevez les soumissions de formulaires, distribuez vos fichiers et enregistrez chaque interaction.",
    icon: Inbox,
  },
  {
    step: "04",
    title: "Track",
    headline: "Suivez en temps réel",
    desc: "Mesurez vos clics, scans QR et téléchargements depuis un tableau de bord lisible et sans jargon.",
    icon: LineChart,
  },
];

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-24 bg-[#080B12] border-t border-[#1B2535]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal direction="up" duration={0.7}>
          <div className="max-w-3xl mb-14 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-[#94A3B8] text-[11px] font-semibold uppercase tracking-widest mb-4">
              Workflow Blipzy
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-[#F5F7FA] leading-tight">
              Create. Share. Collect. Track.
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Un cheminement en 4 étapes simples pour transformer n&apos;importe quel contenu en ressource traçable.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const isHovered = activeStep === index;
            return (
              <MotionReveal key={item.title} delay={index * 0.12} direction="up">
                <div
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`relative bg-[#111827] rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer h-full ${
                    isHovered
                      ? "border-neon-lime/50 -translate-y-2 shadow-[0_15px_30px_rgba(0,0,0,0.5)] bg-[#172033]/60"
                      : "border-[#263247] hover:border-[#344158]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className={`text-xs font-mono font-semibold transition-colors ${isHovered ? "text-neon-lime" : "text-[#64748B]"}`}>
                        {item.step}
                      </span>
                      <div className={`w-10 h-10 rounded-xl bg-[#0D1320] border transition-all duration-300 flex items-center justify-center text-neon-lime ${
                        isHovered ? "scale-110 border-neon-lime/40 shadow-sm" : "border-[#263247]"
                      }`}>
                        <Icon className="w-4 h-4 stroke-[2.2]" />
                      </div>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {item.title}
                    </span>
                    <h3 className="text-lg font-heading font-bold text-[#F5F7FA] mt-1 mb-2">
                      {item.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className={`mt-6 pt-4 border-t transition-colors text-xs font-mono flex items-center justify-between ${
                    isHovered ? "border-neon-lime/20 text-neon-lime" : "border-[#1B2535] text-[#64748B]"
                  }`}>
                    <span>Étape {index + 1} sur 4</span>
                    {isHovered && <span className="text-[10px]">● Actif</span>}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
