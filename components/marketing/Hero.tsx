"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden" id="hero">
      {/* Precision Coordinate Grid (Grillage technique style Signal) */}
      <div className="absolute inset-0 pointer-events-none -z-10 select-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="hero-grid-pattern"
              width="54"
              height="54"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 54 0 L 0 0 0 54"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#hero-grid-pattern)"
            className="text-[#26304A]/65 [html.light_&]:text-[#C8D0DE]/80"
          />
        </svg>

        {/* Soft Radial Illumination Centered Around Radar */}
        <div className="absolute top-[40%] right-[10%] lg:right-[15%] -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.22)_0%,rgba(56,98,246,0.08)_40%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.12)_0%,rgba(56,98,246,0.04)_40%,transparent_70%)] blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left z-10"
          >
            {/* Eyebrow Tag: • UN LIEN · QUATRE SIGNAUX */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-xs font-mono font-bold text-white [html.light_&]:text-[#0B0E1A] mb-6 tracking-wider shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#0070F3] shadow-[0_0_8px_#0070F3]" />
              <span>{isFr ? "UN LIEN · QUATRE SIGNAUX" : "ONE LINK · FOUR SIGNALS"}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-[1.08] mb-6">
              {isFr ? (
                <>
                  Chaque clic <br />
                  est un <span className="text-[#0070F3]">signal.</span>
                </>
              ) : (
                <>
                  Every click <br />
                  is a <span className="text-[#0070F3]">signal.</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed max-w-xl mb-8 font-normal font-sans">
              {isFr
                ? "Liens courts, QR dynamiques, fichiers protégés et formulaires : un seul radar pour créer, partager, collecter et voir exactement qui répond, où et quand."
                : "Short links, dynamic QR codes, protected files and forms: a single radar to create, share, collect and see exactly who answers, where and when."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0070F3] hover:bg-[#3862F6] text-white font-semibold text-sm sm:text-base shadow-[0_4px_24px_rgba(0,112,243,0.4)] transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>{isFr ? "Allumer mon radar" : "Power up my radar"}</span>
              </Link>

              <a
                href="#vitrine"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-white [html.light_&]:text-[#0B0E1A] hover:border-[#3862F6] font-semibold text-sm sm:text-base transition-all duration-200 shadow-sm"
              >
                <span>{isFr ? "Voir la démo" : "Watch demo"}</span>
              </a>
            </div>

            {/* Trial Note */}
            <div className="text-xs font-mono text-[#CBD3E1]/70 [html.light_&]:text-[#5A6580]">
              {isFr
                ? "30 jours d'essai · Mobile Money & carte bancaire"
                : "30-day trial · Mobile Money & Credit Card"}
            </div>
          </motion.div>

          {/* Right Column: 556px Radar Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-6 flex justify-center relative select-none"
          >
            <div className="relative w-full max-w-[556px] aspect-square flex items-center justify-center">
              
              {/* Radar Circle Frame with 4 rings and crosshairs */}
              <div className="absolute inset-0 rounded-full border border-[#26304A] [html.light_&]:border-[#C8D0DE] bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.12)_0%,rgba(15,20,36,0.7)_70%,transparent_100%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.06)_0%,rgba(255,255,255,0.85)_70%,transparent_100%)] overflow-hidden shadow-2xl">
                {/* 4 Concentric Rings */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25%] h-[25%] rounded-full border border-dashed border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] rounded-full border border-dashed border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] rounded-full border border-dashed border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full border border-[#26304A] [html.light_&]:border-[#C8D0DE]" />

                {/* Crosshairs */}
                <div className="absolute top-1/2 left-0 right-0 h-px bg-[#26304A]/60 [html.light_&]:bg-[#C8D0DE]" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#26304A]/60 [html.light_&]:bg-[#C8D0DE]" />

                {/* Rotating Conic-Gradient Sweep Wedge (6s infinite) */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none animate-[spin_6s_linear_infinite]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(56, 98, 246, 0.15) 310deg, rgba(0, 112, 243, 0.55) 360deg)",
                  }}
                />

                {/* Central Origin Glowing White Dot with Blue Halo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_#FFFFFF,0_0_24px_#0070F3] z-10" />
              </div>

              {/* Floating DIRECT Live Ticker Card (Top-Left of Radar) */}
              <div className="absolute top-[8%] left-[2%] w-[190px] sm:w-[210px] p-3 rounded-2xl bg-[#0F1424]/95 [html.light_&]:bg-white/95 border border-[#26304A] [html.light_&]:border-[#C8D0DE] shadow-2xl backdrop-blur-md z-20 overflow-hidden font-mono text-xs">
                <div className="flex items-center gap-2 pb-2 mb-2 border-b border-[#26304A]/60 [html.light_&]:border-slate-100 text-[10px] font-bold text-white [html.light_&]:text-[#0B0E1A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0070F3] animate-pulse shadow-[0_0_6px_#0070F3]" />
                  <span>DIRECT · blipzy.link/croissance</span>
                </div>
                <div className="space-y-1 text-[11px] text-[#CBD3E1] [html.light_&]:text-[#2B3350]">
                  <div className="flex justify-between">
                    <span className="text-[#0070F3] font-semibold">144 ms</span>
                    <span>- Lomé</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#0070F3] font-semibold">142 ms</span>
                    <span>- Cotonou</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#0070F3] font-semibold">138 ms</span>
                    <span>- Abidjan</span>
                  </div>
                  <div className="text-[9px] text-[#CBD3E1]/60">...</div>
                </div>
              </div>

              {/* 4 Radar Blip Points matching exact positions from bg.png */}
              {/* Point 1: LIENS · 3 892 clics (Top Right, ~30deg) */}
              <div
                className="absolute top-[24%] left-[78%] flex items-center gap-2 z-20"
                style={{ animation: "pulse 6s infinite", animationDelay: "0.5s" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0070F3] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0070F3] shadow-[0_0_10px_#0070F3]" />
                </span>
                <span className="px-2.5 py-1 rounded bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] font-mono text-[11px] font-semibold text-white [html.light_&]:text-[#0B0E1A] shadow-lg backdrop-blur-md whitespace-nowrap">
                  {isFr ? "LIENS · 3 892 clics" : "LINKS · 3,892 clicks"}
                </span>
              </div>

              {/* Point 2: QR · scan Cotonou (Middle Right, ~0deg) */}
              <div
                className="absolute top-[48%] left-[76%] flex items-center gap-2 z-20"
                style={{ animation: "pulse 6s infinite", animationDelay: "1.2s" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0070F3] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0070F3] shadow-[0_0_10px_#0070F3]" />
                </span>
                <span className="px-2.5 py-1 rounded bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] font-mono text-[11px] font-semibold text-white [html.light_&]:text-[#0B0E1A] shadow-lg backdrop-blur-md whitespace-nowrap">
                  {isFr ? "QR · scan Cotonou" : "QR · scan Cotonou"}
                </span>
              </div>

              {/* Point 3: FICHIER · PIN actif (Bottom Left, ~210deg) */}
              <div
                className="absolute top-[68%] left-[28%] flex items-center gap-2 z-20"
                style={{ animation: "pulse 6s infinite", animationDelay: "3.5s" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0070F3] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0070F3] shadow-[0_0_10px_#0070F3]" />
                </span>
                <span className="px-2.5 py-1 rounded bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] font-mono text-[11px] font-semibold text-white [html.light_&]:text-[#0B0E1A] shadow-lg backdrop-blur-md whitespace-nowrap">
                  {isFr ? "FICHIER · PIN actif" : "FILE · PIN active"}
                </span>
              </div>

              {/* Point 4: FORMS · 142 réponses (Bottom Right, ~315deg) */}
              <div
                className="absolute top-[76%] left-[74%] flex items-center gap-2 z-20"
                style={{ animation: "pulse 6s infinite", animationDelay: "5.2s" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0070F3] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0070F3] shadow-[0_0_10px_#0070F3]" />
                </span>
                <span className="px-2.5 py-1 rounded bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] font-mono text-[11px] font-semibold text-white [html.light_&]:text-[#0B0E1A] shadow-lg backdrop-blur-md whitespace-nowrap">
                  {isFr ? "FORMS · 142 réponses" : "FORMS · 142 responses"}
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
