"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  QrCode,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Download,
  Printer,
  Sparkles,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function QrCodesProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Modifiable à distance à vie", desc: "Changez l'URL de destination dans votre tableau de bord en 5 secondes. Votre QR code imprimé physique reste 100% valide sans réimpression." },
        { title: "Export Vectoriel SVG & Haute Résolution", desc: "Téléchargez des fichiers SVG et PNG haute définition adaptés aux imprimeurs professionnels et à la signalétique grand format." },
        { title: "Personnalisation & Couleurs de marque", desc: "Appliquez vos couleurs d'entreprise, insérez un logo central et choisissez les motifs de coins pour un résultat élégant." },
        { title: "Analytique des scans physiques", desc: "Mesurez exactement combien de fois vos QR codes sur table, affiches ou emballages ont été scannés par vos clients." },
      ]
    : [
        { title: "Remotely Editable Forever", desc: "Update destination URLs in seconds through your dashboard. Printed QR codes remain completely valid without reprinting costs." },
        { title: "Print-Ready Vector SVG & PNG", desc: "Download lossless vector SVG and high-resolution PNG files formatted specifically for professional printers and large-scale signage." },
        { title: "Brand Customization", desc: "Apply custom brand color palettes, custom frame corners and central logos for premium aesthetic integration." },
        { title: "Physical Scan Analytics", desc: "Measure exact scan frequencies across store branches, event tables and packaging to calculate offline marketing ROI." },
      ];

  const useCases = isFr
    ? [
        { title: "Restaurants & Bars", desc: "Menus de table et cartes des boissons modifiables au fil des saisons sans jamais jeter un seul support papier imprimé." },
        { title: "Commerce & Packaging", desc: "Placez des QR codes sur vos emballages pour rediriger vers votre service après-vente ou vos tutoriels d'utilisation." },
        { title: "Événements & Salons", desc: "Affichez des QR codes à l'entrée pour les programmes de conférences, les fiches d'inscription ou les réseaux des intervenants." },
      ]
    : [
        { title: "Restaurants & Cafes", desc: "Deploy digital table menus updated dynamically with daily chef specials without reprinting table tents." },
        { title: "Retail Packaging", desc: "Direct buyers from physical packaging to instructional guides, warranty registrations or loyalty programs." },
        { title: "Conferences & Events", desc: "Display large entrance banners linking attendees to schedules, slide decks and exhibitor directories." },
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
              <QrCode className="w-3.5 h-3.5" />
              <span>{isFr ? "QR CODES DYNAMIQUES" : "DYNAMIC QR CODES"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Imprimez une fois. Mettez à jour à l'infini." : "Print once. Update forever."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
              {isFr
                ? "Créez des codes QR professionnels dynamiques pour vos tables, affiches et emballages. Changez le lien de destination en ligne à tout moment sans réimprimer."
                : "Create dynamic editable QR codes for physical signage, restaurant tables and merchandise. Update destinations remotely without reprinting."}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{isFr ? "Générer un QR Code" : "Generate Dynamic QR Code"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROBLEM & SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le problème classique" : "The Traditional Problem"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Les QR codes statiques deviennent obsolètes" : "Static QR codes become expensive dead ends"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Avec un QR code classique, une erreur d'URL ou un changement de carte vous force à jeter et réimprimer 50 chevalets ou 2 000 flyers, engendrant des coûts et des retards inutiles."
                  : "Standard static QR codes embed hardcoded links. Any URL change, broken page or updated promotion forces you to trash and reprint all physical collaterals."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution Blipzy" : "The Blipzy Solution"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Routage dynamique et flexibilité totale" : "Dynamic routing with zero reprinting"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Le QR code pointe vers une URL courte Blipzy redirigeable. Modifiez la destination finale en 2 clics : les scans des visiteurs sont instantanément renvoyés vers votre nouveau contenu."
                  : "Blipzy routes scans through a smart dynamic redirect. Change destination links anytime in two clicks: existing printed codes immediately point to your fresh content."}
              </p>
            </div>
          </div>

          {/* BENEFITS */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Avantages clés de nos QR codes" : "Core Capabilities"}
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
              {isFr ? "Exemples d'utilisation" : "Practical Use Cases"}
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
              {isFr ? "Générez vos QR codes dès aujourd'hui" : "Start creating dynamic QR codes now"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr ? "10 QR codes dynamiques inclus dans le forfait Gratuit." : "10 dynamic QR codes included free forever."}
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
