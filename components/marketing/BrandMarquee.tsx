"use client";

import React from "react";
import { useLanguage } from "@/lib/LanguageContext";

export function BrandMarquee() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const phrasesFr = [
    "PARTAGE SÉCURISÉ",
    "FORMULAIRES",
    "ANALYTIQUE UNIFIÉE",
    "MODE EXAMEN SURVEILLÉ",
    "UNE SEULE PLATEFORME",
    "LIENS COURTS",
    "QR DYNAMIQUES",
  ];

  const phrasesEn = [
    "SECURE SHARING",
    "ONLINE FORMS",
    "UNIFIED ANALYTICS",
    "PROCTORED EXAM MODE",
    "ONE UNIFIED PLATFORM",
    "SHORT LINKS",
    "DYNAMIC QR CODES",
  ];

  const activePhrases = isFr ? phrasesFr : phrasesEn;

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-[#26304A] [html.light_&]:border-[#C8D0DE] bg-[#0F1424] [html.light_&]:bg-white select-none">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
        {/* Render 2 continuous identical batches for a seamless infinite loop */}
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex items-center gap-9 shrink-0 pr-9">
            {activePhrases.map((phrase, idx) => (
              <div key={`${copyIndex}-${idx}`} className="flex items-center gap-9">
                <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#B8C1D1] [html.light_&]:text-[#5A6580] uppercase">
                  {phrase}
                </span>
                <span className="text-[#0070F3] font-mono text-base font-bold">·</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
