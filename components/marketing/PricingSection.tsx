"use client";

import React, { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";
import { Check } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function PricingSection() {
  const { t } = useLanguage();
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const plans = [
    {
      key: "free",
      ...t.pricing.plans.free,
      popular: false,
      ctaVariant: "outline" as const,
    },
    {
      key: "starter",
      ...t.pricing.plans.starter,
      popular: true,
      ctaVariant: "lime" as const,
    },
    {
      key: "pro",
      ...t.pricing.plans.pro,
      popular: false,
      ctaVariant: "dark" as const,
    },
    {
      key: "business",
      ...t.pricing.plans.business,
      popular: false,
      ctaVariant: "outline" as const,
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#080B12] relative overflow-hidden text-[#F5F7FA]">
      {/* Ambient subtle glow matching the site aesthetic */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-neon-lime/10 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal direction="up" duration={0.7}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-neon-lime text-[11px] font-semibold uppercase tracking-widest mb-4">
              🎁 30 JOURS D'ESSAI GRATUIT SUR TOUS LES PLANS PAYANTS
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold tracking-tight text-[#F5F7FA] leading-tight">
              {t.pricing.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#94A3B8]">
              {t.pricing.subtitle} — Testez gratuitement n’importe quel plan pendant 30 jours, sans aucun risque.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const isHovered = hoveredPlan === plan.name;
            return (
              <MotionReveal key={plan.key} delay={index * 0.1} direction="up">
                <div
                  onMouseEnter={() => setHoveredPlan(plan.name)}
                  onMouseLeave={() => setHoveredPlan(null)}
                  className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 h-full ${
                    plan.popular
                      ? `bg-[#0D1320] border-2 border-neon-lime shadow-[0_0_35px_var(--color-neon-lime)]/20 ${
                          isHovered ? "-translate-y-2 scale-[1.03]" : "scale-[1.01]"
                        }`
                      : `bg-[#0D1320] border ${
                          isHovered
                            ? "border-[#344158] -translate-y-2 shadow-xl shadow-black/40"
                            : "border-[#263247]"
                        }`
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-neon-lime text-obsidian text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {t.pricing.popularBadge}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-heading font-bold text-[#F5F7FA]">
                        {plan.name}
                      </h3>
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

                  <div className="mt-8 pt-4">
                    <DotsMorphButton
                      href="/register"
                      size="md"
                      variant={
                        plan.ctaVariant === "lime"
                          ? "primary"
                          : plan.ctaVariant === "dark"
                          ? "secondary"
                          : "secondary"
                      }
                      className="w-full text-center"
                    >
                      {plan.cta}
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
