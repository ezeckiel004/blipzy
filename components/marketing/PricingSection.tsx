"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function PricingSection() {
  const { language } = useLanguage();
  const [hoveredPlan, setHoveredPlan] = useState<string>("STARTER");
  const isFr = language === "fr";

  const plans = [
    {
      id: "FREE",
      name: isFr ? "Gratuit" : "Free",
      price: "0 F CFA",
      period: isFr ? "pour toujours" : "forever free",
      tagline: isFr ? "Pour tester et découvrir Blipzy à votre rythme." : "To explore Blipzy with basic limits.",
      popular: false,
      cta: isFr ? "Créer un compte gratuit" : "Create free account",
      href: "/register",
      features: isFr
        ? [
            "10 Liens courts personnalisés",
            "10 QR Codes dynamiques (PNG & SVG)",
            "5 Fichiers (25 Mo max, rétention 7 j)",
            "1 Formulaire actif + export CSV",
            "Statistiques basiques sur 7 jours",
            "1 Espace de travail personnel",
          ]
        : [
            "10 Custom short links",
            "10 Dynamic QR codes (PNG & SVG)",
            "5 Shared files (25 MB max, 7d)",
            "1 Active form + CSV export",
            "Basic 7-day analytics",
            "1 Personal workspace",
          ],
    },
    {
      id: "STARTER",
      name: "Starter",
      price: "2 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr
        ? "Idéal pour les commerçants, boutiques WhatsApp et indépendants."
        : "Best for local businesses, WhatsApp merchants and freelancers.",
      popular: true,
      badge: isFr ? "Le plus populaire" : "Most Popular",
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=starter",
      features: isFr
        ? [
            "100 Liens courts personnalisés",
            "100 QR Codes dynamiques modifiables",
            "50 Fichiers (100 Mo max, rétention 30 j)",
            "5 Formulaires actifs + export CSV",
            "Branding personnalisé (sans marque Blipzy)",
            "Statistiques détaillées sur 30 jours",
            "Support email & WhatsApp",
          ]
        : [
            "100 Custom short links",
            "100 Dynamic editable QR codes",
            "50 Shared files (100 MB max, 30d)",
            "5 Active forms + CSV export",
            "Custom branding (remove Blipzy logo)",
            "30-day detailed analytics",
            "Email & WhatsApp support",
          ],
    },
    {
      id: "PRO",
      name: "Pro",
      price: "7 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr
        ? "Pour les agences, entreprises et formateurs avec gros volume."
        : "For digital agencies, growing companies and educators.",
      popular: false,
      badge: isFr ? "Recommandé" : "Recommended",
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=pro",
      features: isFr
        ? [
            "Liens courts & QR dynamiques illimités",
            "200 Fichiers (500 Mo max, rétention 90 j)",
            "Formulaires illimités + export CSV",
            "Assistant Blipzy AI inclus",
            "Mode Examen Anti-Triche certifié",
            "2 Membres d'équipe inclus",
            "Statistiques avancées sur 90 jours",
            "Support prioritaire WhatsApp direct",
          ]
        : [
            "Unlimited short links & dynamic QR",
            "200 Shared files (500 MB max, 90d)",
            "Unlimited online forms + CSV export",
            "Blipzy AI Assistant included",
            "Anti-Cheat Certified Exam Mode",
            "2 Team workspace seats included",
            "90-day advanced analytics",
            "Priority WhatsApp direct support",
          ],
    },
    {
      id: "BUSINESS",
      name: "Business",
      price: "22 000 F CFA",
      period: isFr ? "/ mois" : "/ month",
      tagline: isFr
        ? "Infrastructure complète avec domaine personnalisé et équipe."
        : "Custom domain, large storage and dedicated SLA.",
      popular: false,
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "/register?plan=business",
      features: isFr
        ? [
            "Tout en illimité (Liens, QR, Fichiers, Formulaires)",
            "Fichiers jusqu'à 1 Go (rétention 365 j)",
            "Assistant Blipzy AI inclus",
            "Domaine personnalisé (accompagnement DNS)",
            "3 Membres d'équipe inclus",
            "Mode Examen + journal des infractions",
            "Historique analytique illimité",
            "Gestionnaire dédié & Assistance VIP 24/7",
          ]
        : [
            "Everything unlimited (Links, QR, Files, Forms)",
            "Files up to 1 GB (365-day retention)",
            "Blipzy AI Assistant included",
            "Custom domain (DNS onboarding)",
            "3 Team workspace seats included",
            "Exam Mode with violation logs",
            "Full unlimited history analytics",
            "Dedicated manager & 24/7 VIP support",
          ],
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0066FF]/10 [html.light_&]:bg-blue-50 border border-[#0066FF]/30 [html.light_&]:border-blue-200 text-[#38BDF8] [html.light_&]:text-[#0284C7] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#00D2FF]" />
            <span>
              {isFr
                ? "30 jours d'essai gratuit sur tous les plans payants"
                : "30-day free trial on all paid plans"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-tight">
            {isFr ? "Des tarifs clairs et accessibles." : "Transparent, predictable pricing."}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
            {isFr
              ? "Testez librement sans risque pendant 30 jours. Payez par Mobile Money (MTN, Moov, Wave, Orange, Celtiis) ou virement."
              : "Try any paid plan for 30 days without risk. Pay seamlessly via Mobile Money or bank transfer."}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            return (
              <div
                key={plan.id}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#091224] [html.light_&]:bg-white border-2 border-[#0066FF] shadow-[0_0_40px_rgba(0,102,255,0.25)] [html.light_&]:shadow-xl scale-[1.02]"
                    : "bg-[#070D1B]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] text-white text-[11px] font-heading font-extrabold uppercase tracking-wider shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#0F172A]">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-white [html.light_&]:text-[#0F172A]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-1">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6 leading-relaxed min-h-[36px]">
                    {plan.tagline}
                  </p>

                  <div className="space-y-3 pt-5 border-t border-white/5 [html.light_&]:border-slate-100 text-xs">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#00D2FF] [html.light_&]:text-[#0066FF] shrink-0 mt-0.5" />
                        <span className="text-[#CBD5E1] [html.light_&]:text-slate-700">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={plan.href}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-[0.98] ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0055DD] hover:to-[#00B8E6] text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]"
                        : "bg-white/[0.05] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-white [html.light_&]:text-[#0F172A] hover:bg-white/[0.1] [html.light_&:hover]:bg-slate-200"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security / Reassurance Guarantee */}
        <div className="mt-14 p-6 rounded-2xl bg-white/[0.02] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-[#0066FF]/15 border border-[#0066FF]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-heading font-bold text-white [html.light_&]:text-[#0F172A]">
              {isFr ? "Garantie 30 jours sans risque" : "30-day Risk-Free Guarantee"}
            </h4>
            <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
              {isFr
                ? "Activez votre période d'essai gratuit sur n'importe quel forfait payant. Si Blipzy ne répond pas à vos attentes, vous pouvez repasser sur le forfait Gratuit sans aucun prélèvement imprévu."
                : "Start any paid plan with 30 days free. If Blipzy is not the right fit, simply downgrade to Free with one click."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
