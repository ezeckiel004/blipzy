"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";

export function CoreCapabilitiesAsymmetric() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="py-20 relative overflow-hidden" id="moteurs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#B8C1D1] [html.light_&]:text-[#5A6580] uppercase tracking-wider mb-3">
            <span className="text-[#0070F3]">{"//"}</span>
            <span>{isFr ? "4 MOTEURS · 1 ECOSYSTÈME" : "4 ENGINES · 1 ECOSYSTEM"}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight mb-4">
            {isFr ? (
              <>
                Quatre moteurs. <span className="text-[#0070F3]">Une seule onde.</span>
              </>
            ) : (
              <>
                Four engines. <span className="text-[#0070F3]">One single wave.</span>
              </>
            )}
          </h2>

          <p className="text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
            {isFr
              ? "Une profondeur spécialisée pour ne plus payer quatre abonnements : raccourcissement de liens, QR, diffusion de fichiers et collecte de formulaires."
              : "Specialized depth so you never pay for four subscriptions again: link shortening, QR codes, file distribution, and form collection."}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Liens courts */}
          <div className="rounded-3xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#3862F6] transition-all duration-300 shadow-xl group">
            <div>
              <span className="font-mono text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-3 block">
                01 · &lt; 200 MS
              </span>
              <h3 className="font-heading font-extrabold text-xl text-white [html.light_&]:text-[#0B0E1A] mb-2">
                {isFr ? "Liens courts" : "Short links"}
              </h3>
              <p className="text-sm text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
                {isFr
                  ? "Origine, appareil et campagne de chaque clic, en temps réel."
                  : "Origin, device and campaign behind every click, in real time."}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#070A14] [html.light_&]:bg-slate-50 border border-[#26304A] [html.light_&]:border-slate-200 font-mono">
              <div className="text-[11px] text-[#64748B] truncate">blipzy.link/catalogue</div>
              
              {/* Mini Bar Chart */}
              <div className="flex items-end gap-1.5 h-11 my-3">
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "35%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "55%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "40%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "80%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "95%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "65%" }} />
                <div className="flex-1 bg-[#0070F3] rounded-sm transition-all duration-700" style={{ height: "88%" }} />
              </div>

              <div className="flex justify-between items-center text-xs text-[#CBD3E1] [html.light_&]:text-[#2B3350]">
                <span>{isFr ? "3 892 clics" : "3,892 clicks"}</span>
                <span className="text-emerald-400 font-bold">+24%</span>
              </div>
            </div>
          </div>

          {/* Card 2: QR dynamiques */}
          <div className="rounded-3xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#3862F6] transition-all duration-300 shadow-xl group">
            <div>
              <span className="font-mono text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-3 block">
                02 · 100% HD
              </span>
              <h3 className="font-heading font-extrabold text-xl text-white [html.light_&]:text-[#0B0E1A] mb-2">
                {isFr ? "QR dynamiques" : "Dynamic QR"}
              </h3>
              <p className="text-sm text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
                {isFr
                  ? "Imprimez une fois, changez la destination à distance, pour toujours."
                  : "Print once, update the destination URL remotely, forever."}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#070A14] [html.light_&]:bg-slate-50 border border-[#26304A] [html.light_&]:border-slate-200 font-mono">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-lg p-1 shrink-0 grid place-items-center">
                  <svg viewBox="0 0 24 24" width="34" height="34" fill="#0B0E1A">
                    <path d="M2 2h8v8H2zM4 4v4h4V4zm10-2h8v8h-8zM16 4v4h4V4zM2 14h8v8H2zm2 2v4h4v-4zm13-2h2v2h-2zm-3 0h2v2h-2zm3 3h2v2h-2zm-3 0h2v2h-2zm3 3h2v2h-2zm-3 0h2v2h-2z" />
                  </svg>
                </div>
                <div className="text-xs">
                  <span className="text-white [html.light_&]:text-[#0B0E1A] font-bold block truncate">Roll-up Événement #04</span>
                  <span className="text-emerald-400 font-semibold text-[11px]">● {isFr ? "Vivant & relié" : "Active & linked"}</span>
                </div>
              </div>

              <div className="text-[11px] text-[#64748B] mt-3">
                {isFr ? "948 scans · Cotonou + Lomé" : "948 scans · Cotonou + Lomé"}
              </div>
            </div>
          </div>

          {/* Card 3: Fichiers protégés */}
          <div className="rounded-3xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#3862F6] transition-all duration-300 shadow-xl group">
            <div>
              <span className="font-mono text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-3 block">
                03 · PIN + AUTO-DESTRUCTION
              </span>
              <h3 className="font-heading font-extrabold text-xl text-white [html.light_&]:text-[#0B0E1A] mb-2">
                {isFr ? "Fichiers protégés" : "Protected files"}
              </h3>
              <p className="text-sm text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
                {isFr
                  ? "Gros PDF sans compression, codes PIN et minuteurs d'expiration."
                  : "Large uncompressed PDFs, PIN protection codes and expiry countdowns."}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#070A14] [html.light_&]:bg-slate-50 border border-[#26304A] [html.light_&]:border-slate-200 font-mono">
              <div className="text-xs font-bold text-white [html.light_&]:text-[#0B0E1A] truncate">
                Devis_Confidentiel.pdf
              </div>
              <div className="text-[10px] text-[#64748B] mb-2">3.2 Mo · Chiffré AES</div>

              {/* 4 PIN Dots */}
              <div className="flex gap-1.5 my-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0070F3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0070F3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0070F3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0070F3]" />
              </div>

              <div className="text-[11px] text-amber-400">
                {isFr ? "Expire dans 23 h 58" : "Expires in 23h 58m"}
              </div>
            </div>
          </div>

          {/* Card 4: Formulaires & examens */}
          <div className="rounded-3xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#3862F6] transition-all duration-300 shadow-xl group">
            <div>
              <span className="font-mono text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-3 block">
                04 · ANTI-TRICHE
              </span>
              <h3 className="font-heading font-extrabold text-xl text-white [html.light_&]:text-[#0B0E1A] mb-2">
                {isFr ? "Formulaires & examens" : "Forms & exams"}
              </h3>
              <p className="text-sm text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
                {isFr
                  ? "Mobile-first, export Excel, mode plein écran surveillé."
                  : "Mobile-first, Excel export, proctored full-screen mode."}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#070A14] [html.light_&]:bg-slate-50 border border-[#26304A] [html.light_&]:border-slate-200 font-mono">
              <div className="text-xs font-bold text-white [html.light_&]:text-[#0B0E1A] truncate">
                Fiche de commande WhatsApp
              </div>
              <div className="text-[10px] text-[#94A3B8] mt-1">142 réponses / 200</div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-[#1A2333] [html.light_&]:bg-slate-200 rounded-full my-2 overflow-hidden">
                <div className="h-full bg-[#0070F3] rounded-full" style={{ width: "71%" }} />
              </div>

              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md mt-1">
                <span>🛡️ {isFr ? "Mode plein écran verrouillé" : "Locked full screen"}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
