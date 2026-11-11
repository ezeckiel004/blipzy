"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { CoreCapabilitiesAsymmetric } from "@/components/marketing/CoreCapabilitiesAsymmetric";
import { ProductShowcaseInteractive } from "@/components/marketing/ProductShowcaseInteractive";
import { TrustCredibilitySection } from "@/components/marketing/TrustCredibilitySection";
import { InteractiveWorkflowSection } from "@/components/marketing/InteractiveWorkflowSection";
import {
  Link2,
  QrCode,
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

function FeaturesPageContent() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const comparisonRows = [
    {
      feature: isFr ? "Liens courts de marque & statistiques" : "Branded short links & stats",
      blipzy: isFr ? "Inclus (illimité dès Pro)" : "Included (unlimited on Pro)",
      others: isFr ? "35$/mois chez Bitly" : "$35/mo on Bitly",
    },
    {
      feature: isFr ? "QR Codes dynamiques modifiables à vie" : "Dynamic physical QR codes",
      blipzy: isFr ? "Inclus (export vectoriel SVG)" : "Included (SVG export)",
      others: isFr ? "15$/mois chez QR Tiger" : "$15/mo on QR Tiger",
    },
    {
      feature: isFr ? "Partage de fichiers volumineux sécurisé" : "Large file delivery with password",
      blipzy: isFr ? "Jusqu'à 2 Go sans compression" : "Up to 2 GB lossless",
      others: isFr ? "12$/mois chez WeTransfer" : "$12/mo on WeTransfer",
    },
    {
      feature: isFr ? "Formulaires en ligne & Mode Examen anti-triche" : "Forms with anti-cheat monitoring",
      blipzy: isFr ? "Inclus avec export Excel direct" : "Included with Excel export",
      others: isFr ? "29$/mois chez Typeform" : "$29/mo on Typeform",
    },
    {
      feature: isFr ? "Paiements locaux Mobile Money (XOF)" : "Local Mobile Money (MTN, Moov, Wave)",
      blipzy: isFr ? "Natif en Franc CFA (XOF)" : "Native Mobile Money support",
      others: isFr ? "Non supporté (Carte US uniquement)" : "Unsupported (US Cards only)",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />

      <Navbar />

      <main className="flex-1">
        {/* Features Hero */}
        <section className="pt-16 sm:pt-24 pb-14 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            animate="visible"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-6">
              <Zap className="w-3.5 h-3.5" />
              <span>{isFr ? "SPÉCIFICATIONS & CAPACITÉS" : "CAPABILITIES & SPECS"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? (
                <>
                  Chaque outil a été conçu <br />
                  <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                    pour remplacer une facture.
                  </span>
                </>
              ) : (
                <>
                  Engineered to replace <br />
                  <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                    multiple software subscriptions.
                  </span>
                </>
              )}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] max-w-2xl mx-auto leading-relaxed">
              {isFr
                ? "Découvrez en détail comment nos 4 modules répondent exactement aux besoins des créateurs, commerçants et entreprises sur le web et sur le terrain."
                : "Explore how our 4 integrated pillars eliminate fragmented tooling for merchants, educators and online brands."}
            </p>

            <div className="mt-8 flex justify-center gap-3">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.45)] transition-all active:scale-95"
              >
                <span>{isFr ? "Démarrer l'essai 30 jours gratuit" : "Start 30-day free trial"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Interactive Product Showcase Playground */}
        <ProductShowcaseInteractive />

        {/* Pillars Bento Grid */}
        <CoreCapabilitiesAsymmetric />

        {/* Comparison Matrix Table */}
        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 [html.light_&]:border-slate-200">
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-white [html.light_&]:text-[#071426]">
              {isFr ? "Pourquoi choisir Blipzy ?" : "Why switch to Blipzy?"}
            </h2>
            <p className="mt-3 text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
              {isFr
                ? "Comparez la valeur d'une plateforme unifiée face aux services cloisonnés vendus en devises étrangères."
                : "Compare a unified platform versus fragmented tools priced in foreign currencies."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 overflow-hidden shadow-2xl [html.light_&]:shadow-md"
          >
            <div className="grid grid-cols-12 bg-[#050E1B] [html.light_&]:bg-slate-50 p-4 text-xs font-mono uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-slate-600 border-b border-white/5 [html.light_&]:border-slate-200">
              <div className="col-span-6">{isFr ? "Fonctionnalité" : "Capability"}</div>
              <div className="col-span-3 text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold">Blipzy</div>
              <div className="col-span-3 text-[#64748B]">{isFr ? "Outils Séparés" : "Separate Tools"}</div>
            </div>

            <div className="divide-y divide-white/5 [html.light_&]:divide-slate-200 text-xs sm:text-sm">
              {comparisonRows.map((row, i) => (
                <div key={i} className="grid grid-cols-12 p-4 sm:p-5 items-center hover:bg-white/[0.02] [html.light_&:hover]:bg-slate-50 transition-colors">
                  <div className="col-span-6 font-medium text-white [html.light_&]:text-[#071426] pr-2">{row.feature}</div>
                  <div className="col-span-3 text-emerald-400 [html.light_&]:text-emerald-600 font-semibold flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{row.blipzy}</span>
                  </div>
                  <div className="col-span-3 text-[#64748B] text-xs font-mono">{row.others}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Electric Blue Trust Credibility Section */}
        <TrustCredibilitySection />

        {/* Interactive 4-Stage Workflow */}
        <InteractiveWorkflowSection />
      </main>

      <Footer />
    </div>
  );
}

export default function FeaturesPage() {
  return <FeaturesPageContent />;
}
