"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export function ProductShowcaseInteractive() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [activeTab, setActiveTab] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const channels = [
    {
      id: "links",
      tagFr: "CANAL 01",
      tagEn: "CHANNEL 01",
      tabTitleFr: "Raccourcir un lien",
      tabTitleEn: "Shorten a link",
      channelLabelFr: "CANAL 01 · RACCOURCIR UN LIEN",
      channelLabelEn: "CHANNEL 01 · SHORTEN A LINK",
      titleFr: "Créez des liens courts propres et traçables en quelques secondes",
      titleEn: "Create clean, trackable short links in seconds",
      descFr: "Transformez des URL encombrées en liens courts de marque mémorables (blipzy.com/votre-marque) avec des redirections mondiales sous 200 ms.",
      descEn: "Turn bulky URLs into memorable branded short links (blipzy.com/your-brand) with sub-200ms global edge redirects.",
      badgeFr: "Serveur actif · Edge global",
      badgeEn: "Live Server · Global Edge",
      inputLabelFr: "URL de destination d'origine :",
      inputLabelEn: "Original destination URL:",
      urlRaw: "https://ma-boutique.africa/promotions-ete-2026-collection-complete",
      shortVal: "blipzy.link/soldes-ete",
      metric1Val: "1 482",
      metric1LblFr: "Clics totaux",
      metric1LblEn: "Total clicks",
      metric2Val: "142 ms",
      metric2LblFr: "Latence moyenne",
      metric2LblEn: "Avg latency",
      metric3Val: "89,4 %",
      metric3LblFr: "Fort débit",
      metric3LblEn: "High throughput",
      href: "/products/short-links",
    },
    {
      id: "qr",
      tagFr: "CANAL 02",
      tagEn: "CHANNEL 02",
      tabTitleFr: "Générer un QR code",
      tabTitleEn: "Generate a QR code",
      channelLabelFr: "CANAL 02 · GÉNÉRER UN QR CODE",
      channelLabelEn: "CHANNEL 02 · GENERATE A QR CODE",
      titleFr: "Générez des QR codes dynamiques vectoriels aux couleurs de votre marque",
      titleEn: "Generate vector dynamic QR codes customized to your brand colors",
      descFr: "Imprimez vos supports l'esprit tranquille : vous pouvez modifier la destination en ligne à tout moment sans réimprimer le moindre flyer ni emballage.",
      descEn: "Print with peace of mind: update the destination URL online anytime without reprinting a single flyer or product package.",
      badgeFr: "Moteur QR vectoriel prêt",
      badgeEn: "Vector QR Engine Ready",
      inputLabelFr: "Contenu encodé / Type :",
      inputLabelEn: "Encoded content / Type:",
      urlRaw: "https://ma-boutique.africa/menu-restaurant-ete",
      shortVal: "blipzy.link/qr-menu-ete",
      metric1Val: "948",
      metric1LblFr: "Scans physiques",
      metric1LblEn: "Physical scans",
      metric2Val: "88 ms",
      metric2LblFr: "Détection caméra",
      metric2LblEn: "Camera detection",
      metric3Val: "100 %",
      metric3LblFr: "Fidélité vectorielle",
      metric3LblEn: "Vector fidelity",
      href: "/products/qr-codes",
    },
    {
      id: "files",
      tagFr: "CANAL 03",
      tagEn: "CHANNEL 03",
      tabTitleFr: "Partager un fichier",
      tabTitleEn: "Share a file",
      channelLabelFr: "CANAL 03 · PARTAGER UN FICHIER",
      channelLabelEn: "CHANNEL 03 · SHARE A SECURE FILE",
      titleFr: "Partagez de volumineux documents protégés par code PIN et expiration",
      titleEn: "Share large documents protected with PIN codes and auto-expiry",
      descFr: "Diffusez vos présentations, devis et PDF lourds sans perte de qualité. Activez un code PIN de sécurité ou un compte à rebours d'auto-destruction.",
      descEn: "Distribute pitch decks, quotes and heavy PDFs with zero quality loss. Set mandatory PIN codes or self-destruction timers.",
      badgeFr: "Stockage R2 Sécurisé",
      badgeEn: "Secure R2 Storage",
      inputLabelFr: "Fichier chiffré en transit :",
      inputLabelEn: "Encrypted file in transit:",
      urlRaw: "Proposition_Commerciale_Confidentielle.pdf (18.4 Mo)",
      shortVal: "blipzy.link/f/devis-client-98",
      metric1Val: "342",
      metric1LblFr: "Téléchargements",
      metric1LblEn: "Downloads",
      metric2Val: "AES-256",
      metric2LblFr: "Chiffrement Cloud",
      metric2LblEn: "Cloud Encryption",
      metric3Val: "0 fuite",
      metric3LblFr: "Contrôle d'accès",
      metric3LblEn: "Access Control",
      href: "/products/file-sharing",
    },
    {
      id: "forms",
      tagFr: "CANAL 04",
      tagEn: "CHANNEL 04",
      tabTitleFr: "Créer un formulaire",
      tabTitleEn: "Create a form",
      channelLabelFr: "CANAL 04 · CRÉER UN FORMULAIRE",
      channelLabelEn: "CHANNEL 04 · CREATE A SMART FORM",
      titleFr: "Concevez des formulaires interactifs et des examens avec mode anti-triche",
      titleEn: "Build interactive surveys and exams equipped with anti-cheat proctoring",
      descFr: "Collectez inscriptions, devis et évaluations académiques. Le mode examen verrouille le plein écran et consigne les sorties d'onglet suspectes.",
      descEn: "Collect registrations, inquiries and academic exams. Proctored exam mode locks full screen and logs suspicious tab switches.",
      badgeFr: "Surveillance Active",
      badgeEn: "Proctoring Active",
      inputLabelFr: "Formulaire actif :",
      inputLabelEn: "Active form schema:",
      urlRaw: "Certification_Gestion_Projet_2026.form (8 questions chronométrées)",
      shortVal: "blipzy.link/f/evaluation-finale",
      metric1Val: "142",
      metric1LblFr: "Copies soumises",
      metric1LblEn: "Submitted exams",
      metric2Val: "96,2 %",
      metric2LblFr: "Taux d'achèvement",
      metric2LblEn: "Completion rate",
      metric3Val: "0 triche",
      metric3LblFr: "Fraude détectée",
      metric3LblEn: "Fraud detected",
      href: "/products/forms",
    },
  ];

  const current = channels[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.shortVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 relative overflow-hidden" id="vitrine">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#B8C1D1] [html.light_&]:text-[#5A6580] uppercase tracking-wider mb-3">
            <span className="text-[#0070F3]">{"//"}</span>
            <span>{isFr ? "VITRINE INTERACTIVE · 4 CANAUX" : "INTERACTIVE SHOWCASE · 4 CHANNELS"}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0B0E1A] leading-tight mb-4">
            {isFr ? (
              <>
                Pilotez chaque signal. <br />
                <span className="text-[#0070F3]">En direct.</span>
              </>
            ) : (
              <>
                Steer every signal. <br />
                <span className="text-[#0070F3]">Live.</span>
              </>
            )}
          </h2>

          <p className="text-base sm:text-lg text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
            {isFr
              ? "Passez d'un canal à l'autre pour voir comment Blipzy simplifie la création, la distribution, la collecte et la conversion."
              : "Switch between channels to see how Blipzy streamlines creation, distribution, collection and conversion."}
          </p>
        </div>

        {/* 4 Tabs Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto mb-9">
          {channels.map((tab, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#0070F3] border-[#0070F3] text-white shadow-[0_4px_24px_rgba(0,112,243,0.35)]"
                    : "bg-[#0F1424] [html.light_&]:bg-white border-[#26304A] [html.light_&]:border-[#C8D0DE] text-white [html.light_&]:text-[#0B0E1A] hover:border-[#3862F6]"
                }`}
              >
                <div
                  className={`font-mono text-[10px] font-bold uppercase tracking-wider mb-1 ${
                    isActive ? "text-white/80" : "text-[#B8C1D1] [html.light_&]:text-[#5A6580]"
                  }`}
                >
                  {isFr ? tab.tagFr : tab.tagEn}
                </div>
                <div className="font-heading font-bold text-sm sm:text-base">
                  {isFr ? tab.tabTitleFr : tab.tabTitleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Showcase Panel */}
        <div className="p-7 sm:p-11 rounded-3xl bg-[#0F1424] [html.light_&]:bg-white border border-[#26304A] [html.light_&]:border-[#C8D0DE] shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Description & Links */}
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs font-bold text-[#0070F3] uppercase tracking-wider block">
              {isFr ? current.channelLabelFr : current.channelLabelEn}
            </span>

            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white [html.light_&]:text-[#0B0E1A] leading-tight">
              {isFr ? current.titleFr : current.titleEn}
            </h3>

            <p className="text-sm sm:text-base text-[#CBD3E1] [html.light_&]:text-[#2B3350] leading-relaxed">
              {isFr ? current.descFr : current.descEn}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0070F3] hover:bg-[#3862F6] text-white font-semibold text-xs sm:text-sm transition-all duration-200"
              >
                <span>{isFr ? "Explorer la fonction" : "Explore feature"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 hover:bg-white/10 text-white [html.light_&]:text-[#0B0E1A] text-xs sm:text-sm font-semibold transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le lien" : "Copy link")}</span>
              </button>
            </div>
          </div>

          {/* Right: Technical Terminal & Live Waveform Preview */}
          <div className="lg:col-span-7 bg-[#070A14] border border-[#26304A] rounded-2xl p-6 shadow-inner">
            
            {/* Topbar */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1E2638]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 font-mono text-[11px] text-[#64748B]">blipzy console / metric-live</span>
              </div>
              <span className="font-mono text-[10px] font-semibold text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                {isFr ? current.badgeFr : current.badgeEn}
              </span>
            </div>

            {/* Input field block */}
            <div className="space-y-2 mb-5">
              <span className="font-mono text-[11px] text-[#64748B] block">
                {isFr ? current.inputLabelFr : current.inputLabelEn}
              </span>
              <div className="font-mono text-xs text-[#94A3B8] bg-[#0D1222] p-2.5 rounded-lg border border-[#1E293B] truncate">
                {current.urlRaw}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  readOnly
                  value={current.shortVal}
                  className="flex-1 font-mono text-sm text-white bg-[#0E162A] border border-[#0070F3] px-3.5 py-2 rounded-lg shadow-[0_0_12px_rgba(0,112,243,0.25)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-lg bg-[#0070F3] hover:bg-[#3862F6] text-white font-mono text-xs font-bold transition-all cursor-pointer"
                >
                  {copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier" : "Copy")}
                </button>
              </div>
            </div>

            {/* 3 Metrics Row */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#1E2638] mb-4 text-center font-mono">
              <div>
                <div className="text-[10px] text-[#64748B] uppercase tracking-wider">
                  {isFr ? current.metric1LblFr : current.metric1LblEn}
                </div>
                <div className="font-heading font-extrabold text-lg text-white mt-0.5">
                  {current.metric1Val}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748B] uppercase tracking-wider">
                  {isFr ? current.metric2LblFr : current.metric2LblEn}
                </div>
                <div className="font-heading font-extrabold text-lg text-white mt-0.5">
                  {current.metric2Val}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748B] uppercase tracking-wider">
                  {isFr ? current.metric3LblFr : current.metric3LblEn}
                </div>
                <div className="font-heading font-extrabold text-lg text-white mt-0.5">
                  {current.metric3Val}
                </div>
              </div>
            </div>

            {/* Oscilloscope Real-Time SVG Display */}
            <div className="bg-[#050810] border border-[#1A2234] rounded-xl p-3 relative overflow-hidden">
              <div className="flex justify-between items-center font-mono text-[10px] text-[#64748B] mb-2">
                <span>{isFr ? "PULSATIONS · 60 DERNIÈRES SECONDES" : "PULSES · LAST 60 SECONDS"}</span>
                <span className="text-emerald-400 font-bold">● {isFr ? "EN DIRECT" : "LIVE"}</span>
              </div>
              <svg className="w-full h-10 overflow-visible" viewBox="0 0 500 40" preserveAspectRatio="none">
                <path
                  d="M0,20 Q25,20 40,12 T80,28 T120,20 T150,6 T180,34 T210,20 T240,10 T280,30 T320,20 T360,14 T400,26 T440,20 T500,20"
                  fill="none"
                  stroke="#0070F3"
                  strokeWidth="2"
                  className="[filter:drop-shadow(0_0_6px_#0070F3)]"
                />
              </svg>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
