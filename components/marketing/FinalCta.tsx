"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export function FinalCta() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors border-t border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] bg-[#0F1424] [html.light_&]:bg-white p-10 sm:p-16 lg:p-20 text-center border border-[#26304A] [html.light_&]:border-[#C8D0DE] shadow-[0_20px_80px_rgba(0,0,0,0.4)] [html.light_&]:shadow-xl overflow-hidden"
        >
          {/* Subtle luminous background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#0070F3]/15 blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0070F3]/10 [html.light_&]:bg-blue-100 border border-[#0070F3]/30 [html.light_&]:border-blue-300 text-xs font-mono font-semibold text-[#0070F3] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isFr ? "// ACTIVATION DU SIGNAL" : "// SIGNAL ACTIVATION"}</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight">
              {isFr
                ? "Prêt à simplifier votre façon de partager ?"
                : "Ready to simplify the way you share?"}
            </h2>

            {/* Description */}
            <p className="mt-4 text-[#CBD3E1] [html.light_&]:text-[#2B3350] text-base sm:text-lg leading-relaxed font-sans max-w-xl">
              {isFr
                ? "Un seul espace pour créer, partager et collecter. Découvrez une manière plus intelligente de gérer vos ressources numériques."
                : "One space to create, share and collect. Discover a smarter, high-performance way to manage your digital touchpoints."}
            </p>

            {/* Concentric expanding wave rings radiating around the CTA button */}
            <div className="relative mt-12 mb-4 flex items-center justify-center">
              {/* Ring 1 */}
              <motion.div
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 0 }}
                className="absolute w-44 h-44 rounded-full border border-[#0070F3]/40 pointer-events-none"
              />
              {/* Ring 2 */}
              <motion.div
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
                className="absolute w-44 h-44 rounded-full border border-[#0070F3]/30 pointer-events-none"
              />
              {/* Ring 3 */}
              <motion.div
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 1.6 }}
                className="absolute w-44 h-44 rounded-full border border-[#3862F6]/25 pointer-events-none"
              />
              {/* Ring 4 */}
              <motion.div
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 2.4 }}
                className="absolute w-44 h-44 rounded-full border border-[#3862F6]/15 pointer-events-none"
              />

              {/* Main Button */}
              <Link
                href="/register"
                className="relative z-10 inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-[#0070F3] to-[#3862F6] hover:from-[#0060DF] hover:to-[#2B54E6] text-white font-heading font-bold text-base shadow-[0_0_35px_rgba(0,112,243,0.5)] hover:shadow-[0_0_50px_rgba(0,112,243,0.8)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{isFr ? "Commencer" : "Get Started"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Supporting Note */}
            <p className="mt-4 text-xs font-mono text-[#CBD3E1] [html.light_&]:text-[#5A6580]">
              {isFr ? "30 jours d'essai · Sans carte requise" : "30-day free trial · No credit card required"}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
