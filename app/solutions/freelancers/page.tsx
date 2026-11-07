"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { Sparkles, ArrowRight, Lock, Link2, BarChart3 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function FreelancersPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isFr ? "INDÉPENDANTS & CRÉATEURS" : "FREELANCERS & CREATORS"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Centralisez vos ressources et distribuez votre contenu."
                : "Centralize resources and distribute content efficiently."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Offrez à vos clients, partenaires et sponsors une interface épurée sans publicité pour accéder à vos portfolios et kits médias."
                : "Give sponsors, clients and collaborators a premium, ad-free experience for accessing your media kits, rate cards and deliverables."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "La dispersion des plateformes" : "Tool Fragmentation"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Les outils de bio classiques sont lents, bardés de bannières publicitaires et ne permettent pas de transférer de gros fichiers de travail sous mot de passe."
                  : "Generic bio link tools are slow, display third-party advertisements, and fail to support heavy password-locked project delivery."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution BLIPZY" : "The BLIPZY Solution"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Un lien court personnel, des kits médias sécurisés par mot de passe et des statistiques vérifiables pour prouver votre audience à vos sponsors."
                  : "A custom personal slug, password-locked deliverables, and auditable analytics to prove engagement to potential sponsors."}
              </p>
            </div>
          </div>

          <div className="text-center pt-8">
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Démarrer gratuitement" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
