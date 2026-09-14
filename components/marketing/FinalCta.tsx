"use client";

import React from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";
import { useLanguage } from "@/lib/LanguageContext";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 bg-[#080B12] relative overflow-hidden border-t border-[#1B2535]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal direction="up" duration={0.8}>
          <div className="relative rounded-[32px] bg-[#0D1320] p-8 sm:p-14 lg:p-16 text-[#F5F7FA] text-center border border-[#263247] overflow-hidden shadow-2xl">
            {/* Subtle animated glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-neon-lime/10 blur-[110px] pointer-events-none animate-glow" />

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#111827] border border-[#263247] text-[11px] font-semibold uppercase tracking-widest text-neon-lime mb-6">
              {t.finalCta.badge}
            </span>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-[#F5F7FA] leading-tight max-w-3xl mx-auto">
              {t.finalCta.title1} <br />
              <span className="text-neon-lime">{t.finalCta.title2}</span>
            </h2>

            <p className="mt-4 text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {t.finalCta.subtitle}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <DotsMorphButton
                href="/register"
                size="lg"
                variant="primary"
                className="w-full sm:w-auto"
              >
                {t.finalCta.ctaPrimary}
              </DotsMorphButton>
              <DotsMorphButton
                href="/pricing"
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {t.finalCta.ctaSecondary}
              </DotsMorphButton>
            </div>

            <p className="mt-6 text-xs text-[#64748B]">
              {t.finalCta.guarantee}
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
