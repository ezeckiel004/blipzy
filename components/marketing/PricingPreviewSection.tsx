"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, ShieldCheck, CreditCard, Smartphone } from "lucide-react";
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
      tagline: isFr ? "Pour tester et découvrir Blipzy à votre rythme." : "To explore Blipzy with basic limits.",
      highlight: false,
      summary: isFr
        ? ["10 liens courts", "10 QR codes dynamiques", "5 fichiers (10 Mo)", "1 formulaire en ligne", "Analytique 7 jours"]
        : ["10 short links", "10 dynamic QR codes", "5 files (10 MB)", "1 online form", "7-day analytics"],
      cta: isFr ? "Créer un compte gratuit" : "Create free account",
      href: "https://blipzy-ecru.vercel.app/register?plan=free",
    },
    {
      id: "starter",
      name: "Starter",
      badge: isFr ? "Le plus populaire" : "Most Popular",
      price: "2 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Idéal pour les commerçants, boutiques WhatsApp et indépendants." : "Best for local businesses, WhatsApp merchants and freelancers.",
      highlight: true,
      summary: isFr
        ? ["100 liens courts", "100 QR codes dynamiques", "30 fichiers (50 Mo)", "5 formulaires en ligne", "Branding personnalisé", "Analytique 30 jours"]
        : ["100 short links", "100 dynamic QR codes", "30 files (50 MB)", "5 online forms", "Custom branding", "30-day analytics"],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=starter",
    },
    {
      id: "pro",
      name: "Pro",
      price: "7 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Pour les agences, entreprises et formateurs avec gros volume." : "For digital agencies, growing companies and educators.",
      highlight: false,
      summary: isFr
        ? ["Liens & QR illimités", "100 fichiers (500 Mo)", "Formulaires illimités", "Mode Examen anti-triche", "2 membres d'équipe", "Analytique 90 jours"]
        : ["Unlimited links & QR", "100 files (500 MB)", "Unlimited forms", "Anti-Cheat Exam Mode", "2 workspace seats", "90-day analytics"],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=pro",
    },
    {
      id: "business",
      name: "Business",
      price: "22 000 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr ? "Pour les structures exigeantes, marques et universités." : "For high-volume operations, institutions and universities.",
      highlight: false,
      summary: isFr
        ? ["Tout en illimité", "Fichiers jusqu'à 2 Go", "Domaine personnalisé", "3 membres d'équipe", "Support VIP WhatsApp 24/7", "Analytique complète"]
        : ["Everything unlimited", "Files up to 2 GB", "Custom domain", "3 workspace seats", "24/7 VIP support", "Full history analytics"],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=business",
    },
  ];

  return (
    <section className="py-14 sm:py-20 relative bg-[#071426] [html.light_&]:bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isFr
                ? "30 jours d'essai gratuit sur tous les plans payants"
                : "30-day free trial on all paid plans"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr ? "Des plans simples. L'espace pour grandir." : "Simple plans. Room to grow."}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
            {isFr
              ? "Testez librement et sans risque pendant 30 jours. Paiements sécurisés par Mobile Money ou Carte Bancaire."
              : "Try any paid plan for 30 days without risk. Pay seamlessly via Mobile Money or Bank Card."}
          </p>
        </motion.div>

        {/* 4 Compact Pricing Cards */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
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
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 ${
                  plan.highlight
                    ? "bg-[#091830] [html.light_&]:bg-white border-2 border-[#2563EB] shadow-[0_0_40px_rgba(37,99,235,0.25)] [html.light_&]:shadow-xl scale-[1.02]"
                    : "bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-white/20"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-0.8 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[11px] font-heading font-extrabold uppercase tracking-wider shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-1">
                    {plan.name}
                  </h3>

                  <div className="my-3">
                    <span className="text-2xl sm:text-3xl font-heading font-extrabold text-white [html.light_&]:text-[#071426]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-0.5">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] mb-5 leading-relaxed min-h-[34px]">
                    {plan.tagline}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 text-xs">
                    {plan.summary.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#45B8F5] [html.light_&]:text-[#2563EB] shrink-0 mt-0.5" />
                        <span className="text-[#CBD5E1] [html.light_&]:text-slate-700">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={plan.href}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold text-center transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
                      plan.highlight
                        ? "bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                        : "bg-white/[0.05] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-white [html.light_&]:text-[#071426] hover:bg-white/[0.1] [html.light_&:hover]:bg-slate-200"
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

        {/* View All Plans CTA linking to /pricing */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl bg-[#091830]/60 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 flex items-center justify-center text-[#45B8F5] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-white [html.light_&]:text-[#071426] block">
                {isFr ? "Garantie 30 jours sans risque sur tous les forfaits" : "30-Day Risk-Free Guarantee on all paid plans"}
              </span>
              <span className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                {isFr ? "Mobile Money (Wave, Orange, MTN, Moov) • Cartes bancaires Visa & Mastercard" : "Mobile Money (Wave, Orange, MTN, Moov) • Credit & Debit Cards"}
              </span>
            </div>
          </div>

          <Link
            href="/pricing"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/[0.06] [html.light_&]:bg-slate-100 hover:bg-white/[0.12] text-xs font-semibold text-white [html.light_&]:text-[#071426] border border-white/10 transition-colors"
          >
            <span>{isFr ? "Voir le comparatif complet" : "View Full Comparison"}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#45B8F5] [html.light_&]:text-[#2563EB]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
