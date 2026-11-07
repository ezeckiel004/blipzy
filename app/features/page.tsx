"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { FeaturesPillars } from "@/components/marketing/FeaturesPillars";
import { WorkflowSection } from "@/components/marketing/WorkflowSection";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  Link2,
  QrCode,
  FileUp,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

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
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#0F172A]">
      <NeonWavesBackground />

      <Navbar />

      <main className="flex-1">
        {/* Features Hero */}
        <section className="pt-16 sm:pt-24 pb-14 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0066FF]/10 [html.light_&]:bg-blue-50 border border-[#0066FF]/30 [html.light_&]:border-blue-200 text-xs font-semibold text-[#38BDF8] [html.light_&]:text-[#0284C7] mb-6">
            <Zap className="w-3.5 h-3.5 text-[#00D2FF]" />
            <span>{isFr ? "Spécifications & Capacités" : "Capabilities & Specs"}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-tight">
            {isFr ? (
              <>
                Chaque outil a été conçu <br />
                <span className="text-[#64748B]">pour remplacer une facture.</span>
              </>
            ) : (
              <>
                Engineered to replace <br />
                <span className="text-[#64748B]">multiple software subscriptions.</span>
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
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white text-sm font-semibold shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all"
            >
              <span>{isFr ? "Démarrer l'essai 30 jours gratuit" : "Start 30-day free trial"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Pillars Bento Grid */}
        <FeaturesPillars />

        {/* Comparison Matrix Table */}
        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 [html.light_&]:border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-white [html.light_&]:text-[#0F172A]">
              {isFr ? "Pourquoi choisir Blipzy ?" : "Why switch to Blipzy?"}
            </h2>
            <p className="mt-3 text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
              {isFr
                ? "Comparez la valeur d'une plateforme unifiée face aux services cloisonnés vendus en dollars."
                : "Compare a unified platform versus fragmented tools priced in foreign currencies."}
            </p>
          </div>

          <div className="rounded-3xl bg-[#070D1B]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 overflow-hidden shadow-xl [html.light_&]:shadow-md">
            <div className="grid grid-cols-12 bg-[#0A1224] [html.light_&]:bg-slate-50 p-4 text-xs font-mono uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-slate-600 border-b border-white/5 [html.light_&]:border-slate-200">
              <div className="col-span-6">{isFr ? "Fonctionnalité" : "Capability"}</div>
              <div className="col-span-3 text-[#38BDF8] [html.light_&]:text-[#0066FF] font-bold">Blipzy</div>
              <div className="col-span-3 text-[#64748B]">{isFr ? "Outils Séparés" : "Separate Tools"}</div>
            </div>

            <div className="divide-y divide-white/5 [html.light_&]:divide-slate-200 text-xs sm:text-sm">
              {comparisonRows.map((row, i) => (
                <div key={i} className="grid grid-cols-12 p-4 sm:p-5 items-center hover:bg-white/[0.02] [html.light_&:hover]:bg-slate-50 transition-colors">
                  <div className="col-span-6 font-medium text-white [html.light_&]:text-[#0F172A] pr-2">{row.feature}</div>
                  <div className="col-span-3 text-emerald-400 [html.light_&]:text-emerald-600 font-semibold flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{row.blipzy}</span>
                  </div>
                  <div className="col-span-3 text-[#64748B] text-xs font-mono">{row.others}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WorkflowSection />
      </main>

      <Footer />
    </div>
  );
}

export default function FeaturesPage() {
  return <FeaturesPageContent />;
}
