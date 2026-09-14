"use client";

import React from "react";
import { Navbar } from "@/components/marketing/Navbar";
import { PricingSection } from "@/components/marketing/PricingSection";
import { Footer } from "@/components/marketing/Footer";
import { HelpCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function PricingPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-[#080B12] text-[#F5F7FA]">
      <Navbar />
      <main className="flex-1">
        <PricingSection />

        {/* FAQ Section */}
        <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 border-t border-[#1B2535]">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-neon-lime text-[11px] font-semibold uppercase tracking-widest mb-4">
              {t.pricing.faqBadge}
            </span>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-[#F5F7FA] mt-2">
              {t.pricing.faqTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.pricing.faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-[#0D1320] border border-[#263247] hover:border-[#344158] transition-colors rounded-2xl p-6 space-y-2 shadow-sm"
              >
                <h3 className="font-heading font-semibold text-[#F5F7FA] text-sm flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-neon-lime shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
