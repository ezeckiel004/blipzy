"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { Calendar, ArrowRight, QrCode, ClipboardCheck, Share2, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function EventsCommunitiesPage() {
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
              <Calendar className="w-3.5 h-3.5" />
              <span>{isFr ? "ÉVÉNEMENTS & COMMUNAUTÉS" : "EVENTS & COMMUNITIES"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Distribuez vos programmes et facilitez vos inscriptions."
                : "Distribute event information, resources and registration forms."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Connectez vos participants en temps réel : QR codes dynamiques sur vos roll-ups, formulaires de billetterie et partage des présentations post-événement."
                : "Engage attendees seamlessly: editable banner QR codes, quick RSVP forms, and downloadable keynote slides accessible in one click."}
            </p>
          </div>

          {/* Problem & BLIPZY Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le chaos organisationnel" : "Event Coordination Headaches"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Les programmes imprimés deviennent obsolètes au premier changement de speaker, les files d'attente à l'entrée s'allongent et les participants perdent les liens dispersés dans les chats."
                  : "Static printed banners turn useless when schedules shift, manual entry desks create long queues, and presentation links get lost across messaging channels."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution BLIPZY" : "The BLIPZY Solution"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Un QR code unique imprimé sur vos badges et affiches : redirigez vers l'inscription avant l'événement, le programme en direct pendant, et les photos et slides après l'événement sans rien réimprimer."
                  : "A single dynamic QR code printed on badges and signage: route to ticketing beforehand, live agenda during the show, and slides & photos afterward without reprinting."}
              </p>
            </div>
          </div>

          {/* Use Cases */}
          <div className="space-y-4 mb-16">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-6">
              {isFr ? "Conçu pour animer vos rassemblements" : "Built for Memorable Gatherings"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <QrCode className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Signalétique Intelligente" : "Dynamic Venue Signage"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Mettez à jour la destination du QR code en coulisses pendant que les visiteurs scannent."
                    : "Update the destination link behind physical banners in real-time as stages change."}
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <ClipboardCheck className="w-6 h-6 text-[#2563EB] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Inscriptions & Émargement" : "RSVP & Check-in Forms"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Formulaires fluides sur smartphone pour valider les présences et collecter les emails."
                    : "Mobile-optimized forms to confirm attendance, dietary preferences and contact details."}
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <Share2 className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Partage de Fichiers & Slides" : "High-Speed Asset Sharing"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr
                    ? "Distribuez les présentations PDF des conférenciers via des liens protégés."
                    : "Distribute speaker decks, photo galleries and certificates securely."}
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
              <span>{isFr ? "Créer un événement avec Blipzy" : "Launch Your Event with Blipzy"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
