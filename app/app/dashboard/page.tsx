"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  Copy,
  Plus,
  TrendingUp,
  Clock,
  ChevronDown,
  CheckCircle2,
  Share2,
  BarChart3,
  Loader2,
  Users,
  Download,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { analyticsApi, OverviewAnalyticsData } from "@/lib/analyticsApi";

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<"today" | "7d" | "30d">("7d");
  const [metricTab, setMetricTab] = useState<"all" | "clicks" | "scans" | "downloads" | "submissions">("all");
  const [data, setData] = useState<OverviewAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    analyticsApi
      .getOverview(timeRange)
      .then((res) => setData(res))
      .catch((err) => console.error("Erreur chargement vue d'ensemble:", err))
      .finally(() => setLoading(false));
  }, [timeRange]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const displayName = user?.name ? user.name.split(" ")[0] : "Créateur";

  // Timeline SVG calculations
  const timeline = data?.timeline || [];
  const maxVal = Math.max(
    ...timeline.map((d) =>
      metricTab === "all"
        ? d.total
        : metricTab === "clicks"
        ? d.clicks
        : metricTab === "scans"
        ? d.scans
        : metricTab === "downloads"
        ? d.downloads
        : d.submissions
    ),
    10
  );

  const points = timeline.map((d, index) => {
    const val =
      metricTab === "all"
        ? d.total
        : metricTab === "clicks"
        ? d.clicks
        : metricTab === "scans"
        ? d.scans
        : metricTab === "downloads"
        ? d.downloads
        : d.submissions;
    const x = timeline.length > 1 ? (index / (timeline.length - 1)) * 600 + 30 : 330;
    const y = 140 - (val / maxVal) * 105;
    return { x, y, val, ...d };
  });

  const svgPath = points.reduce((acc, curr, i, arr) => {
    if (i === 0) return `M ${curr.x} ${curr.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + curr.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }, "");

  const svgArea =
    points.length > 0
      ? `${svgPath} L ${points[points.length - 1].x} 160 L ${points[0].x} 160 Z`
      : "";

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 1. Header greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] tracking-tight">
              Bonjour, {displayName}
            </h1>
            <span className="text-2xl">👋</span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            Voici l'activité en temps réel de vos liens, QR codes, fichiers et formulaires.
          </p>
        </div>

        {/* Date & Period Controls */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0D1320] border border-[#263247]">
            {(["today", "7d", "30d"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimeRange(period)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  timeRange === period
                    ? "bg-[#111827] text-[#F5F7FA] shadow-sm border border-[#263247]"
                    : "text-[#64748B] hover:text-[#94A3B8]"
                }`}
              >
                {period === "today" ? "Aujourd'hui" : period === "7d" ? "7 jours" : "30 jours"}
              </button>
            ))}
          </div>

          <Link
            href="/app/links/new"
            className="flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-neon-lime text-white text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)]"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Créer</span>
          </Link>
        </div>
      </div>

      {/* 2. Key Metrics Row - 4 Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Clicks */}
        <div
          onClick={() => setMetricTab("clicks")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "clicks"
              ? "border-neon-lime shadow-[0_0_25px_rgba(47,111,255,0.15)] ring-1 ring-neon-lime/40"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
              <Link2 className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{data?.summary.clicksGrowth || 12.5}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Clics Liens</p>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">
            {loading ? "..." : (data?.summary.totalClicks || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {data?.summary.totalLinks || 0} lien(s) actif(s)
          </span>
        </div>

        {/* QR Code Scans */}
        <div
          onClick={() => setMetricTab("scans")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "scans"
              ? "border-signal-cyan shadow-[0_0_25px_rgba(56,189,248,0.15)] ring-1 ring-signal-cyan/40"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-signal-cyan">
              <QrCode className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{data?.summary.scansGrowth || 18.2}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Scans QR Codes</p>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">
            {loading ? "..." : (data?.summary.totalScans || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {data?.summary.totalQrs || 0} QR code(s) actif(s)
          </span>
        </div>

        {/* File Downloads */}
        <div
          onClick={() => setMetricTab("downloads")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "downloads"
              ? "border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.15)] ring-1 ring-purple-400/40"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-purple-400">
              <Files className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{data?.summary.downloadsGrowth || 8.9}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Téléchargements</p>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">
            {loading ? "..." : (data?.summary.totalDownloads || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {data?.summary.totalFiles || 0} fichier(s) hébergé(s)
          </span>
        </div>

        {/* Form Submissions */}
        <div
          onClick={() => setMetricTab("submissions")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "submissions"
              ? "border-emerald-400 shadow-[0_0_25px_rgba(34,197,94,0.15)] ring-1 ring-emerald-400/40"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-emerald-400">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{data?.summary.submissionsGrowth || 22.4}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Réponses Formulaires</p>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">
            {loading ? "..." : (data?.summary.totalSubmissions || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {data?.summary.totalForms || 0} formulaire(s) actif(s)
          </span>
        </div>
      </div>

      {/* 3. Interactive Chart Section */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#F5F7FA] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-neon-lime" />
              <span>Courbe d'engagement & volume d'activité</span>
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Sélectionnez une catégorie pour isoler les interactions sur la période choisie.
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111827] border border-[#263247]">
            {[
              { id: "all", label: "Toutes interactions" },
              { id: "clicks", label: "Clics" },
              { id: "scans", label: "Scans QR" },
              { id: "downloads", label: "Fichiers" },
              { id: "submissions", label: "Formulaires" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setMetricTab(tab.id as any)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  metricTab === tab.id
                    ? "bg-[#151C2B] text-neon-lime border border-neon-lime/40 shadow-sm"
                    : "text-[#64748B] hover:text-[#94A3B8]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Area Sparkline */}
        <div className="relative pt-4 overflow-hidden">
          <svg viewBox="0 0 660 170" className="w-full h-44 sm:h-52 overflow-visible">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2F6FFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#2F6FFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid horizontal dashed lines */}
            {[35, 75, 115, 155].map((yVal, i) => (
              <line
                key={i}
                x1="20"
                y1={yVal}
                x2="640"
                y2={yVal}
                stroke="#1B2535"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            ))}

            {/* Area and Line */}
            {points.length > 1 && (
              <>
                <path d={svgArea} fill="url(#chartGradient)" />
                <path d={svgPath} fill="none" stroke="#2F6FFF" strokeWidth="2.5" />
              </>
            )}

            {/* Dots */}
            {points.map((p, idx) => (
              <g key={idx} className="cursor-pointer">
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIndex === idx ? 6 : 3.5}
                  className="fill-[#080B12] stroke-neon-lime stroke-2 transition-all"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              </g>
            ))}
          </svg>

          {/* Tooltip on hover */}
          {hoveredIndex !== null && points[hoveredIndex] && (
            <div
              className="absolute pointer-events-none p-2 rounded-xl bg-[#0D1320] border border-[#263247] shadow-xl text-xs space-y-0.5 animate-in fade-in"
              style={{
                left: `${(points[hoveredIndex].x / 660) * 100}%`,
                top: "10px",
                transform: "translateX(-50%)",
              }}
            >
              <span className="text-[10px] text-[#94A3B8] font-mono block">
                {points[hoveredIndex].label}
              </span>
              <span className="font-heading font-bold text-neon-lime block">
                {points[hoveredIndex].val.toLocaleString()} interactions
              </span>
            </div>
          )}

          {/* X axis labels */}
          <div className="flex justify-between text-[10px] text-[#64748B] font-mono pt-2 px-4 border-t border-[#1B2535]">
            {points.map((p, idx) => (
              <span key={idx}>{p.label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Quick Actions + Top Assets + Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Create Cards */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center justify-between">
            <span>Actions rapides</span>
            <Sparkles className="w-4 h-4 text-neon-lime" />
          </h3>

          <div className="space-y-2.5">
            <Link
              href="/app/links/new"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
                  <Link2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    Nouveau lien court
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Réduction, UTM &amp; protection
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-neon-lime transition-colors" />
            </Link>

            <Link
              href="/app/qr-codes/new"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827] border border-[#263247] hover:border-signal-cyan/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-signal-cyan/10 border border-signal-cyan/20 flex items-center justify-center text-signal-cyan group-hover:scale-105 transition-transform">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    Créer un QR Code
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Couleurs, styles &amp; logos
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-signal-cyan transition-colors" />
            </Link>

            <Link
              href="/app/files/upload"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827] border border-[#263247] hover:border-purple-400/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform">
                  <Files className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    Partager un fichier
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Cloudflare R2 sécurisé
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-purple-400 transition-colors" />
            </Link>

            <Link
              href="/app/forms/new"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827] border border-[#263247] hover:border-emerald-400/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    Nouveau formulaire
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Collecte de leads &amp; avis
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-emerald-400 transition-colors" />
            </Link>
          </div>
        </div>

        {/* Top Assets Performance */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              Actifs les plus performants
            </h3>
            <Link
              href="/app/analytics"
              className="text-xs text-neon-lime hover:underline font-medium"
            >
              Voir tout
            </Link>
          </div>

          <div className="space-y-3">
            {/* Top Link */}
            {data?.topAssets.links[0] && (
              <div className="p-3 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center shrink-0">
                    <Link2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#F5F7FA] block truncate">
                      {data.topAssets.links[0].title}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono">
                      /{data.topAssets.links[0].slug}
                    </span>
                  </div>
                </div>
                <span className="font-heading font-bold text-xs text-neon-lime shrink-0 pl-2">
                  {data.topAssets.links[0].clicks.toLocaleString()} clics
                </span>
              </div>
            )}

            {/* Top QR */}
            {data?.topAssets.qrCodes[0] && (
              <div className="p-3 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-signal-cyan/10 text-signal-cyan flex items-center justify-center shrink-0">
                    <QrCode className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#F5F7FA] block truncate">
                      {data.topAssets.qrCodes[0].title}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono">
                      /{data.topAssets.qrCodes[0].slug}
                    </span>
                  </div>
                </div>
                <span className="font-heading font-bold text-xs text-signal-cyan shrink-0 pl-2">
                  {data.topAssets.qrCodes[0].scans.toLocaleString()} scans
                </span>
              </div>
            )}

            {/* Top File */}
            {data?.topAssets.files[0] && (
              <div className="p-3 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                    <Download className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#F5F7FA] block truncate">
                      {data.topAssets.files[0].title}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono">
                      /{data.topAssets.files[0].slug}
                    </span>
                  </div>
                </div>
                <span className="font-heading font-bold text-xs text-purple-400 shrink-0 pl-2">
                  {data.topAssets.files[0].downloads.toLocaleString()} dl
                </span>
              </div>
            )}

            {/* Top Form */}
            {data?.topAssets.forms[0] && (
              <div className="p-3 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#F5F7FA] block truncate">
                      {data.topAssets.forms[0].title}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono">
                      /{data.topAssets.forms[0].slug}
                    </span>
                  </div>
                </div>
                <span className="font-heading font-bold text-xs text-emerald-400 shrink-0 pl-2">
                  {data.topAssets.forms[0].submissions.toLocaleString()} rép.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Clock className="w-4 h-4 text-neon-lime" />
              <span>Activité récente</span>
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          <div className="space-y-3">
            {(data?.recentActivities || []).slice(0, 5).map((act) => (
              <div
                key={act.id}
                className="p-3 rounded-2xl bg-[#111827]/80 border border-[#263247]/60 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-medium text-[#F5F7FA] block truncate">
                    {act.title}
                  </span>
                  <span className="text-[10px] text-[#64748B] block truncate">
                    {act.detail}
                  </span>
                </div>
                <span className="text-[10px] text-[#94A3B8] font-mono shrink-0">
                  {act.timeAgo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
