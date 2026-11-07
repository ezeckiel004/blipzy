"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { Building2, ArrowRight, BarChart3, Users, QrCode, Link2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function AgenciesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>{isFr ? "AGENCES DIGITALES" : "DIGITAL AGENCIES"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Gérez les flux de partage de tous vos clients."
                : "Manage digital sharing workflows for growing client needs."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Centralisez les liens de campagnes, les QR codes d'événements et les documents de marque de vos clients dans un environnement collaboratif Pro."
                : "Centralize campaign URLs, event QR assets and brand deliverables across client accounts within structured team workspaces."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le casse-tête de multiples abonnements" : "Subscription Sprawl"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Payer Bitly pour les liens, QR Tiger pour les QR codes et WeTransfer pour les livrables représente plus de 100$/mois par collaborateur sans tableau de bord central."
                  : "Paying separately for URL shorteners, dynamic QR services and file transfer platforms costs agencies hundreds in redundant monthly SaaS bills."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution BLIPZY" : "The BLIPZY Solution"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Un forfait Pro ou Business unique avec liens illimités, QR codes vectoriels SVG, partage de fichiers lourds jusqu'à 2 Go et analytique de conversion sur 90 jours."
                  : "A unified Pro or Business plan offering unlimited links, vector SVG exports, 2 GB file transfers, and 90-day conversion attribution for all campaigns."}
              </p>
            </div>
          </div>

          <div className="text-center pt-8">
            <Link
              href="https://blipzy-ecru.vercel.app/register?plan=pro"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Tester le forfait Pro 30 jours" : "Start 30-Day Pro Trial"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
