"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  ArrowRight,
  Sparkles,
  Link2,
  QrCode,
  FileText,
  Layers,
  BarChart3,
  Copy,
  Check,
  TrendingUp,
  Download,
  FolderLock,
  CheckCircle2,
  Home,
  Bell,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("https://blipzy.link/growth-2026");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-8 sm:pt-16 pb-20 sm:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Required Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start text-left z-10"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-6 backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 text-[#45B8F5] fill-[#45B8F5]" />
              <span className="tracking-wider uppercase">
                {isFr ? "UNE PLATEFORME. UN SEUL LIEN." : "ONE PLATFORM. ONE LINK."}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-[1.06]">
              {isFr ? (
                <>
                  Créer. Partager. <br />
                  Collecter.{" "}
                  <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                    Mesurer.
                  </span>
                </>
              ) : (
                <>
                  Create. Share. <br />
                  Collect.{" "}
                  <span className="bg-gradient-to-r from-[#45B8F5] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                    Track.
                  </span>
                </>
              )}
            </h1>

            {/* Highlighted Statement */}
            <p className="mt-4 text-lg sm:text-xl font-heading font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB]">
              {isFr ? "Tout commence avec un seul lien." : "Everything starts with one link."}
            </p>

            {/* Description */}
            <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] max-w-lg leading-relaxed font-normal">
              {isFr
                ? "Liens courts, QR codes dynamiques, partage de fichiers et formulaires en ligne — réunissez vos outils essentiels de partage et de collecte au sein d'une seule plateforme puissante."
                : "Short links, dynamic QR codes, file sharing and online forms — bring your essential sharing and collection tools together in one powerful platform."}
            </p>

            {/* CTAs: Primary Get Started + Secondary Explore Products */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="https://blipzy-ecru.vercel.app/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.7)] transition-all duration-200 active:scale-95"
              >
                <span>{isFr ? "Commencer" : "Get Started"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/[0.04] [html.light_&]:bg-white border border-white/15 [html.light_&]:border-slate-300 hover:border-white/30 text-white [html.light_&]:text-[#071426] font-semibold text-sm sm:text-base transition-colors [html.light_&]:shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#45B8F5] [html.light_&]:text-[#2563EB]" />
                <span>{isFr ? "Explorer les produits" : "Explore Products"}</span>
              </Link>
            </div>

            {/* Trust note */}
            <div className="mt-8 flex items-center gap-3 text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
              <span>{isFr ? "Essai gratuit 30 jours • Sans engagement" : "30-day free trial on paid plans • No card needed to test"}</span>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual — Premium Realistic BLIPZY Dashboard Mockup with 5 Floating Elements */}
          <div className="lg:col-span-7 relative z-10 lg:pl-4">
            <div className="relative mx-auto max-w-[620px] lg:max-w-none">
              {/* Main Angled Dashboard Window */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl bg-[#091830]/95 [html.light_&]:bg-[#0B1C33] border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(37,99,235,0.25)] backdrop-blur-xl p-4 sm:p-5 transition-transform duration-500"
              >
                {/* Luminous cyan highlight */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#45B8F5]/60 to-transparent" />

                <div className="grid grid-cols-12 gap-3 sm:gap-4">
                  {/* Internal Mini Sidebar */}
                  <div className="col-span-3 border-r border-white/5 pr-2.5 sm:pr-3 flex flex-col justify-between py-1">
                    <div>
                      {/* Dashboard Mini Logo */}
                      <div className="flex items-center gap-1.5 mb-5 px-1">
                        <svg className="w-5 h-5" viewBox="0 0 44 32" fill="none">
                          <path
                            d="M 2 16 L 9 16 L 13 8 L 17 25 L 22 4 L 27 27 L 31 11 L 35 16 L 42 16"
                            stroke="#45B8F5"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-xs font-heading font-extrabold text-white tracking-tight">
                          blipzy
                        </span>
                      </div>

                      {/* Nav Links */}
                      <div className="space-y-1 text-[11px] font-medium">
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#2563EB] text-white shadow-sm">
                          <Home className="w-3 h-3" />
                          <span>Dashboard</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <Link2 className="w-3 h-3" />
                          <span>Links</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <QrCode className="w-3 h-3" />
                          <span>QR Codes</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <FileText className="w-3 h-3" />
                          <span>Files</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <Layers className="w-3 h-3" />
                          <span>Forms</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <BarChart3 className="w-3 h-3" />
                          <span>Analytics</span>
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#94A3B8] hover:text-white transition-colors">
                          <Settings className="w-3 h-3" />
                          <span>Settings</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Internal Main Board */}
                  <div className="col-span-9 pl-1">
                    {/* Top Row: Welcome + User Avatar */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/5">
                      <div>
                        <h4 className="text-sm font-bold text-white tracking-tight">
                          {isFr ? "Tableau de bord BLIPZY" : "BLIPZY Workspace"}
                        </h4>
                        <p className="text-[10px] text-[#94A3B8]">
                          {isFr
                            ? "Créer, partager et collecter en un seul endroit."
                            : "Create, share and collect in one single place."}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[#94A3B8]">
                          <Bell className="w-3 h-3" />
                        </div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#45B8F5] flex items-center justify-center text-white text-[10px] font-bold">
                          BZ
                        </div>
                      </div>
                    </div>

                    {/* 3 Metric Cards Row (Analytics Preview) */}
                    <div className="grid grid-cols-3 gap-2 my-3">
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#071426]/80 border border-white/5 relative">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">Clicks</span>
                          <BarChart3 className="w-3 h-3 text-[#2563EB]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          248.5K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+14.2%</span>
                        </div>
                      </div>

                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#071426]/80 border border-white/5 relative">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">QR Scans</span>
                          <QrCode className="w-3 h-3 text-[#45B8F5]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          124.7K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+18.1%</span>
                        </div>
                      </div>

                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#071426]/80 border border-white/5 relative">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">Responses</span>
                          <Layers className="w-3 h-3 text-[#2563EB]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          19.3K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          <span>+99.8%</span>
                        </div>
                      </div>
                    </div>

                    {/* Signal Wave Spline Graph */}
                    <div className="relative h-28 sm:h-36 w-full rounded-xl bg-[#061120]/70 border border-white/5 p-2 overflow-hidden flex flex-col justify-end">
                      <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-20">
                        <div className="border-b border-white/10 w-full" />
                        <div className="border-b border-white/10 w-full" />
                        <div className="border-b border-white/10 w-full" />
                      </div>

                      <svg
                        className="w-full h-full overflow-visible"
                        viewBox="0 0 400 120"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="heroWaveArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="heroWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#2563EB" />
                            <stop offset="50%" stopColor="#45B8F5" />
                            <stop offset="100%" stopColor="#60A5FA" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0,90 Q 50,40 100,75 T 200,60 T 300,25 T 400,55 L 400,120 L 0,120 Z"
                          fill="url(#heroWaveArea)"
                        />
                        <path
                          d="M 0,90 Q 50,40 100,75 T 200,60 T 300,25 T 400,55"
                          stroke="url(#heroWaveLine)"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="300"
                          y1="25"
                          x2="300"
                          y2="120"
                          stroke="#45B8F5"
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                          opacity="0.8"
                        />
                        <circle cx="300" cy="25" r="4.5" fill="#FFFFFF" />
                        <circle cx="300" cy="25" r="8" fill="#45B8F5" opacity="0.4" />
                      </svg>

                      <div className="absolute top-2 right-[20%] px-2 py-0.5 rounded-md bg-[#2563EB] text-white text-[9px] font-bold shadow-[0_0_12px_rgba(37,99,235,0.7)] pointer-events-none">
                        248.5K
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Element 1: Short Link Preview */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 left-[22%] sm:left-[26%] rounded-xl bg-white text-[#071426] px-3.5 sm:px-4 py-2 shadow-2xl flex items-center gap-2.5 border border-slate-200 text-xs font-semibold z-20"
              >
                <Link2 className="w-3.5 h-3.5 text-[#2563EB]" />
                <span className="font-mono text-[11px] sm:text-xs">blipzy.link/growth-2026</span>
                <button
                  onClick={handleCopy}
                  className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition-colors"
                  title="Copy link"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </motion.div>

              {/* Floating Element 2: QR Code Preview */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 right-2 sm:right-6 rounded-2xl bg-white text-slate-900 p-2.5 shadow-[0_15px_35px_rgba(0,0,0,0.4)] border border-slate-200 z-20 flex flex-col items-center gap-1.5"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg flex items-center justify-center p-1">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
                    <rect width="100" height="100" fill="white" />
                    <rect x="10" y="10" width="26" height="26" fill="black" />
                    <rect x="14" y="14" width="18" height="18" fill="white" />
                    <rect x="18" y="18" width="10" height="10" fill="black" />
                    <rect x="64" y="10" width="26" height="26" fill="black" />
                    <rect x="68" y="14" width="18" height="18" fill="white" />
                    <rect x="72" y="18" width="10" height="10" fill="black" />
                    <rect x="10" y="64" width="26" height="26" fill="black" />
                    <rect x="14" y="68" width="18" height="18" fill="white" />
                    <rect x="18" y="72" width="10" height="10" fill="black" />
                    <rect x="42" y="14" width="6" height="6" fill="black" />
                    <rect x="52" y="24" width="6" height="6" fill="black" />
                    <rect x="42" y="34" width="14" height="6" fill="black" />
                    <rect x="14" y="44" width="6" height="12" fill="black" />
                    <rect x="28" y="48" width="8" height="8" fill="black" />
                    <rect x="48" y="48" width="12" height="6" fill="black" />
                    <rect x="70" y="44" width="16" height="6" fill="black" />
                    <rect x="80" y="58" width="6" height="14" fill="black" />
                    <rect x="46" y="68" width="8" height="8" fill="black" />
                    <rect x="62" y="72" width="10" height="6" fill="black" />
                    <rect x="44" y="84" width="24" height="6" fill="black" />
                  </svg>
                </div>
                <div className="w-full flex items-center justify-center gap-1 py-1 px-2.5 rounded-lg bg-[#2563EB] text-white text-[10px] font-semibold">
                  <Download className="w-3 h-3" />
                  <span>QR Code</span>
                </div>
              </motion.div>

              {/* Floating Element 3: File-Sharing Preview */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-4 sm:-left-6 rounded-2xl bg-[#0B1C33]/95 border border-white/15 text-white p-3 shadow-2xl backdrop-blur-xl z-20 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 flex items-center justify-center text-[#45B8F5]">
                  <FolderLock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Catalog_Lookbook.pdf</div>
                  <div className="text-[10px] text-[#94A3B8]">18.4 MB • Password protected</div>
                </div>
              </motion.div>

              {/* Floating Element 4: Online Form Preview */}
              <motion.div
                animate={{ y: [3, -3, 3] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute top-[30%] -right-10 rounded-2xl bg-[#0B1C33]/95 border border-white/15 text-white p-3 shadow-2xl backdrop-blur-xl z-20 flex-col gap-2 max-w-[190px]"
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#45B8F5]" />
                  <span className="text-xs font-bold truncate">Client Order Form</span>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.04] text-[10px] text-[#94A3B8] border border-white/5 space-y-1">
                  <div className="flex justify-between">
                    <span>Submissions:</span>
                    <span className="text-emerald-400 font-bold">142</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Export:</span>
                    <span className="text-white font-mono">Excel / CSV</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
