"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { FileText, ArrowRight, QrCode, MessageCircle, ShieldCheck, HardDrive, ClipboardList, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function GuidesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [selectedGuideIndex, setSelectedGuideIndex] = useState(0);

  const guides = [
    {
      id: "dynamic-qr",
      icon: QrCode,
      category: isFr ? "QR Codes" : "QR Codes",
      readTime: "4 min",
      title: isFr
        ? "Créer et modifier un QR Code Dynamique sans réimprimer vos affiches"
        : "How to Create Dynamic QR Codes You Can Update After Printing",
      summary: isFr
        ? "Apprenez à générer un QR code professionnel, personnaliser ses couleurs et mettre à jour l'URL cible à tout moment."
        : "Step-by-step walkthrough to design custom branded QR codes and update their destination anytime without reprinting physical posters.",
      steps: [
        {
          title: isFr ? "1. Choisir le type de ressource" : "1. Choose Resource Destination",
          desc: isFr
            ? "Connectez-vous à votre tableau de bord BLIPZY et cliquez sur 'Nouveau QR Code'. Sélectionnez l'URL de votre site, un PDF hébergé ou un formulaire."
            : "Log in to your BLIPZY dashboard and click 'Create QR Code'. Select your target URL, hosted PDF, or custom form.",
        },
        {
          title: isFr ? "2. Personnaliser le style & les couleurs" : "2. Customize Style & Palette",
          desc: isFr
            ? "Choisissez la forme des yeux du QR, intégrez votre logo de marque et appliquez votre palette de couleurs officielle (#2563EB)."
            : "Pick eye shapes, embed your company logo in the center, and match your brand colors with high contrast for quick camera reads.",
        },
        {
          title: isFr ? "3. Télécharger en vectoriel SVG ou PNG" : "3. Export in Vector SVG or PNG",
          desc: isFr
            ? "Pour l'impression sur bâche ou carte de visite, téléchargez en SVG vectoriel pour garantir une netteté parfaite à n'importe quelle taille."
            : "Download the vector SVG file for physical printing banners or packaging to prevent pixelation at any scale.",
        },
        {
          title: isFr ? "4. Mettre à jour l'URL sans réimprimer" : "4. Update Destination Anytime",
          desc: isFr
            ? "Lorsque votre offre change, modifiez simplement l'URL dans le tableau de bord : le QR physique continue de fonctionner instantanément."
            : "When your campaign ends, simply update the destination URL in your dashboard. The printed QR redirects seamlessly.",
        },
      ],
    },
    {
      id: "whatsapp-marketing",
      icon: MessageCircle,
      category: isFr ? "WhatsApp Business" : "WhatsApp Business",
      readTime: "3 min",
      title: isFr
        ? "Optimiser vos ventes WhatsApp avec des liens courts de marque"
        : "Drive More WhatsApp Sales Using Branded Short Links",
      summary: isFr
        ? "Remplacez les longs liens désordonnés par des URL nettes et mémorables pour vos catalogues et promos WhatsApp."
        : "Turn cluttered links into trustworthy short URLs with click tracking for your status updates, groups, and bio.",
      steps: [
        {
          title: isFr ? "1. Raccourcir le catalogue en ligne" : "1. Shorten Your Catalog Link",
          desc: isFr
            ? "Téléversez votre catalogue PDF sur BLIPZY ou collez votre lien Google Drive/Site web et choisissez un slug personnalisé (ex: blipzy.com/votre-boutique)."
            : "Upload your lookbook or paste your store link, then set a clean custom slug (e.g., blipzy.com/your-brand).",
        },
        {
          title: isFr ? "2. Ajouter dans votre bio & messages de bienvenue" : "2. Add to Bio & Auto-Replies",
          desc: isFr
            ? "Intégrez le lien court dans la description de votre profil WhatsApp Business et dans vos messages d'accueil automatisés."
            : "Insert the clean URL in your WhatsApp Business profile description and greeting automated replies.",
        },
        {
          title: isFr ? "3. Suivre les clics par statut WhatsApp" : "3. Track Inbound Click Traffic",
          desc: isFr
            ? "Consultez dans BLIPZY l'heure exacte des pics de visites après chaque publication de vos statuts WhatsApp pour affiner vos horaires."
            : "Monitor real-time engagement in BLIPZY analytics to see which status updates generate the most shopper interest.",
        },
      ],
    },
    {
      id: "exam-mode-setup",
      icon: ShieldCheck,
      category: isFr ? "Mode Examen" : "Exam Mode",
      readTime: "5 min",
      title: isFr
        ? "Organiser un examen en ligne sécurisé avec détection de triche"
        : "Setting Up Secure Online Assessments with Anti-Cheating Focus",
      summary: isFr
        ? "Guide complet pour configurer un formulaire en Mode Examen avec verrouillage du plein écran et minuteur inviolable."
        : "A complete walkthrough to launch locked quizzes that detect tab-switching, disable copying, and enforce time limits.",
      steps: [
        {
          title: isFr ? "1. Créer le formulaire de questions" : "1. Create Your Assessment Form",
          desc: isFr
            ? "Ajoutez vos questions à choix multiples ou questions ouvertes dans le module Formulaires BLIPZY."
            : "Draft your multiple-choice questions or open prompts within the BLIPZY Forms builder.",
        },
        {
          title: isFr ? "2. Activer le Mode Examen" : "2. Enable Exam Mode",
          desc: isFr
            ? "Dans les paramètres du formulaire, cochez 'Mode Examen Sécurisé' et définissez la durée limite en minutes (ex: 45 min)."
            : "In form settings, toggle 'Proctored Exam Mode' and configure the countdown timer in minutes.",
        },
        {
          title: isFr ? "3. Verrouillage du navigateur" : "3. Student Browser Lockdown",
          desc: isFr
            ? "L'étudiant entre dans le test : son navigateur passe obligatoirement en plein écran et le clic droit est bloqué."
            : "When the student begins, the exam locks into fullscreen and prevents clipboard cut/copy actions.",
        },
        {
          title: isFr ? "4. Journal des alertes d'abandon d'onglet" : "4. Review Tab Blur Audit Logs",
          desc: isFr
            ? "Chaque tentative de changer d'onglet ou de minimiser la fenêtre est enregistrée avec l'heure exacte dans votre rapport."
            : "BLIPZY records every tab-switching event with exact timestamps for transparent grading review.",
        },
      ],
    },
    {
      id: "file-expiry",
      icon: HardDrive,
      category: isFr ? "Fichiers" : "File Sharing",
      readTime: "3 min",
      title: isFr
        ? "Partager des documents confidentiels avec mot de passe et date d'expiration"
        : "Share Sensitive Documents with Password Protection & Expiration",
      summary: isFr
        ? "Garantissez la confidentialité de vos devis, maquettes et contrats en définissant des règles de sécurité strictes."
        : "Protect proprietary proposals, financial records, and client creative deliverables with access keys.",
      steps: [
        {
          title: isFr ? "1. Glisser-déposer le document" : "1. Upload Your Asset",
          desc: isFr
            ? "Déposez n'importe quel fichier (PDF, ZIP, MP4) jusqu'à 2 Go sur la plateforme BLIPZY."
            : "Drag and drop any file (PDF, ZIP, video) up to 2 GB into BLIPZY.",
        },
        {
          title: isFr ? "2. Définir un mot de passe d'accès" : "2. Set a Password Pin",
          desc: isFr
            ? "Activez la protection par mot de passe pour exiger un code secret avant tout téléchargement."
            : "Require recipients to enter a secure passcode before viewing or downloading the document.",
        },
        {
          title: isFr ? "3. Fixer une date d'expiration" : "3. Set Auto-Expiry Schedule",
          desc: isFr
            ? "Indiquez si le lien doit s'autodétruire après 24 heures, 7 jours ou un nombre précis de téléchargements."
            : "Set links to self-destruct after 24 hours, 7 days, or a fixed download threshold.",
        },
      ],
    },
  ];

  const currentGuide = guides[selectedGuideIndex];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <FileText className="w-3.5 h-3.5" />
              <span>{isFr ? "GUIDES & TUTORIELS PRATIQUES" : "PRACTICAL GUIDES & TUTORIALS"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Maîtrisez BLIPZY étape par étape." : "Master BLIPZY step by step."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Guides complets et tutoriels pas à pas pour exploiter tout le potentiel de vos liens, QR codes et formulaires."
                : "Actionable, easy-to-follow guides to get the maximum performance from your sharing workflows."}
            </p>
          </div>

          {/* Interactive Guide Reader / Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
            {/* Guide list sidebar */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] px-2 mb-2 font-bold">
                {isFr ? "Tutoriels disponibles" : "Available Guides"}
              </h3>
              {guides.map((g, idx) => {
                const Icon = g.icon;
                const isSelected = selectedGuideIndex === idx;
                return (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGuideIndex(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? "bg-[#2563EB]/15 [html.light_&]:bg-blue-50 border-[#2563EB] [html.light_&]:border-blue-300 shadow-sm"
                        : "bg-[#091830]/70 [html.light_&]:bg-white border-white/5 [html.light_&]:border-slate-200 hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-white/5 [html.light_&]:bg-slate-100 text-[#94A3B8] [html.light_&]:text-slate-600"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold">
                          {g.category}
                        </span>
                        <span className="text-[10px] text-[#64748B]">• {g.readTime}</span>
                      </div>
                      <h4
                        className={`text-xs font-heading font-semibold line-clamp-2 leading-snug ${
                          isSelected ? "text-white [html.light_&]:text-[#071426]" : "text-[#CBD5E1] [html.light_&]:text-slate-700"
                        }`}
                      >
                        {g.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Guide Details */}
            <div className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-[#091830]/85 [html.light_&]:bg-white border border-[#2563EB]/25 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#2563EB]/20 text-[#45B8F5] [html.light_&]:text-[#2563EB] text-xs font-mono font-bold">
                  {currentGuide.category}
                </span>
                <span className="text-xs text-[#94A3B8]">
                  {isFr ? `Lecture ${currentGuide.readTime}` : `${currentGuide.readTime} read`}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-4">
                {currentGuide.title}
              </h2>

              <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed mb-8 pb-6 border-b border-white/10 [html.light_&]:border-slate-200">
                {currentGuide.summary}
              </p>

              {/* Steps */}
              <div className="space-y-6 mb-10">
                {currentGuide.steps.map((st, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#2563EB]/15 [html.light_&]:bg-blue-100 text-[#45B8F5] [html.light_&]:text-[#2563EB] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold text-white [html.light_&]:text-[#071426] mb-1">
                        {st.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Banner inside guide */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#2563EB]/15 to-[#45B8F5]/10 [html.light_&]:from-blue-50 [html.light_&]:to-sky-50 border border-[#2563EB]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h5 className="text-sm font-bold text-white [html.light_&]:text-[#071426]">
                    {isFr ? "Envie de passer à la pratique ?" : "Ready to try this in practice?"}
                  </h5>
                  <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                    {isFr
                      ? "Ouvrez votre tableau de bord ou commencez votre essai gratuit de 30 jours."
                      : "Access your dashboard or launch a risk-free 30-day trial."}
                  </p>
                </div>
                <Link
                  href="https://blipzy-ecru.vercel.app/register"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold shadow-md transition-colors"
                >
                  <span>{isFr ? "Démarrer" : "Get Started"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center pt-8 border-t border-white/10 [html.light_&]:border-slate-200">
            <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
              {isFr ? "Vous avez une question spécifique ?" : "Have a specific question?"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr
                ? "Consultez notre Centre d'aide pour explorer toutes les réponses détaillées."
                : "Browse our Help Center for comprehensive answers."}
            </p>
            <Link
              href="/resources/help-center"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#091830] [html.light_&]:bg-slate-100 hover:bg-[#071426] text-white [html.light_&]:text-[#071426] text-xs font-semibold border border-white/10 [html.light_&]:border-slate-300 transition-colors"
            >
              <span>{isFr ? "Voir la FAQ complète" : "Browse Full FAQ"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
