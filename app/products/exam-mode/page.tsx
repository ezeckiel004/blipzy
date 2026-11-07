"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Eye,
  GraduationCap,
  Sparkles,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ExamModeProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Détection des changements d'onglet", desc: "Le système détecte instantanément quand un candidat quitte la fenêtre d'examen pour aller chercher des réponses sur Google ou ChatGPT." },
        { title: "Seuil d'alertes & soumission forcée", desc: "Définissez une limite (ex: 3 alertes). Si l'élève récidive, le test est immédiatement verrouillé et soumis d'office." },
        { title: "Verrouillage du copier-coller & clic droit", desc: "Empêchez l'exportation des énoncés et l'import de corrigés externes pendant toute la durée de l'épreuve." },
        { title: "Journal d'audit horodaté pour l'examinateur", desc: "Consultez le relevé précis des secondes d'absence et des infractions pour chaque candidat lors de l'export des notes." },
      ]
    : [
        { title: "Tab-Switch & Window-Blur Tracking", desc: "The platform immediately logs whenever a candidate unfocuses the exam browser tab to consult search engines or AI assistants." },
        { title: "Configurable Penalty Thresholds", desc: "Set warning allowances (e.g. 3 alerts). If repeated, the exam automatically locks and forces submission." },
        { title: "Copy-Paste & Context Menu Prevention", desc: "Prevent copying question texts to external clipboards or pasting unauthorized answers into input areas." },
        { title: "Auditable Proctoring Timestamp Logs", desc: "Review exact timestamps and infraction details alongside candidate grade rosters during evaluation." },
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
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isFr ? "FONCTIONNALITÉ FORFAITS PRO & BUSINESS" : "AVAILABLE ON PRO & BUSINESS PLANS"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Mode Examen anti-triche certifié." : "Anti-Cheat Certified Exam Mode."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
              {isFr
                ? "Garantissez l'intégrité de vos évaluations en ligne, concours de recrutement et certifications. Détectez les sorties d'écran et bloquez les fraudes sans installer de logiciel lourd."
                : "Ensure academic integrity during remote testing, recruitment assessments and certifications with automated tab-switch tracking and copy-paste prevention."}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="https://blipzy-ecru.vercel.app/register?plan=pro"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{isFr ? "Tester le forfait Pro 30 jours" : "Start Pro 30-Day Free Trial"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROBLEM & SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "La tricherie lors des tests à distance" : "The Remote Cheating Dilemma"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Google et ChatGPT faussent les résultats" : "AI search and tab-switching corrupt scores"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Sur un formulaire ordinaire (Google Forms, Typeform), rien n'empêche un candidat d'ouvrir un nouvel onglet, de copier la question et de coller la réponse générée par une IA."
                  : "On standard form tools, nothing stops candidates from opening secondary tabs, pasting prompts into ChatGPT and cheating without leaving any trace for the instructor."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La surveillance Blipzy" : "The Blipzy Surveillance Protocol"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Surveillance active sans plugin ni extension" : "Browser-native proctoring with zero downloads"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Activez l'option en 1 clic. L'élève compose dans son navigateur habituel. Toute sortie d'écran déclenche un avertissement immédiat et consigne l'infraction dans votre rapport final."
                  : "Activate Exam Mode with one switch. Students take tests in their standard browser. Every tab exit triggers instant visual warnings and logs violation events automatically."}
              </p>
            </div>
          </div>

          {/* BENEFITS */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Mécanismes de protection" : "Security & Integrity Pillars"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
                    <ShieldCheck className="w-5 h-5" />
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

          {/* CTA */}
          <div className="text-center max-w-xl mx-auto pt-8">
            <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
              {isFr ? "Disponible sur les forfaits Pro et Business" : "Available on Pro and Business Tiers"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr ? "Testez le mode examen gratuitement pendant 30 jours sans risque." : "Try exam proctoring free for 30 days without long-term commitment."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register?plan=pro"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Démarrer l'essai Pro 30 jours" : "Start Pro 30-Day Trial"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
