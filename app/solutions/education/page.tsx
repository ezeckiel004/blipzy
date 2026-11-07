"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { GraduationCap, ArrowRight, ShieldCheck, FileText, QrCode, ClipboardList } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function EducationPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{isFr ? "ÉDUCATION & UNIVERSITÉS" : "SCHOOLS & EDUCATORS"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Partagez vos cours et sécurisez vos évaluations."
                : "Share learning resources and run secure assessments."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Des supports pédagogiques lourds accessibles via QR codes aux formulaires d'inscriptions et évaluations surveillées avec le Mode Examen."
                : "Distribute course syllabi, collect student assignments, and conduct locked assessments with BLIPZY's integrated Exam Mode."}
            </p>
          </div>

          {/* Problem & BLIPZY Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Les contraintes académiques" : "Academic Bottlenecks"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Les plateformes universitaires traditionnelles sont complexes, les fichiers de cours volumineux bloquent sur WhatsApp, et les évaluations à distance manquent cruellement de garanties d'intégrité."
                  : "Legacy campus portals are difficult to navigate on mobile, syllabus files exceed chat attachment limits, and remote quizzes suffer from uncontrolled browser tab switching."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution BLIPZY" : "The BLIPZY Solution"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Un écosystème rapide : QR codes projetés en amphi pour télécharger les cours, formulaires réactifs pour les devoirs et Mode Examen avec verrouillage du plein écran pour des contrôles transparents."
                  : "A lightweight campus hub: dynamic QR codes projected in lecture halls, responsive form submissions for homework, and anti-cheating Exam Mode with fullscreen lockdown."}
              </p>
            </div>
          </div>

          {/* Use Cases */}
          <div className="space-y-4 mb-16">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-6">
              {isFr ? "Outils pensés pour le corps enseignant" : "Tailored for Faculty & Students"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <ShieldCheck className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Mode Examen Sécurisé" : "Proctored Exam Mode"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Détection de changement d'onglet, minuteur strict et verrouillage de session."
                    : "Enforce fullscreen, track tab-blur events, and set unalterable timers."}
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <QrCode className="w-6 h-6 text-[#2563EB] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "QR Codes pour Amphithéâtres" : "Lecture Hall QR Codes"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Affichez un QR sur vos diapositives pour distribuer instantanément vos polycopiés."
                    : "Display on slides for 300+ students to scan and download the PDF syllabus."}
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <ClipboardList className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Collecte des Travaux & Sondages" : "Paperless Submissions"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Récupérez les devoirs, présences et avis d'étudiants dans un tableur central."
                    : "Collect homework, attendance logs, and student feedback in one place."}
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-8">
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Créer un compte enseignant" : "Get Started for Education"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
