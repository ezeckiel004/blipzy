"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { ShoppingBag, ArrowRight, CheckCircle2, QrCode, FileText, Link2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function SmallBusinessesPage() {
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
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isFr ? "PETITES ENTREPRISES" : "SMALL BUSINESSES"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Partagez vos catalogues et promotions simplement."
                : "Share catalogs, promotions and product resources."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Donnez à votre commerce de proximité ou votre boutique en ligne une image de marque irréprochable avec des QR codes imprimables et des catalogues PDF sans compression."
                : "Help local shops and retail brands deliver flawless customer experiences with editable QR codes and lightweight digital catalogs."}
            </p>
          </div>

          {/* Problem & BLIPZY Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le défi quotidien" : "The Daily Challenge"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Envoyer manuellement des dizaines de photos d'articles par client prend des heures et sature la mémoire des téléphones. Réimprimer des catalogues papier à chaque changement de tarif est ruineux."
                  : "Manually sending product photos across chats clogs phones and wastes hours. Meanwhile, reprinting paper brochures each time pricing changes drains profits."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution BLIPZY" : "The BLIPZY Solution"}
              </span>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Hébergez vos brochures PDF en haute définition, distribuez un lien court de marque et placez des QR codes en magasin pour que vos clients accèdent instantanément à votre inventaire à jour."
                  : "Host high-definition PDF lookbooks, share clean branded URLs and place editable QR codes in-store so shoppers scan to browse your up-to-date catalog."}
              </p>
            </div>
          </div>

          {/* Use Cases */}
          <div className="space-y-4 mb-16">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-6">
              {isFr ? "Fonctionnalités clés pour votre entreprise" : "Practical Features for Retailers"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <FileText className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Catalogues PDF sans pub" : "Ad-Free PDF Delivery"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr ? "Vos lookbooks s'ouvrent immédiatement en qualité originale." : "Fast, lossless document viewing on all mobile devices."}
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <QrCode className="w-6 h-6 text-[#2563EB] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "QR Codes en magasin" : "In-Store Table & Stand QRs"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr ? "Imprimez vos codes sur vos comptoirs une seule fois." : "Print physical codes once and update destinations remotely."}
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200">
                <Link2 className="w-6 h-6 text-[#45B8F5] mb-3" />
                <h3 className="font-bold text-white [html.light_&]:text-[#071426] text-sm mb-1">
                  {isFr ? "Liens courts personnalisés" : "Branded Short URLs"}
                </h3>
                <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                  {isFr ? "Partagez blipzy.com/votre-boutique sur vos réseaux." : "Professional URLs that inspire trust and drive more clicks."}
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
              <span>{isFr ? "Commencer avec Blipzy" : "Get Started with Blipzy"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
