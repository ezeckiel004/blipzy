"use client";

import React from "react";
import { Zap, Link2, QrCode, FileText, Layers, BarChart3, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function BrandMarquee() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const phrases = [
    { text: isFr ? "LIENS COURTS DE MARQUE" : "BRANDED SHORT LINKS", icon: Link2 },
    { text: isFr ? "QR CODES DYNAMIQUES" : "DYNAMIC QR CODES", icon: QrCode },
    { text: isFr ? "PARTAGE DE FICHIERS SÉCURISÉ" : "SECURE FILE SHARING", icon: FileText },
    { text: isFr ? "FORMULAIRES EN LIGNE" : "ONLINE FORMS", icon: Layers },
    { text: isFr ? "STATISTIQUES EN TEMPS RÉEL" : "SMART ANALYTICS", icon: BarChart3 },
    { text: isFr ? "MODE EXAMEN ANTI-TRICHE" : "PROCTORED EXAM MODE", icon: ShieldCheck },
    { text: isFr ? "UN SEUL ESPACE UNIFIÉ" : "ONE UNIFIED WORKSPACE", icon: Zap },
  ];

  return (
    <div className="relative w-full overflow-hidden py-4 sm:py-5 border-y border-white/10 [html.light_&]:border-slate-200 bg-[#050E1B]/90 [html.light_&]:bg-slate-50/90 backdrop-blur-md select-none">
      {/* Side Vignette Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#071426] [html.light_&]:from-[#F8FAFC] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#071426] [html.light_&]:from-[#F8FAFC] to-transparent z-10" />

      <div className="flex w-max animate-marquee">
        {/* Render 2 continuous identical batches for a seamless infinite loop */}
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex items-center gap-8 sm:gap-12 shrink-0 pr-8 sm:pr-12">
            {phrases.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={`${copyIndex}-${idx}`} className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#2563EB]/15 [html.light_&]:bg-blue-100/70 border border-[#2563EB]/30 text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-heading font-extrabold text-xs sm:text-sm tracking-widest text-[#CBD5E1] [html.light_&]:text-slate-700 uppercase">
                    {item.text}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#45B8F5]/50 [html.light_&]:bg-blue-400 ml-4 inline-block shadow-[0_0_8px_rgba(69,184,245,0.8)]" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
