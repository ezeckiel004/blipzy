"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  Layers,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Smartphone,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function FormsProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Formulaires sans code ultra-rapides", desc: "Créez des questionnaires, sondages ou bons de commande en quelques minutes avec un rendu fluide et responsive." },
        { title: "Export Excel & CSV instantané", desc: "Téléchargez l'intégralité des réponses reçues en un seul clic pour alimenter votre comptabilité ou vos tableurs." },
        { title: "Pensé pour le commerce mobile", desc: "Collectez facilement le nom, le numéro WhatsApp, l'adresse de livraison et le choix des articles de vos clients." },
        { title: "Mode Examen disponible", desc: "Pour les enseignants et recruteurs, activez le module de surveillance anti-triche directement sur le formulaire." },
      ]
    : [
        { title: "No-Code High-Performance Builder", desc: "Construct survey questionnaires, lead capture or customer intake forms in minutes with zero coding required." },
        { title: "Instant CSV & Excel Exports", desc: "Download full submission rosters in structured CSV or formatted Excel files to feed internal databases and CRMs." },
        { title: "Optimized for Mobile Commerce", desc: "Streamline customer intake by capturing WhatsApp numbers, delivery details and product preferences cleanly." },
        { title: "Anti-Cheat Exam Mode Compatible", desc: "Activate automated window-blur monitoring and proctoring constraints whenever administering certified assessments." },
      ];

  const useCases = isFr
    ? [
        { title: "Boutiques en ligne & Vente WhatsApp", desc: "Formulaires de commande simples où les clients sélectionnent leurs articles et confirment leur adresse." },
        { title: "Inscriptions à des événements", desc: "Enregistrement rapide des participants avec confirmation immédiate et suivi des places disponibles." },
        { title: "Sondages de satisfaction client", desc: "Recueillez les avis de vos usagers après un achat ou une visite en restaurant grâce à un QR code sur table." },
      ]
    : [
        { title: "WhatsApp Direct Ordering", desc: "Replace messy back-and-forth chat exchanges with a single order form capturing delivery addresses and quantities." },
        { title: "Event Registration & Check-in", desc: "Register attendees efficiently with instant mobile confirmation and real-time attendance rosters." },
        { title: "Customer Feedback Surveys", desc: "Collect immediate reviews following store visits or restaurant dining via on-table QR code forms." },
      ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>{isFr ? "FORMULAIRES EN LIGNE" : "ONLINE FORMS"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Collectez des données. Exportez proprement." : "Collect information. Organize responses."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
              {isFr
                ? "Créez des formulaires de commande, sondages et questionnaires fluides. Centralisez toutes vos réponses au même endroit avec export Excel immédiat."
                : "Build responsive order forms, feedback surveys and candidate questionnaires. Collect and export all responses in one structured hub."}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{isFr ? "Créer un formulaire gratuit" : "Create Online Form Free"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROBLEM & SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le chaos des commandes manuscrites" : "The Disorganized WhatsApp Intake"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Des messages éparpillés et des erreurs de livraison" : "Scattered messages lead to lost orders"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Prendre des commandes ou des inscriptions par de simples messages vocaux ou textes conduit à des oublis d'adresses, des confusions de commandes et des heures perdues à recopier."
                  : "Collecting client addresses and preferences across messy voice notes and chat messages causes missing details, delayed shipping and tedious manual transcription."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution Blipzy" : "The Blipzy Solution"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Un formulaire net et un tableau de bord ordonné" : "Clean intake forms with instant Excel export"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Vos clients remplissent un formulaire clair en 30 secondes sur mobile. Vous recevez chaque soumission structurée avec nom, téléphone et choix, téléchargeable en Excel en 1 clic."
                  : "Customers complete a mobile-optimized form in 30 seconds. Every submission is cleanly structured and instantly exportable to Excel or CSV for seamless fulfillment."}
              </p>
            </div>
          </div>

          {/* BENEFITS */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Avantages de nos formulaires" : "Core Capabilities"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 flex items-center justify-center text-[#45B8F5] mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-white [html.light_&]:text-[#071426] mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* USE CASES */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Applications pratiques" : "Practical Use Cases"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {useCases.map((u, i) => (
                <div key={i} className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
                  <h3 className="text-base font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                    {u.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {u.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center max-w-xl mx-auto pt-8">
            <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
              {isFr ? "Créez votre premier formulaire en ligne" : "Build your online form today"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr ? "1 formulaire actif inclus dans le forfait Gratuit, et formulaires illimités dès le forfait Pro." : "1 active form included in the Free plan, with unlimited forms on Pro."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Commencer gratuitement" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
