"use client";

import React, { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  Link2,
  QrCode,
  FileUp,
  FormInput,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function FeaturesPillars() {
  const { t } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const fp = t.featuresPillars;

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#0D1320] border-t border-[#1B2535]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <MotionReveal direction="up" duration={0.7}>
          <div className="max-w-3xl mb-14 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#111827] border border-[#263247] text-neon-lime text-[11px] font-semibold uppercase tracking-widest mb-4">
              {fp.badge}
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-[#F5F7FA] leading-tight">
              {fp.title} <br />
              <span className="text-[#64748B]">{fp.titleHighlight}</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#94A3B8] font-normal">
              {fp.subtitle}
            </p>
          </div>
        </MotionReveal>

        {/* 4 Pillars Grid with Staggered Scroll Reveals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Short Links */}
          <MotionReveal delay={0.1} direction="up">
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative bg-[#111827] rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between h-full ${
                hoveredCard === 1
                  ? "border-neon-lime/50 -translate-y-2 shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  : "border-[#263247] hover:border-[#344158]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-center text-neon-lime mb-6 group-hover:scale-110 group-hover:border-neon-lime/40 transition-all duration-300">
                  <Link2 className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {fp.card1Badge}
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1 mb-3">
                  {fp.card1Title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {fp.card1Desc}
                </p>

                {/* Visual preview box */}
                <div className="bg-[#0D1320] rounded-2xl p-4 border border-[#1B2535] space-y-2 group-hover:border-[#263247] transition-colors">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#64748B] font-mono truncate max-w-[200px]">https://docs.google.com/forms/d/e/1FAIpQL...</span>
                    <span className="text-[#EF4444] text-[11px] font-semibold">{fp.card1LongUrl}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs bg-[#111827] p-2.5 rounded-xl border border-[#263247]">
                    <span className="text-[#F5F7FA] font-mono font-semibold">blipzy.com/promo-launch</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-[10px] font-semibold">
                      {fp.card1Ready}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1B2535] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {fp.card1Footer}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-[#F5F7FA] group-hover:text-neon-lime transition-colors">
                  {fp.learnMore} <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1.5" />
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Card 2: Dynamic QR Codes */}
          <MotionReveal delay={0.2} direction="up">
            <div
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative bg-[#111827] rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between h-full ${
                hoveredCard === 2
                  ? "border-neon-lime/50 -translate-y-2 shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  : "border-[#263247] hover:border-[#344158]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-center text-neon-lime mb-6 group-hover:scale-110 group-hover:border-neon-lime/40 transition-all duration-300">
                  <QrCode className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {fp.card2Badge}
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1 mb-3">
                  {fp.card2Title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {fp.card2Desc}
                </p>

                {/* Visual preview box */}
                <div className="bg-[#0D1320] rounded-2xl p-4 border border-[#1B2535] flex items-center gap-4 group-hover:border-[#263247] transition-colors">
                  <div className="w-14 h-14 bg-[#111827] border border-[#263247] rounded-xl p-1.5 flex flex-col justify-between shrink-0 group-hover:scale-105 transition-transform">
                    <div className="flex justify-between">
                      <div className="w-3 h-3 bg-neon-lime" />
                      <div className="w-3 h-3 bg-neon-lime" />
                    </div>
                    <div className="flex justify-between">
                      <div className="w-3 h-3 bg-neon-lime" />
                      <div className="w-1.5 h-1.5 bg-[#F5F7FA]" />
                    </div>
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="font-semibold text-[#F5F7FA]">{fp.card2DemoName}</p>
                    <p className="text-[#64748B] font-mono">blipzy.com/menu-midi</p>
                    <p className="text-[#22C55E] text-[11px] font-medium">
                      {fp.card2DemoSub}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1B2535] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {fp.card2Footer}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-[#F5F7FA] group-hover:text-neon-lime transition-colors">
                  {fp.learnMore} <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1.5" />
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Card 3: File Sharing */}
          <MotionReveal delay={0.15} direction="up">
            <div
              onMouseEnter={() => setHoveredCard(3)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative bg-[#111827] rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between h-full ${
                hoveredCard === 3
                  ? "border-neon-lime/50 -translate-y-2 shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  : "border-[#263247] hover:border-[#344158]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-center text-neon-lime mb-6 group-hover:scale-110 group-hover:border-neon-lime/40 transition-all duration-300">
                  <FileUp className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {fp.card3Badge}
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1 mb-3">
                  {fp.card3Title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {fp.card3Desc}
                </p>

                {/* Visual preview box */}
                <div className="bg-[#0D1320] rounded-2xl p-4 border border-[#1B2535] flex items-center justify-between text-xs group-hover:border-[#263247] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#111827] border border-[#263247] text-neon-lime flex items-center justify-center font-bold">
                      PDF
                    </div>
                    <div>
                      <p className="font-semibold text-[#F5F7FA]">{fp.card3DemoName}</p>
                      <p className="text-[#64748B]">{fp.card3DemoSub}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#172033] border border-[#263247] font-medium text-[#94A3B8]">
                    {fp.card3Protected}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1B2535] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {fp.card3Footer}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-[#F5F7FA] group-hover:text-neon-lime transition-colors">
                  {fp.learnMore} <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1.5" />
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Card 4: Online Forms */}
          <MotionReveal delay={0.25} direction="up">
            <div
              onMouseEnter={() => setHoveredCard(4)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative bg-[#111827] rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between h-full ${
                hoveredCard === 4
                  ? "border-neon-lime/50 -translate-y-2 shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  : "border-[#263247] hover:border-[#344158]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-center text-neon-lime mb-6 group-hover:scale-110 group-hover:border-neon-lime/40 transition-all duration-300">
                  <FormInput className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {fp.card4Badge}
                </span>
                <h3 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1 mb-3">
                  {fp.card4Title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {fp.card4Desc}
                </p>

                {/* Visual preview box */}
                <div className="bg-[#0D1320] rounded-2xl p-4 border border-[#1B2535] space-y-2 text-xs group-hover:border-[#263247] transition-colors">
                  <div className="flex items-center justify-between bg-[#111827] p-2.5 rounded-xl border border-[#263247]">
                    <span className="font-medium text-[#F5F7FA]">{fp.card4DemoField1}</span>
                    <span className="text-[#64748B]">{fp.card4DemoType1}</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#111827] p-2.5 rounded-xl border border-[#263247]">
                    <span className="font-medium text-[#F5F7FA]">{fp.card4DemoField2}</span>
                    <span className="text-[#64748B] font-mono">+229 / +225...</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1B2535] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {fp.card4Footer}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-[#F5F7FA] group-hover:text-neon-lime transition-colors">
                  {fp.learnMore} <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1.5" />
                </span>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
