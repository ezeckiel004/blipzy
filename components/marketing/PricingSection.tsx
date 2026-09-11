"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";
import { Check } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  tagline: string;
  popular?: boolean;
  ctaText: string;
  ctaVariant: "lime" | "outline" | "dark";
  features: string[];
}

const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "0 FCFA",
    period: "gratuit à vie",
    tagline: "Idéal pour tester la plateforme sans aucun engagement ni carte bancaire.",
    ctaText: "Commencer gratuitement",
    ctaVariant: "outline",
    features: [
      "10 liens courts par mois",
      "10 QR codes dynamiques",
      "1 formulaire actif",
      "5 fichiers partagés (max 25 Mo / fichier)",
      "Rétention des fichiers 7 jours",
      "Statistiques de base (7 jours)",
      "Badge Blipzy discret",
    ],
  },
  {
    name: "Starter",
    price: "2 500 FCFA",
    period: "par mois (~4 €)",
    tagline: "Pour les indépendants, commerçants locaux et professionnels actifs.",
    popular: true,
    ctaText: "Démarrer avec Starter",
    ctaVariant: "lime",
    features: [
      "100 liens courts par mois",
      "100 QR codes dynamiques modifiables",
      "5 formulaires en ligne actifs",
      "50 fichiers (max 100 Mo / fichier)",
      "Rétention des fichiers 30 jours",
      "Historique statistique 30 jours",
      "Suppression de la marque Blipzy",
      "Support prioritaire WhatsApp",
    ],
  },
  {
    name: "Pro",
    price: "7 000 FCFA",
    period: "par mois (~11 €)",
    tagline: "Pour les organisateurs réguliers d'événements, créateurs et PME en croissance.",
    ctaText: "Passer au plan Pro",
    ctaVariant: "dark",
    features: [
      "Liens courts ILLIMITÉS",
      "QR codes dynamiques ILLIMITÉS",
      "Formulaires ILLIMITÉS",
      "200 fichiers (max 500 Mo / fichier)",
      "Rétention des fichiers 90 jours",
      "Historique complet + Export CSV",
      "Personnalisation du logo sur QR",
      "Pages de téléchargement personnalisées",
    ],
  },
  {
    name: "Business",
    price: "20 000 FCFA",
    period: "par mois (~30 €)",
    tagline: "Pour les agences, associations d'envergure, écoles et structures exigeantes.",
    ctaText: "Découvrir Business",
    ctaVariant: "outline",
    features: [
      "Tout ce qui est dans le plan Pro",
      "3 sièges utilisateurs inclus",
      "Fichiers jusqu'à 1 Go par envoi",
      "Rétention fichiers prolongée",
      "Domaine personnalisé inclus",
      "Statistiques avancées & Export multi-comptes",
      "Support dédié & Onboarding personnalisé",
    ],
  },
];

export function PricingSection() {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#080B12] relative overflow-hidden text-[#F5F7FA]">
      {/* Ambient subtle glow matching the site aesthetic */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-neon-lime/10 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal direction="up" duration={0.7}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-neon-lime text-[11px] font-semibold uppercase tracking-widest mb-4">
              Tarifs clairs en FCFA
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold tracking-tight text-[#F5F7FA] leading-tight">
              Des tarifs adaptés, sans engagement.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#94A3B8]">
              Commencez gratuitement. Évoluez au rythme de votre activité.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const isHovered = hoveredPlan === plan.name;
            return (
              <MotionReveal key={plan.name} delay={index * 0.1} direction="up">
                <div
                  onMouseEnter={() => setHoveredPlan(plan.name)}
                  onMouseLeave={() => setHoveredPlan(null)}
                  className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 h-full ${
                    plan.popular
                      ? `bg-[#0D1320] border-2 border-neon-lime shadow-[0_0_35px_var(--color-neon-lime)]/20 ${isHovered ? "-translate-y-2 scale-[1.03]" : "scale-[1.01]"}`
                      : `bg-[#0D1320] border ${isHovered ? "border-[#344158] -translate-y-2 shadow-xl shadow-black/40" : "border-[#263247]"}`
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-neon-lime text-obsidian text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      Le plus populaire
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-heading font-bold text-[#F5F7FA]">{plan.name}</h3>
                    </div>

                    <div className="mb-4">
                      <span className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FA]">
                        {plan.price}
                      </span>
                      <span className="text-xs text-[#64748B] block mt-1">
                        {plan.period}
                      </span>
                    </div>

                    <p className="text-xs text-[#94A3B8] mb-6 leading-relaxed">
                      {plan.tagline}
                    </p>

                    <div className="space-y-3 pt-4 border-t border-[#1B2535] text-xs">
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-neon-lime shrink-0 mt-0.5" />
                          <span className="text-[#94A3B8]">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#1B2535]">
                    <DotsMorphButton
                      href="/register"
                      fullWidth
                      size="sm"
                      variant={
                        plan.ctaVariant === "lime"
                          ? "primary"
                          : plan.ctaVariant === "dark"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {plan.ctaText}
                    </DotsMorphButton>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
