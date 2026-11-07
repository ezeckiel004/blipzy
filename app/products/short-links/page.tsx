"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  Link2,
  ArrowRight,
  CheckCircle2,
  Globe,
  Smartphone,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Copy,
  Check,
  HelpCircle,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ShortLinksProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Confiance & Clics accrus", desc: "Un lien propre de type blipzy.com/votre-nom inspire confiance sur WhatsApp et Instagram, augmentant le taux de clic de +35%." },
        { title: "Analytique précise en direct", desc: "Suivez le volume de clics, la provenance géographique, les systèmes d'exploitation et les plateformes référentes." },
        { title: "Paramètres UTM & Campagnes", desc: "Ajoutez automatiquement des balises UTM pour mesurer précisément le retour de vos publicités et partenariats." },
        { title: "Protection par mot de passe", desc: "Verrouillez l'accès à vos liens confidentiels par un code secret réservé à vos clients ou membres VIP." },
      ]
    : [
        { title: "Higher Trust & Conversion", desc: "A clean link like blipzy.com/your-brand builds instant credibility on chat apps and social profiles, boosting CTR by +35%." },
        { title: "Real-Time Actionable Analytics", desc: "Track click volume, country breakdowns, operating systems and referral channels with precise time filters." },
        { title: "UTM Parameters & Campaigns", desc: "Append marketing tracking tags effortlessly to attribute traffic from creators, Facebook ads or WhatsApp broadcasts." },
        { title: "Password Protection", desc: "Secure sensitive destinations behind a custom passcode for VIP clients or internal team access." },
      ];

  const useCases = isFr
    ? [
        { title: "Boutiques WhatsApp", desc: "Remplacez les longs liens de catalogues ou formulaires par un lien court facile à retenir et à partager en statut." },
        { title: "Bio Instagram & TikTok", desc: "Dirigez vos abonnés vers votre offre phare avec un lien court net qui ne distrait pas l'utilisateur." },
        { title: "Campagnes SMS & Newsletters", desc: "Économisez les caractères dans vos SMS marketing tout en suivant le taux d'ouverture et d'action." },
      ]
    : [
        { title: "WhatsApp Merchants", desc: "Replace messy catalog URLs with memorable short links that customers actually tap in chat statuses." },
        { title: "Instagram & TikTok Bios", desc: "Direct your followers to your core product with a minimalist URL that builds strong brand identity." },
        { title: "SMS Marketing Campaigns", desc: "Save character limits on SMS messaging while tracking exact click-through rates across segments." },
      ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* DEDICATED HERO */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Link2 className="w-3.5 h-3.5" />
              <span>{isFr ? "LIENS COURTS DE MARQUE" : "BRANDED SHORT LINKS"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Des liens nets. Des clics mesurables." : "Clean links. Measurable clicks."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
              {isFr
                ? "Transformez les URLs brutes et suspectes en liens professionnels mémorables. Suivez chaque clic avec précision et optimisez votre visibilité en ligne."
                : "Transform messy raw URLs into clean, high-converting branded links. Track every interaction in real time and optimize your distribution."}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{isFr ? "Créer un lien gratuit" : "Create Short Link Free"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROBLEM & SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le problème" : "The Problem"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Les liens longs font chuter la conversion" : "Messy long links kill click confidence"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Sur WhatsApp, Telegram ou SMS, un lien brut de 150 caractères ressemble à du spam. Vos clients hésitent à cliquer et vous n'avez aucune donnée sur l'efficacité de vos partages."
                  : "Raw 150-character URLs look suspicious on chat apps and social profiles. Prospective clients hesitate to tap, and you lack reliable metrics on traffic sources."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution Blipzy" : "The Blipzy Solution"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Un slug personnalisé et une analytique intégrée" : "Custom slugs with built-in attribution"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Obtenez une redirection instantanée ultra-rapide (< 200 ms) avec votre propre identifiant personnalisé. Chaque clic est journalisé avec son heure, son pays et son type d'appareil."
                  : "Enjoy ultra-fast redirection (< 200ms) with clean branded slugs. Every interaction is mapped with geolocation, device breakdown, and referral logs."}
              </p>
            </div>
          </div>

          {/* MAIN BENEFITS */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Pourquoi choisir les liens courts Blipzy ?" : "Key Capabilities"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 flex items-center justify-center text-[#45B8F5] mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-white [html.light_&]:text-[#071426] mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* USE CASES */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Cas d'usage concrets" : "Real-World Applications"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {useCases.map((u, i) => (
                <div key={i} className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
                  <h3 className="text-base font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                    {u.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {u.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM CTA */}
          <div className="text-center max-w-xl mx-auto pt-8">
            <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
              {isFr ? "Prêt à créer votre premier lien court ?" : "Ready to launch your first short link?"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr ? "Inclus gratuitement jusqu'à 10 liens, ou illimité avec nos forfaits payants." : "Included free with 10 links, or unlimited on paid plans."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Commencer gratuitement" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
