"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  FileText,
  ArrowRight,
  CheckCircle2,
  Lock,
  Clock,
  HardDrive,
  Download,
  FolderLock,
  Sparkles,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function FileSharingProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Zéro compression d'image ou de vidéo", desc: "Contrairement à WhatsApp qui dégrade la netteté de vos photos et documents, Blipzy héberge et délivre vos fichiers à 100% de leur résolution originale." },
        { title: "Protection par mot de passe & expiration", desc: "Définissez un mot de passe d'accès et une date d'expiration automatique (7 jours, 14 jours, 30 jours) pour préserver la confidentialité." },
        { title: "Stockage mondial Cloudflare R2", desc: "Profitez de vitesses de téléchargement instantanées pour vos clients sans limite de bande passante." },
        { title: "Page de téléchargement épurée et sans pub", desc: "Offrez à vos clients une page de téléchargement professionnelle sans pop-ups ni publicités douteuses." },
      ]
    : [
        { title: "Zero Compression or Artifacts", desc: "Unlike chat apps that aggressively compress high-res documents and lookbooks, Blipzy delivers bit-perfect files at full fidelity." },
        { title: "Password Lock & Auto-Expiration", desc: "Protect proprietary proposals with secure passcodes and schedule automatic download links expiration (7, 14, 30 days)." },
        { title: "Cloudflare R2 Global Edge Storage", desc: "Experience ultra-fast download throughput globally with high availability and no bandwidth throttling." },
        { title: "Clean, Professional Download Surface", desc: "Give your clients a sleek, ad-free landing page tailored with your company branding." },
      ];

  const useCases = isFr
    ? [
        { title: "Marques & Boutiques", desc: "Envoyez des lookbooks et catalogues PDF de 50 Mo par un simple lien WhatsApp qui s'ouvre immédiatement." },
        { title: "Photographes & Vidéastes", desc: "Livrez des sélections de photos en haute définition ou des vidéos de rendu client sans compression." },
        { title: "Agences & Consultants", desc: "Transmettez des propositions commerciales confidentielles verrouillées par mot de passe." },
      ]
    : [
        { title: "Fashion & Retail Brands", desc: "Send 50 MB seasonal catalogs via lightweight links that clients can preview on any device." },
        { title: "Photographers & Creators", desc: "Deliver full-resolution photo packs and video reels directly without quality loss." },
        { title: "Agencies & Consultants", desc: "Distribute confidential proposals and financial models protected behind a custom passcode." },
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
              <FileText className="w-3.5 h-3.5" />
              <span>{isFr ? "PARTAGE DE FICHIERS SÉCURISÉ" : "SECURE FILE SHARING"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Transférez sans compression. En toute sécurité." : "Lossless delivery. Complete control."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
              {isFr
                ? "Partagez des catalogues PDF haute définition, des visuels volumineux et des documents d'entreprise via des liens épurés et sécurisés par mot de passe."
                : "Share digital resources through convenient, branded and password-protected download links up to 2 GB."}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{isFr ? "Partager un fichier" : "Start Sharing Files"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROBLEM & SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
            <div className="p-7 rounded-3xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block mb-2">
                {isFr ? "Le problème de la compression" : "The Compression Trap"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "WhatsApp et les réseaux ruinent la netteté" : "Messaging apps destroy document clarity"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Envoyer 30 photos d'articles ou un catalogue PDF de 25 Mo sur WhatsApp sature la mémoire du téléphone du client et floute les détails de vos créations."
                  : "Sending raw media files via WhatsApp clogs client device storage and triggers severe image downscaling that makes pricing tables unreadable."}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 [html.light_&]:shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] font-bold block mb-2">
                {isFr ? "La solution Blipzy" : "The Blipzy Solution"}
              </span>
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
                {isFr ? "Un lien unique et un téléchargement propre" : "A single clean link with instant preview"}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                {isFr
                  ? "Envoyez simplement blipzy.link/f/votre-catalogue. Votre client clique, visualise le document ou le télécharge en qualité intégrale sans ralentissement."
                  : "Deliver one clean link: blipzy.link/f/your-catalog. Clients can stream, preview or download at original 100% resolution with zero ads."}
              </p>
            </div>
          </div>

          {/* BENEFITS */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426] text-center mb-10">
              {isFr ? "Avantages du stockage Blipzy" : "Key Capabilities"}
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
              {isFr ? "Cas d'usage recommandés" : "Recommended Use Cases"}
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
              {isFr ? "Partagez votre premier fichier dès maintenant" : "Start sharing files cleanly today"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6">
              {isFr ? "Jusqu'à 5 fichiers gratuits, et jusqu'à 2 Go par fichier sur le forfait Business." : "Up to 5 files free, and up to 2 GB per file on the Business plan."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Créer un compte gratuit" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
