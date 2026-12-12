"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, staggerContainer, cardItemVariant } from "@/lib/motionVariants";

export function PricingPreviewSection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const plans = [
    {
      id: "free",
      name: isFr ? "Gratuit" : "Free",
      price: "0 F CFA",
      period: isFr ? "pour toujours" : "forever free",
      tagline: isFr ? "Pour explorer et valider la plateforme." : "To explore and validate the platform.",
      highlight: false,
      summary: isFr
        ? ["10 liens courts", "10 QR codes dynamiques", "5 fichiers (25 Mo)", "1 formulaire actif", "Analytique 7 jours"]
        : ["10 short links", "10 dynamic QR codes", "5 files (25 MB)", "1 active form", "7-day analytics"],
      cta: isFr ? "Commencer gratuitement" : "Start free",
      href: "/register?plan=free",
    },
    {
      id: "starter",
      name: "Starter",
      badge: isFr ? "PLUS POPULAIRE" : "MOST POPULAR",
      price: "2 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Pour commerçants, boutiques WhatsApp et indépendants." : "Best for local businesses, WhatsApp merchants and freelancers.",
      highlight: true,
      summary: isFr
        ? ["100 liens courts", "100 QR codes dynamiques", "50 fichiers (100 Mo)", "5 formulaires en ligne", "Branding personnalisé", "Analytique 30 jours"]
        : ["100 short links", "100 dynamic QR codes", "50 files (100 MB)", "5 online forms", "Custom branding", "30-day analytics"],
      cta: isFr ? "Essayer 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=starter",
    },
    {
      id: "pro",
      name: "Pro",
      price: "7 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Pour agences, entreprises et formateurs." : "For digital agencies, growing companies and educators.",
      highlight: false,
      summary: isFr
        ? ["Liens & QR illimités", "200 fichiers (500 Mo)", "Assistant Blipzy AI", "Mode Examen anti-triche", "2 sièges d'équipe", "Analytique 90 jours"]
        : ["Unlimited links & QR", "200 files (500 MB)", "Blipzy AI Assistant", "Anti-Cheat Exam Mode", "2 workspace seats", "90-day analytics"],
      cta: isFr ? "Essayer 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=pro",
    },
    {
      id: "business",
      name: "Business",
      price: "22 000 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Pour les marques, écoles et structures à fort volume." : "For high-volume operations, institutions and universities.",
      highlight: false,
      summary: isFr
        ? ["Tout en illimité", "Fichiers jusqu'à 1 Go", "Domaine personnalisé", "3 sièges d'équipe", "Support VIP WhatsApp 24/7", "Analytique illimitée"]
        : ["Everything unlimited", "Files up to 1 GB", "Custom domain", "3 workspace seats", "24/7 VIP WhatsApp support", "Unlimited analytics"],
      cta: isFr ? "Essayer 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=business",
    },
  ];

  return (
    <section className="py-16 sm:py-24 relative bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] overflow-hidden transition-colors border-t border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0070F3]/10 [html.light_&]:bg-blue-100 border border-[#0070F3]/30 [html.light_&]:border-blue-300 text-xs font-mono font-semibold text-[#0070F3] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isFr
                ? "★ ESSAI GRATUIT DE 30 JOURS SUR LES PLANS PAYANTS"
                : "★ 30-DAY FREE TRIAL ON ALL PAID PLANS"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight">
            {isFr ? (
              <>
                Des plans simples. De la place pour{" "}
                <span className="text-[#0070F3]">grandir.</span>
              </>
            ) : (
              <>
                Simple plans. Room to{" "}
                <span className="text-[#0070F3]">grow.</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] font-sans">
            {isFr
              ? "Paiements instantanés en F CFA par Mobile Money (MTN, Moov, Orange, Wave, Celtiis) ou virement sur devis."
              : "Instant payments in CFA Francs via Mobile Money (MTN, Moov, Orange, Wave, Celtiis) or bank transfer quote."}
          </p>
        </motion.div>

        {/* 4 Pricing Cards */}
        <motion.div
          variants={staggerContainer(0.08, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {plans.map((plan) => {
            return (
              <motion.div
                key={plan.id}
                variants={cardItemVariant}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`relative rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlight
                    ? "bg-[#0F1424] [html.light_&]:bg-white border-2 border-[#0070F3] shadow-[0_0_40px_rgba(0,112,243,0.3)] scale-[1.02]"
                    : "bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] hover:border-[#3862F6] shadow-sm"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#0070F3] to-[#3862F6] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#0B0E1A] mb-1">
                    {plan.name}
                  </h3>

                  <div className="my-3">
                    <span className="text-2xl sm:text-3xl font-heading font-extrabold text-white [html.light_&]:text-[#0B0E1A]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#CBD3E1] [html.light_&]:text-[#5A6580] block mt-0.5 font-mono">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#CBD3E1] [html.light_&]:text-[#5A6580] mb-5 leading-relaxed min-h-[34px] font-sans">
                    {plan.tagline}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#26304A]/60 [html.light_&]:border-slate-100 text-xs">
                    {plan.summary.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                        <span className="text-[#CBD3E1] [html.light_&]:text-[#2B3350] font-sans">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={plan.href}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold text-center transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
                      plan.highlight
                        ? "bg-[#0070F3] hover:bg-[#3862F6] text-white shadow-[0_0_20px_rgba(0,112,243,0.4)]"
                        : "bg-[#0B0E1A] [html.light_&]:bg-slate-100 border border-[#26304A] [html.light_&]:border-slate-300 text-white [html.light_&]:text-[#0B0E1A] hover:border-[#0070F3]"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 30-Day Guarantee Banner */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-[22px] bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#0070F3]/10 border border-[#0070F3]/30 flex items-center justify-center text-[#0070F3] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-heading font-bold text-white [html.light_&]:text-[#0B0E1A] block">
                {isFr ? "Garantie 30 jours sans risque sur tous les forfaits payants" : "30-Day Risk-Free Guarantee on all paid plans"}
              </span>
              <span className="text-xs text-[#CBD3E1] [html.light_&]:text-[#5A6580] font-sans">
                {isFr ? "Mobile Money (MTN, Moov, Orange, Wave, Celtiis) · Devis / Virement" : "Mobile Money (MTN, Moov, Orange, Wave, Celtiis) · Bank Transfer Quote"}
              </span>
            </div>
          </div>

          <Link
            href="/pricing"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0070F3]/10 hover:bg-[#0070F3]/20 text-xs font-semibold text-[#0070F3] border border-[#0070F3]/30 transition-colors"
          >
            <span>{isFr ? "Voir la comparaison complète" : "View Full Comparison"}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0070F3]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
