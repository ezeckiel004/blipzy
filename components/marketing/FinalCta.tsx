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
    <section className="pt-10 sm:pt-14 pb-16 sm:pb-22 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl bg-gradient-to-b from-[#091830] to-[#071426] [html.light_&]:from-blue-50 [html.light_&]:to-white p-8 sm:p-14 lg:p-16 text-center border border-white/10 [html.light_&]:border-blue-200 shadow-[0_20px_70px_rgba(0,0,0,0.6)] [html.light_&]:shadow-xl overflow-hidden"
        >
          {/* Subtle Ambient Radial Glow with breathing motion */}
          <motion.div
            animate={{ opacity: [0.18, 0.32, 0.18], scale: [1, 1.08, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-[#2563EB]/25 blur-[120px] pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Prêt à simplifier votre façon de partager ?"
                : "Ready to simplify the way you share?"}
            </h2>

            {/* Description */}
            <p className="mt-4 text-[#94A3B8] [html.light_&]:text-[#475569] text-base sm:text-lg leading-relaxed">
              {isFr
                ? "Un seul espace pour créer, partager et collecter. Découvrez une manière plus intelligente de gérer vos ressources numériques."
                : "One space to create, share and collect. Discover a smarter way to manage your digital resources."}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.7)] transition-all active:scale-95 cursor-pointer"
              >
                <span>{isFr ? "Commencer" : "Get Started"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Supporting Line */}
            <p className="mt-6 text-xs sm:text-sm font-heading font-medium text-[#45B8F5] [html.light_&]:text-[#2563EB]">
              {isFr ? "Un seul lien. Plus de possibilités." : "One link. More possibilities."}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
