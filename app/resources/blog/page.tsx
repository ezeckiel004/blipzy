"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { Newspaper, Calendar, Clock, ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function BlogPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const featuredArticle = {
    category: isFr ? "STRATÉGIE QR" : "QR STRATEGY",
    date: isFr ? "14 Octobre 2026" : "October 14, 2026",
    readTime: "5 min",
    title: isFr
      ? "L'essor des QR codes dynamiques en Afrique de l'Ouest : pourquoi le statique appartient au passé"
      : "The Rise of Dynamic QR Codes Across West Africa: Why Static Codes are Obsolete",
    summary: isFr
      ? "Des restaurants d'Abidjan et Dakar aux marchés de Lagos, les commerces abandonnent les QR codes statiques au profit d'URL modifiables en temps réel et couplées aux paiements Mobile Money."
      : "From dining venues in Abidjan and Dakar to markets across Lagos, modern businesses are replacing rigid static prints with editable, cloud-tracked dynamic QR codes.",
    author: "Équipe BLIPZY",
  };

  const articles = [
    {
      category: isFr ? "COMMERCE WHATSAPP" : "WHATSAPP COMMERCE",
      date: isFr ? "02 Octobre 2026" : "October 2, 2026",
      readTime: "4 min",
      title: isFr
        ? "Comment tripler le taux de clic de vos catalogues sur WhatsApp Business"
        : "How to Triple Click-Through Rates for WhatsApp Catalogs",
      summary: isFr
        ? "Conseils éprouvés pour raccourcir vos liens, soigner vos accroches et analyser les heures de pointe de votre audience mobile."
        : "Actionable frameworks for clean link slugs, persuasive messaging, and optimal timing for WhatsApp status posts.",
    },
    {
      category: isFr ? "SÉCURITÉ & EXAMENS" : "EDTECH & INTEGRITY",
      date: isFr ? "21 Septembre 2026" : "September 21, 2026",
      readTime: "6 min",
      title: isFr
        ? "Évaluations en ligne : comment garantir l'équité sans outils intrusifs"
        : "Remote Assessments: Ensuring Academic Honesty Without Invasive Surveillance",
      summary: isFr
        ? "Pourquoi le verrouillage d'écran et la détection d'onglets suffisent pour 95% des contrôles continus universitaires."
        : "Why lightweight browser focus locks and tab-blur alerts protect integrity without high-bandwidth video monitoring.",
    },
    {
      category: isFr ? "PRODUCTIVITÉ AGENCES" : "AGENCY OPERATIONS",
      date: isFr ? "12 Septembre 2026" : "September 12, 2026",
      readTime: "4 min",
      title: isFr
        ? "5 façons pour une agence de réduire ses coûts d'outils de partage de 70%"
        : "5 Ways Creative Agencies Can Cut Sharing Tool Costs by 70%",
      summary: isFr
        ? "Remplacer 4 abonnements distincts (réducteur d'URL, générateur QR, transfert de fichiers, sondages) par une plateforme unique."
        : "Consolidate separate subscriptions into a unified platform with collaborative client workspaces.",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Newspaper className="w-3.5 h-3.5" />
              <span>{isFr ? "BLOG & INSIGHTS" : "BLOG & INSIGHTS"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Analyses, tendances et partages." : "Perspectives on modern sharing."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Articles, études de cas et stratégies pour booster l'engagement de vos liens et optimiser vos partages digitaux."
                : "Articles, tactical guides and field observations to help you build high-converting sharing workflows."}
            </p>
          </div>

          {/* Featured Article Card */}
          <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#091830] to-[#071426] [html.light_&]:from-white [html.light_&]:to-blue-50/50 border border-[#2563EB]/30 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#2563EB]/20 text-[#45B8F5] [html.light_&]:text-[#2563EB] text-xs font-mono font-bold">
                {featuredArticle.category}
              </span>
              <span className="text-xs text-[#94A3B8] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {featuredArticle.date}
              </span>
              <span className="text-xs text-[#94A3B8] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {featuredArticle.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-4 leading-tight">
              {featuredArticle.title}
            </h2>

            <p className="text-sm sm:text-base text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed max-w-3xl mb-8">
              {featuredArticle.summary}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-white/10 [html.light_&]:border-slate-200">
              <span className="text-xs font-mono text-[#45B8F5] [html.light_&]:text-[#2563EB] font-medium">
                {isFr ? "Par " : "By "} {featuredArticle.author}
              </span>
              <Link
                href="/products/qr-codes"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-[#2563EB] hover:text-[#45B8F5] transition-colors"
              >
                <span>{isFr ? "Découvrir les QR codes dynamiques" : "Explore Dynamic QR Codes"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {articles.map((art, i) => (
              <div
                key={i}
                className="p-7 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-[#2563EB]/20 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono font-bold text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                      {art.category}
                    </span>
                    <span className="text-[10px] text-[#64748B] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3 leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                    {art.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs text-[#64748B]">
                  <span>{art.date}</span>
                  <Link
                    href="https://blipzy-ecru.vercel.app/register"
                    className="font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                  >
                    {isFr ? "Essayer Blipzy" : "Try Blipzy"}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#091830]/60 [html.light_&]:bg-blue-50 border border-[#2563EB]/30 [html.light_&]:border-blue-200 text-center">
            <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
              {isFr ? "Passez de la théorie à l'action" : "Turn Strategy into Results"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] max-w-lg mx-auto mb-6">
              {isFr
                ? "Rejoignez des milliers de marchands, agences et créateurs qui partagent plus intelligemment avec BLIPZY."
                : "Join thousands of merchants, agencies, and educators sharing smarter with BLIPZY."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Créer un compte gratuit" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
