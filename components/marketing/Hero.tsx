"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Zap,
  Play,
  ArrowRight,
  TrendingUp,
  Link2,
  QrCode,
  FolderLock,
  BarChart3,
  Copy,
  Check,
  Download,
  Share2,
  FileText,
  Home,
  Bell,
  Settings,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("https://blipzy.link/your-link");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const featureCards = [
    {
      title: isFr ? "Liens courts" : "Short Links",
      desc: isFr
        ? "Créez des liens personnalisés et traçables en secondes."
        : "Create custom, trackable links in seconds.",
      icon: Zap,
      iconColor: "text-[#38BDF8] bg-[#0066FF]/20",
      href: "/features#links",
    },
    {
      title: isFr ? "Codes QR" : "QR Codes",
      desc: isFr
        ? "Transformez chaque lien en un superbe code QR dynamique."
        : "Turn any link into a beautiful QR code.",
      icon: QrCode,
      iconColor: "text-[#00D2FF] bg-[#00D2FF]/20",
      href: "/features#qr",
    },
    {
      title: isFr ? "Partage de fichiers" : "File Sharing",
      desc: isFr
        ? "Partagez vos fichiers en toute sécurité avec n'importe qui."
        : "Share files securely with anyone.",
      icon: FolderLock,
      iconColor: "text-[#60A5FA] bg-[#0066FF]/20",
      href: "/features#files",
    },
    {
      title: isFr ? "Analytique avancée" : "Advanced Analytics",
      desc: isFr
        ? "Obtenez des données en temps réel pour croître plus vite."
        : "Get real-time insights and grow smarter.",
      icon: BarChart3,
      iconColor: "text-[#38BDF8] bg-[#0066FF]/20",
      href: "/features#analytics",
    },
  ];

  return (
    <section className="relative pt-6 sm:pt-12 pb-16 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: Left Copy & Right 3D Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start text-left z-10">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1528]/80 [html.light_&]:bg-blue-50/80 border border-[#1E3A8A]/60 [html.light_&]:border-blue-200/80 text-xs font-semibold text-[#93C5FD] [html.light_&]:text-[#0284C7] mb-6 backdrop-blur-md shadow-sm">
              <Zap className="w-3.5 h-3.5 text-[#38BDF8] fill-[#38BDF8]" />
              <span>
                {isFr ? "Plateforme tout-en-un Liens & QR" : "All-in-One Link & QR Platform"}
              </span>
            </div>

            {/* Giant Bold Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-[1.05]">
              Create. Share. <br />
              Track.{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] via-[#38BDF8] to-[#0066FF] bg-clip-text text-transparent">
                Grow.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] max-w-lg leading-relaxed font-normal">
              {isFr
                ? "Liens courts, codes QR, partage de fichiers, formulaires et bien plus — réunis au sein d'une seule plateforme puissante."
                : "Short links, QR codes, file sharing, forms and more — all in one powerful platform."}
            </p>

            {/* Dual CTAs: Start for Free + Watch Demo */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(0,102,255,0.5)] hover:shadow-[0_0_35px_rgba(0,102,255,0.7)] transition-all duration-200 active:scale-95"
              >
                <span>{isFr ? "Commencer gratuitement" : "Start for Free"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#features"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/[0.04] [html.light_&]:bg-white border border-white/15 [html.light_&]:border-slate-300 hover:border-white/30 text-white [html.light_&]:text-[#0F172A] font-semibold text-sm sm:text-base transition-colors [html.light_&]:shadow-sm"
              >
                <div className="w-4 h-4 rounded-full bg-white/10 [html.light_&]:bg-slate-100 flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current text-white [html.light_&]:text-[#0F172A] ml-0.5" />
                </div>
                <span>{isFr ? "Voir la démo" : "Watch Demo"}</span>
              </Link>
            </div>

            {/* Social Trust Proof: 5 Avatars + Text */}
            <div className="mt-9 flex items-center gap-3.5 pt-2">
              <div className="flex -space-x-2.5 overflow-hidden">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="User Avatar"
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-[#030712] [html.light_&]:ring-white object-cover"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#64748B]">
                {isFr
                  ? "Approuvé par +500K créateurs & entreprises"
                  : "Trusted by 500K+ creators and businesses"}
              </span>
            </div>
          </div>

          {/* Right Column: 3D Perspective Floating Dashboard Mockup */}
          <div className="lg:col-span-7 relative z-10 lg:pl-4">
            <div className="relative mx-auto max-w-[620px] lg:max-w-none">
              {/* Main Angled Dashboard Window */}
              <div className="relative rounded-2xl bg-[#070D1B]/95 [html.light_&]:bg-[#0B132B] border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(0,102,255,0.25)] backdrop-blur-xl p-4 sm:p-5 transition-transform duration-500 hover:scale-[1.01]">
                {/* Subtle top cyan edge glow highlight */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#00D2FF]/60 to-transparent" />

                <div className="grid grid-cols-12 gap-3 sm:gap-4">
                  {/* Internal Mini Sidebar */}
                  <div className="col-span-3 border-r border-white/5 pr-2.5 sm:pr-3 flex flex-col justify-between py-1">
                    <div>
                      {/* Dashboard Mini Logo */}
                      <div className="flex items-center gap-1.5 mb-5 px-1">
                        <svg className="w-5 h-5" viewBox="0 0 44 32" fill="none">
                          <path
                            d="M 2 16 L 9 16 L 13 8 L 17 25 L 22 4 L 27 27 L 31 11 L 35 16 L 42 16"
                            stroke="#00D2FF"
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
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#0066FF] text-white shadow-sm">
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
                          {isFr ? "Bon retour !" : "Welcome back!"}
                        </h4>
                        <p className="text-[10px] text-[#94A3B8]">
                          {isFr
                            ? "Voici ce qui se passe avec vos liens."
                            : "Here's what's happening with your links."}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[#94A3B8]">
                          <Bell className="w-3 h-3" />
                        </div>
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=faces"
                          alt="Profile"
                          className="w-6 h-6 rounded-full ring-1 ring-white/20 object-cover"
                        />
                      </div>
                    </div>

                    {/* 3 Metric Cards Row */}
                    <div className="grid grid-cols-3 gap-2 my-3">
                      {/* Total Clicks */}
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#0F172A]/70 border border-white/5 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">Total Clicks</span>
                          <BarChart3 className="w-3 h-3 text-[#0066FF]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          248.5K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+12.5%</span>
                        </div>
                      </div>

                      {/* Total Links */}
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#0F172A]/70 border border-white/5 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">Total Links</span>
                          <Link2 className="w-3 h-3 text-[#0066FF]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          8.2K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+8.3%</span>
                        </div>
                      </div>

                      {/* QR Scans */}
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#0F172A]/70 border border-white/5 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] sm:text-[10px] text-[#94A3B8]">QR Scans</span>
                          <QrCode className="w-3 h-3 text-[#00D2FF]" />
                        </div>
                        <div className="text-xs sm:text-base font-extrabold text-white mt-1">
                          124.7K
                        </div>
                        <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+15.1%</span>
                        </div>
                      </div>
                    </div>

                    {/* Neon Wave Spline Graph */}
                    <div className="relative h-28 sm:h-36 w-full rounded-xl bg-[#0A1122]/60 border border-white/5 p-2 overflow-hidden flex flex-col justify-end">
                      {/* Grid Lines */}
                      <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-20">
                        <div className="border-b border-white/10 w-full" />
                        <div className="border-b border-white/10 w-full" />
                        <div className="border-b border-white/10 w-full" />
                      </div>

                      {/* SVG Neon Glowing Curve */}
                      <svg
                        className="w-full h-full overflow-visible"
                        viewBox="0 0 400 120"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="chartWaveArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0066FF" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="chartWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0066FF" />
                            <stop offset="50%" stopColor="#00D2FF" />
                            <stop offset="100%" stopColor="#38BDF8" />
                          </linearGradient>
                        </defs>

                        {/* Area Fill */}
                        <path
                          d="M 0,90 Q 50,40 100,75 T 200,60 T 300,25 T 400,55 L 400,120 L 0,120 Z"
                          fill="url(#chartWaveArea)"
                        />

                        {/* Spline Line */}
                        <path
                          d="M 0,90 Q 50,40 100,75 T 200,60 T 300,25 T 400,55"
                          stroke="url(#chartWaveLine)"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />

                        {/* Vertical Drop-line on peak */}
                        <line
                          x1="300"
                          y1="25"
                          x2="300"
                          y2="120"
                          stroke="#38BDF8"
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                          opacity="0.8"
                        />

                        {/* Glow Peak Dot */}
                        <circle cx="300" cy="25" r="4.5" fill="#FFFFFF" />
                        <circle cx="300" cy="25" r="8" fill="#00D2FF" opacity="0.4" />
                      </svg>

                      {/* Floating Peak Tooltip Marker */}
                      <div className="absolute top-2 right-[20%] px-2 py-0.5 rounded-md bg-[#0066FF] text-white text-[9px] font-bold shadow-[0_0_12px_rgba(0,102,255,0.7)] pointer-events-none">
                        248.5K
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Element 1: 3D Squircle Blipzy Icon Tile (bottom left) */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#0D1935] to-[#040814] border border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(0,102,255,0.4)] flex items-center justify-center p-3 animate-float-subtle">
                <svg className="w-full h-full drop-shadow-[0_0_10px_rgba(0,210,255,0.8)]" viewBox="0 0 44 32" fill="none">
                  <path
                    d="M 2 16 L 9 16 L 13 8 L 17 25 L 22 4 L 27 27 L 31 11 L 35 16 L 42 16"
                    stroke="#00D2FF"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Floating Element 2: Pill Link with Copy (bottom center) */}
              <div className="absolute -bottom-5 left-[24%] sm:left-[28%] rounded-xl bg-white [html.light_&]:bg-white text-[#0F172A] px-3 sm:px-4 py-2 shadow-2xl flex items-center gap-2.5 border border-slate-200 text-xs font-semibold z-20">
                <span className="text-[#0066FF] text-sm">📥</span>
                <span className="font-mono text-[11px] sm:text-xs">blipzy.link/your-link</span>
                <button
                  onClick={handleCopy}
                  className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800 transition-colors"
                  title="Copy link"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Floating Element 3: QR Code Card with Download Button (bottom right) */}
              <div className="absolute -bottom-10 right-2 sm:right-6 rounded-2xl bg-white [html.light_&]:bg-white text-slate-900 p-2.5 shadow-[0_15px_35px_rgba(0,0,0,0.4)] border border-slate-200 z-20 flex flex-col items-center gap-1.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg flex items-center justify-center p-1">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
                    <rect width="100" height="100" fill="white" />
                    {/* Top-left corner box */}
                    <rect x="10" y="10" width="26" height="26" fill="black" />
                    <rect x="14" y="14" width="18" height="18" fill="white" />
                    <rect x="18" y="18" width="10" height="10" fill="black" />
                    {/* Top-right corner box */}
                    <rect x="64" y="10" width="26" height="26" fill="black" />
                    <rect x="68" y="14" width="18" height="18" fill="white" />
                    <rect x="72" y="18" width="10" height="10" fill="black" />
                    {/* Bottom-left corner box */}
                    <rect x="10" y="64" width="26" height="26" fill="black" />
                    <rect x="14" y="68" width="18" height="18" fill="white" />
                    <rect x="18" y="72" width="10" height="10" fill="black" />
                    {/* Inner QR pixels */}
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
                <div className="w-full flex items-center justify-center gap-1 py-1 px-2.5 rounded-lg bg-[#0066FF] text-white text-[10px] font-semibold">
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </div>
              </div>

              {/* Floating Element 4: Quick Actions Widget (far right edge) */}
              <div className="hidden xl:flex absolute top-[28%] -right-12 rounded-2xl bg-[#091122]/95 border border-white/15 p-3 flex-col gap-2 shadow-[0_15px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl z-20">
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-colors">
                  <Zap className="w-3.5 h-3.5 text-[#00D2FF]" />
                  <span>Short Link</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-colors">
                  <QrCode className="w-3.5 h-3.5 text-[#00D2FF]" />
                  <span>QR Code</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-colors">
                  <FolderLock className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span>File Share</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-colors">
                  <FileText className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span>Form</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Feature Cards Strip (matching reference image) */}
        <div className="mt-20 sm:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Link
                key={idx}
                href={feat.href}
                className="group relative rounded-2xl bg-[#081020]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200/90 p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:border-[#0066FF]/60 [html.light_&:hover]:border-[#0066FF] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,102,255,0.15)] [html.light_&]:shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${feat.iconColor} shadow-inner`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 [html.light_&]:bg-slate-100 flex items-center justify-center text-[#94A3B8] [html.light_&]:text-slate-500 group-hover:text-white [html.light_&_group-hover]:text-[#0F172A] group-hover:bg-[#0066FF] [html.light_&_group-hover]:bg-[#0066FF] group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-heading font-bold text-white [html.light_&]:text-[#0F172A] tracking-tight group-hover:text-[#38BDF8] [html.light_&_group-hover]:text-[#0066FF] transition-colors">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                  {feat.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
