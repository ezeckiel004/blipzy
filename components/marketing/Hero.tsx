"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";
import {
  FormInput,
  FileText,
  QrCode,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-12 sm:pt-16 md:pt-20 pb-20 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Minimal Category Tag */}
        <MotionReveal delay={0.05} direction="down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-badge-ping" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
              {t.hero.badge}
            </span>
          </div>
        </MotionReveal>

        {/* Display headline in Sora */}
        <MotionReveal delay={0.15} direction="up" duration={0.8}>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-[#F5F7FA] leading-[1.05] max-w-5xl mx-auto">
            {t.hero.headline_1}
            <br />
            <span className="text-[#94A3B8]">
              {t.hero.headline_2.replace(/\.$/, "")}
              <span className="text-neon-lime">.</span>
            </span>
          </h1>
        </MotionReveal>

        {/* Subtitle */}
        <MotionReveal delay={0.25} direction="up" duration={0.8}>
          <p className="mt-6 sm:mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto font-normal leading-relaxed">
            {t.hero.subtitle}
          </p>
        </MotionReveal>

        {/* Hero CTA Group */}
        <MotionReveal delay={0.35} direction="up">
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <DotsMorphButton
              href="/register"
              size="lg"
              variant="primary"
              className="w-full sm:w-auto"
            >
              {t.hero.ctaPrimary}
            </DotsMorphButton>
            <DotsMorphButton
              href="/features"
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {t.hero.ctaSecondary}
            </DotsMorphButton>
          </div>
        </MotionReveal>

        {/* Benefits Micro-bar */}
        <MotionReveal delay={0.45} direction="none">
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> {t.hero.benefit1}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> {t.hero.benefit2}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> {t.hero.benefit3}
            </span>
          </div>
        </MotionReveal>

        {/* Realistic Dark SaaS Mockup with live animation */}
        <MotionReveal delay={0.4} direction="up" duration={0.9}>
          <div className="mt-14 sm:mt-20 relative max-w-5xl mx-auto">
            {/* Card Mockup Frame */}
            <div className="relative mx-auto rounded-2xl sm:rounded-3xl bg-[#0D1320] p-3 sm:p-5 shadow-2xl border border-[#263247] text-left overflow-hidden">
              {/* Mockup Topbar */}
              <div className="flex items-center justify-between border-b border-[#1B2535] pb-3 mb-6 px-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/80" />
                  <div className="ml-3 hidden sm:flex items-center gap-2 px-2 py-0.5 rounded-md bg-[#111827] border border-[#263247]">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <Image
                        src="/blipzy-icon.png"
                        alt="Blipzy"
                        width={16}
                        height={16}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-xs font-mono text-[#64748B]">
                      blipzy.com/app/dashboard
                    </span>
                  </div>
                  <span className="sm:hidden ml-3 text-xs font-mono text-[#64748B]">
                    blipzy.com
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-neon-lime/10 text-neon-lime border border-neon-lime/20 text-[11px] font-semibold">
                    {t.hero.mockupProPlan}
                  </span>
                </div>
              </div>

              {/* Dashboard Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-2 sm:p-4">
                {/* Left Column: Metrics & Traffic */}
                <div className="md:col-span-4 space-y-4">
                  <div className="bg-[#111827] rounded-2xl p-4 border border-[#263247] hover:border-[#344158] transition-colors">
                    <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
                      {t.hero.mockupTotalInteractions}
                    </p>
                    <p className="font-heading text-3xl font-bold text-[#F5F7FA] mt-1">28,490</p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#22C55E]">
                      <span className="px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20">
                        {t.hero.mockupMonthlyGrowth}
                      </span>
                    </div>
                  </div>

                  {/* Card: Traffic Sources with animated progress bars */}
                  <div className="bg-[#111827] rounded-2xl p-4 border border-[#263247] hover:border-[#344158] transition-colors">
                    <p className="text-xs font-bold text-[#F5F7FA] mb-3 flex items-center justify-between">
                      {t.hero.mockupTrafficSources}
                      <span className="text-[10px] text-[#64748B]">{t.hero.mockupLive}</span>
                    </p>
                    <div className="space-y-3 text-xs">
                      <div>
                        <div className="flex justify-between text-[#94A3B8] mb-1">
                          <span>WhatsApp</span>
                          <span className="font-semibold text-neon-lime">58%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#172033] overflow-hidden">
                          <div className="h-full bg-neon-lime rounded-full w-[58%] transition-all duration-1000" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[#94A3B8] mb-1">
                          <span>{t.hero.mockupQrScans}</span>
                          <span className="font-semibold text-[#8B5CF6]">28%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#172033] overflow-hidden">
                          <div className="h-full bg-[#8B5CF6] rounded-full w-[28%] transition-all duration-1000" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[#94A3B8] mb-1">
                          <span>{t.hero.mockupDirect}</span>
                          <span className="font-semibold text-[#38BDF8]">14%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#172033] overflow-hidden">
                          <div className="h-full bg-[#38BDF8] rounded-full w-[14%] transition-all duration-1000" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center: Live Mobile Device Mockup with continuous CSS floating */}
                <div className="md:col-span-4 flex items-center justify-center">
                  <div className="animate-float w-[260px] sm:w-[280px] bg-[#080B12] rounded-[36px] p-3 border-2 border-[#263247] shadow-2xl relative transition-transform">
                    {/* Notch */}
                    <div className="w-20 h-3.5 bg-[#111827] rounded-full mx-auto mb-3 border border-[#1B2535]" />

                    {/* Phone Screen */}
                    <div className="bg-[#0D1320] rounded-[28px] p-4 text-[#F5F7FA] min-h-[380px] flex flex-col justify-between border border-[#1B2535]">
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-[#111827] border border-[#263247] mx-auto flex items-center justify-center text-neon-lime font-heading font-black text-xl mb-3 shadow-md">
                          B
                        </div>
                        <h4 className="text-center font-heading font-bold text-sm text-[#F5F7FA]">
                          {t.hero.mockupDemoEvent}
                        </h4>
                        <p className="text-center text-[11px] text-[#64748B] mb-4 font-mono">
                          blipzy.com/afrobeat26
                        </p>

                        {/* Interactive auto-cycling buttons */}
                        <div className="space-y-2">
                          <div
                            onClick={() => setActiveTab(0)}
                            className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between cursor-pointer transition-all duration-300 ${
                              activeTab === 0
                                ? "bg-[#172033] border-neon-lime translate-x-1 shadow-sm"
                                : "bg-[#111827] border-[#263247] hover:border-[#344158]"
                            }`}
                          >
                            <span className="flex items-center gap-2 text-[#F5F7FA]">
                              <FormInput className="w-3.5 h-3.5 text-neon-lime" /> {t.hero.mockupTabRegister}
                            </span>
                            <span className="text-[10px] text-[#22C55E]">{t.hero.mockupStatusOpen}</span>
                          </div>
                          <div
                            onClick={() => setActiveTab(1)}
                            className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between cursor-pointer transition-all duration-300 ${
                              activeTab === 1
                                ? "bg-[#172033] border-[#8B5CF6] translate-x-1 shadow-sm"
                                : "bg-[#111827] border-[#263247] hover:border-[#344158]"
                            }`}
                          >
                            <span className="flex items-center gap-2 text-[#F5F7FA]">
                              <FileText className="w-3.5 h-3.5 text-[#8B5CF6]" /> {t.hero.mockupTabPdf}
                            </span>
                            <span className="text-[10px] text-[#64748B]">12 Mo</span>
                          </div>
                          <div
                            onClick={() => setActiveTab(2)}
                            className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between cursor-pointer transition-all duration-300 ${
                              activeTab === 2
                                ? "bg-[#172033] border-[#38BDF8] translate-x-1 shadow-sm"
                                : "bg-[#111827] border-[#263247] hover:border-[#344158]"
                            }`}
                          >
                            <span className="flex items-center gap-2 text-[#F5F7FA]">
                              <QrCode className="w-3.5 h-3.5 text-[#38BDF8]" /> {t.hero.mockupTabBadge}
                            </span>
                            <span className="text-[10px] text-[#22C55E] font-semibold">{t.hero.mockupStatusActive}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#1B2535] text-center">
                        <span className="text-[10px] text-[#64748B]">
                          {t.hero.mockupPoweredBy} <strong className="text-[#94A3B8]">Blipzy</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Live QR Code & Quick actions */}
                <div className="md:col-span-4 space-y-4">
                  <div className="bg-[#111827] rounded-2xl p-4 border border-[#263247] hover:border-[#344158] transition-colors flex flex-col items-center text-center">
                    <div className="p-3 bg-white rounded-xl shadow-md mb-3 hover:scale-105 transition-transform">
                      {/* Simulated SVG QR */}
                      <div className="w-20 h-20 bg-[#080B12] rounded-lg p-1.5 flex flex-col justify-between">
                        <div className="flex justify-between">
                          <div className="w-5 h-5 border-2 border-neon-lime p-0.5">
                            <div className="w-full h-full bg-neon-lime" />
                          </div>
                          <div className="w-5 h-5 border-2 border-neon-lime p-0.5">
                            <div className="w-full h-full bg-neon-lime" />
                          </div>
                        </div>
                        <div className="text-[7px] font-mono text-center text-white font-bold tracking-wider">
                          BLIPZY
                        </div>
                        <div className="flex justify-between">
                          <div className="w-5 h-5 border-2 border-neon-lime p-0.5">
                            <div className="w-full h-full bg-neon-lime" />
                          </div>
                          <div className="w-2.5 h-2.5 bg-white" />
                        </div>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-[#F5F7FA]">{t.hero.mockupDynamicQr}</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {t.hero.mockupDynamicQrDesc}
                    </p>
                    <div className="mt-3">
                      <DotsMorphButton
                        href="/register"
                        size="sm"
                        variant="secondary"
                        className="text-[11px] px-3.5 py-1.5"
                      >
                        {t.hero.mockupDownloadQr}
                      </DotsMorphButton>
                    </div>
                  </div>

                  <div className="bg-[#111827] rounded-2xl p-4 border border-[#263247] hover:border-[#344158] transition-colors">
                    <div className="flex items-center gap-2 text-[#F5F7FA] font-semibold text-xs mb-1">
                      <Zap className="w-3.5 h-3.5 text-neon-lime" />
                      {t.hero.mockupExpressCreate}
                    </div>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      {t.hero.mockupExpressCreateDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
