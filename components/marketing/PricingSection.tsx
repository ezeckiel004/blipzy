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
            "10 QR Codes dynamiques modifiables",
            "5 Fichiers (10 Mo max par fichier)",
            "1 Formulaire en ligne actif",
            "Statistiques basiques sur 7 jours",
            "1 Espace de travail personnel",
          ]
        : [
            "10 Custom short links",
            "10 Dynamic editable QR codes",
            "5 Shared files (10 MB max each)",
            "1 Active online form",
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
      href: "/register",
      features: isFr
        ? [
            "100 Liens courts personnalisés",
            "100 QR Codes dynamiques modifiables",
            "30 Fichiers (50 Mo max par fichier)",
            "5 Formulaires de commande & contact",
            "Branding personnalisé (sans marque Blipzy)",
            "Statistiques détaillées sur 30 jours",
            "Export des réponses formulaires en Excel",
            "Support client réactif par email",
          ]
        : [
            "100 Custom short links",
            "100 Dynamic editable QR codes",
            "30 Shared files (50 MB max each)",
            "5 Online forms with CSV export",
            "Custom branding (remove Blipzy logo)",
            "30-day detailed analytics",
            "Excel & CSV data download",
            "Standard email support",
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
      href: "/register",
      features: isFr
        ? [
            "Liens courts illimités",
            "QR Codes dynamiques illimités",
            "100 Fichiers (500 Mo max par fichier)",
            "Formulaires illimités",
            "Mode Examen Anti-Triche certifié",
            "2 Membres d'équipe inclus",
            "Statistiques avancées sur 90 jours",
            "Support prioritaire WhatsApp direct",
          ]
        : [
            "Unlimited short links",
            "Unlimited dynamic QR codes",
            "100 Shared files (500 MB max each)",
            "Unlimited online forms",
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
      href: "/register",
      features: isFr
        ? [
            "Tout en illimité (Liens, QR, Formulaires)",
            "Fichiers volumineux jusqu'à 2 Go",
            "Domaine personnalisé (links.votre-boite.com)",
            "3 Membres d'équipe inclus",
            "Mode Examen + protection renforcée",
            "Statistiques complètes illimitées",
            "Gestionnaire de compte dédié",
            "Assistance WhatsApp VIP 24/7",
          ]
        : [
            "Everything unlimited (Links, QR, Forms)",
            "Heavy file sharing up to 2 GB",
            "Custom custom domain (links.yourbrand.com)",
            "3 Team workspace seats included",
            "Exam Mode with violation logs",
            "Full unlimited history analytics",
            "Dedicated account manager",
            "24/7 VIP WhatsApp support",
          ],
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#07090F] border-t border-white/5 text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon-lime/10 border border-neon-lime/30 text-neon-lime text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isFr
                ? "30 jours d'essai gratuit sur tous les plans payants"
                : "30-day free trial on all paid plans"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
            {isFr ? "Des tarifs clairs et accessibles." : "Transparent, predictable pricing."}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            {isFr
              ? "Testez librement sans risque pendant 30 jours. Payez par Mobile Money (MTN, Moov, Wave, Orange) ou Carte Bancaire."
              : "Try any paid plan for 30 days without risk. Pay seamlessly via Mobile Money or Bank Card."}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const isSelected = hoveredPlan === plan.id;
            return (
              <div
                key={plan.id}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
                  plan.popular
                    ? "bg-[#0E1322] border-2 border-neon-lime shadow-[0_0_40px_rgba(199,255,0,0.12)] scale-[1.02]"
                    : "bg-[#0B0E17] border border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-neon-lime text-obsidian text-[11px] font-heading font-extrabold uppercase tracking-wider shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-heading font-bold text-[#F8FAFC]">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F8FAFC]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-1">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] mb-6 leading-relaxed min-h-[36px]">
                    {plan.tagline}
                  </p>

                  <div className="space-y-3 pt-5 border-t border-white/5 text-xs">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-neon-lime shrink-0 mt-0.5" />
                        <span className="text-[#CBD5E1]">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={plan.href}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-[0.98] ${
                      plan.popular
                        ? "bg-neon-lime text-obsidian hover:bg-lime-hover shadow-neon-lime/10"
                        : "bg-white/[0.05] border border-white/10 text-[#F8FAFC] hover:bg-white/[0.1]"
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
        <div className="mt-14 p-6 rounded-2xl bg-white/[0.02] border border-white/5 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-heading font-bold text-[#F8FAFC]">
              {isFr ? "Garantie 30 jours sans risque" : "30-day Risk-Free Guarantee"}
            </h4>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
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
