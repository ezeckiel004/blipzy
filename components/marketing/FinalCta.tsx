"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles, Zap } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function FinalCta() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#091326] to-[#050B18] [html.light_&]:from-blue-50 [html.light_&]:to-white p-8 sm:p-14 lg:p-16 text-center border border-white/10 [html.light_&]:border-blue-200 shadow-[0_20px_70px_rgba(0,0,0,0.6)] [html.light_&]:shadow-xl overflow-hidden">
          {/* Subtle Ambient Radial Light */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-[#0066FF]/20 blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0066FF]/15 [html.light_&]:bg-blue-100/60 border border-[#0066FF]/30 [html.light_&]:border-blue-300 text-xs font-semibold text-[#38BDF8] [html.light_&]:text-[#0284C7] mb-6">
              <Zap className="w-3.5 h-3.5 text-[#00D2FF]" />
              <span>{isFr ? "Prêt à démarrer en 2 minutes" : "Ready in under 2 minutes"}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-tight">
              {isFr ? (
                <>
                  Partagez plus vite. <br />
                  <span className="bg-gradient-to-r from-[#00D2FF] via-[#38BDF8] to-[#0066FF] bg-clip-text text-transparent">
                    Convertissez plus de clients.
                  </span>
                </>
              ) : (
                <>
                  Share faster. <br />
                  <span className="bg-gradient-to-r from-[#00D2FF] via-[#38BDF8] to-[#0066FF] bg-clip-text text-transparent">
                    Convert more customers today.
                  </span>
                </>
              )}
            </h2>

            <p className="mt-4 text-[#94A3B8] [html.light_&]:text-[#475569] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {isFr
                ? "Créez votre compte en 30 secondes. Testez toutes les fonctionnalités Starter ou Pro gratuitement pendant 30 jours sans entrer de carte bancaire."
                : "Create your workspace in 30 seconds. Experience all Starter or Pro features free for 30 days without credit card."}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(0,102,255,0.45)] hover:shadow-[0_0_35px_rgba(0,102,255,0.7)] transition-all active:scale-95 cursor-pointer"
              >
                <span>{isFr ? "Créer mon compte gratuit" : "Create free account"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20Blipzy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] [html.light_&]:bg-white hover:bg-white/[0.1] [html.light_&:hover]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-300 text-white [html.light_&]:text-[#0F172A] text-sm font-semibold transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 [html.light_&]:text-emerald-600" />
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
