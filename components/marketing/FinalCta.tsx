"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function FinalCta() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="py-20 sm:py-28 bg-[#080B12] relative overflow-hidden border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0F1424] to-[#0B0E17] p-8 sm:p-14 lg:p-16 text-[#F8FAFC] text-center border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.6)] overflow-hidden">
          {/* Subtle Ambient Radial Light */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-neon-lime/10 blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono uppercase tracking-wider text-neon-lime mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isFr ? "Prêt à démarrer en 2 minutes" : "Ready in under 2 minutes"}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
              {isFr ? (
                <>
                  Partagez plus vite. <br />
                  <span className="bg-gradient-to-r from-neon-lime via-emerald-400 to-signal-cyan bg-clip-text text-transparent">
                    Convertissez plus de clients.
                  </span>
                </>
              ) : (
                <>
                  Share faster. <br />
                  <span className="bg-gradient-to-r from-neon-lime via-emerald-400 to-signal-cyan bg-clip-text text-transparent">
                    Convert more customers today.
                  </span>
                </>
              )}
            </h2>

            <p className="mt-4 text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {isFr
                ? "Créez votre compte en 30 secondes. Testez toutes les fonctionnalités Starter ou Pro gratuitement pendant 30 jours sans entrer de carte bancaire."
                : "Create your workspace in 30 seconds. Experience all Starter or Pro features free for 30 days without credit card."}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-sm sm:text-base hover:bg-lime-hover transition-all shadow-[0_4px_24px_rgba(199,255,0,0.25)] active:scale-[0.98] cursor-pointer"
              >
                <span>{isFr ? "Créer mon compte gratuit" : "Create free account"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20Blipzy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F8FAFC] text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{isFr ? "Support WhatsApp direct" : "Chat on WhatsApp"}</span>
              </a>
            </div>

            <p className="mt-6 text-xs text-[#64748B]">
              {isFr
                ? "Aucune carte bancaire requise • Annulation en 1 clic • Données hébergées en sécurité"
                : "No credit card required • Cancel anytime • Fast & secure cloud infrastructure"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
