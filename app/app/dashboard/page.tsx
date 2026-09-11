"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Sparkles,
  ExternalLink,
  Copy,
  Plus,
  TrendingUp,
  Clock,
  ChevronDown,
  MessageSquare,
  CheckCircle2,
  Share2,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { mockStats, mockPerformanceData, mockRecentActivities } from "@/lib/mockData";

export default function DashboardOverviewPage() {
  const { links, qrCodes, files, forms, showToast } = useDashboard();
  const [timeRange, setTimeRange] = useState<"today" | "7d" | "30d">("7d");
  const [metricTab, setMetricTab] = useState<"clicks" | "scans" | "downloads" | "responses">("clicks");
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copié : ${text}`);
  };

  // Sparkline data coordinates computation for smooth SVG curve
  const points = mockPerformanceData.map((d, index) => {
    const val = d[metricTab];
    // scale to 0-100 height
    const max = metricTab === "clicks" ? 3500 : metricTab === "scans" ? 1400 : metricTab === "downloads" ? 600 : 250;
    const y = 140 - (val / max) * 110;
    const x = 30 + index * 105;
    return { x, y, ...d };
  });

  const svgPath = points.reduce((acc, curr, i, arr) => {
    if (i === 0) return `M ${curr.x} ${curr.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + curr.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }, "");

  const svgArea = `${svgPath} L ${points[points.length - 1].x} 170 L ${points[0].x} 170 Z`;

  return (
    <div className="space-y-8">
      {/* 1. Header greeting (inspired by logip reference layout) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] tracking-tight">
              Bonjour, Ezeckiel
            </h1>
            <span className="text-xl">👋</span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            Voici la vue d'ensemble de vos liens, QR codes et formulaires cette semaine.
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
            className="flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Nouveau lien</span>
          </Link>
        </div>
      </div>

      {/* 2. Key Metrics Row (Inspiration style: cards with icons and delta tags) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Clicks */}
        <div
          onClick={() => setMetricTab("clicks")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "clicks"
              ? "border-neon-lime/60 shadow-[0_0_25px_rgba(199,255,0,0.08)]"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
              <Link2 className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{mockStats.clicksGrowth}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Total Clics Liens</p>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] mt-1">
            {mockStats.totalClicks.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#64748B] mt-2">vs. semaine précédente</p>
        </div>

        {/* QR Scans */}
        <div
          onClick={() => setMetricTab("scans")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "scans"
              ? "border-signal-cyan/60 shadow-[0_0_25px_rgba(56,189,248,0.08)]"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-signal-cyan">
              <QrCode className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{mockStats.scansGrowth}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Scans QR Dynamiques</p>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] mt-1">
            {mockStats.totalScans.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#64748B] mt-2">vs. semaine précédente</p>
        </div>

        {/* Downloads */}
        <div
          onClick={() => setMetricTab("downloads")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "downloads"
              ? "border-violet-500/60 shadow-[0_0_25px_rgba(139,92,246,0.08)]"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#8B5CF6]">
              <Files className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
              <ArrowDownRight className="w-3 h-3" />
              {mockStats.downloadsGrowth}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Fichiers Téléchargés</p>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] mt-1">
            {mockStats.totalDownloads.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#64748B] mt-2">vs. semaine précédente</p>
        </div>

        {/* Form Responses */}
        <div
          onClick={() => setMetricTab("responses")}
          className={`p-5 rounded-2xl bg-[#0D1320] border transition-all cursor-pointer ${
            metricTab === "responses"
              ? "border-amber-500/60 shadow-[0_0_25px_rgba(245,158,11,0.08)]"
              : "border-[#263247] hover:border-[#2A364A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#F59E0B]">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" />+{mockStats.responsesGrowth}%
            </span>
          </div>
          <p className="text-xs font-medium text-[#94A3B8]">Réponses Formulaires</p>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] mt-1">
            {mockStats.totalResponses.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#64748B] mt-2">vs. semaine précédente</p>
        </div>
      </div>

      {/* 3. Main Split Grid: Interactive Performance Chart + Right Column (inspired by screenshot) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Chart & Top Assets */}
        <div className="lg:col-span-8 space-y-8">
          {/* Performance Chart Card */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#F5F7FA]">
                  Performance globale
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  Évolution des {metricTab === "clicks" ? "clics" : metricTab === "scans" ? "scans QR" : metricTab === "downloads" ? "téléchargements" : "réponses"} sur la période
                </p>
              </div>

              {/* Chart Metric Selectors */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#111827] border border-[#263247]">
                {(["clicks", "scans", "downloads", "responses"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setMetricTab(tab)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize transition-colors ${
                      metricTab === tab
                        ? "bg-neon-lime text-obsidian font-semibold"
                        : "text-[#94A3B8] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {tab === "clicks" ? "Clics" : tab === "scans" ? "Scans" : tab === "downloads" ? "Fichiers" : "Formulaires"}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom SVG Responsive Line Chart with Tooltip */}
            <div className="relative w-full h-56">
              <svg viewBox="0 0 700 180" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2F6FFF" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2F6FFF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal lines */}
                <line x1="30" y1="30" x2="660" y2="30" stroke="#1B2535" strokeDasharray="3 3" />
                <line x1="30" y1="75" x2="660" y2="75" stroke="#1B2535" strokeDasharray="3 3" />
                <line x1="30" y1="120" x2="660" y2="120" stroke="#1B2535" strokeDasharray="3 3" />
                <line x1="30" y1="165" x2="660" y2="165" stroke="#263247" />

                {/* Gradient area */}
                <path d={svgArea} fill="url(#chartGradient)" />

                {/* Smooth Curve */}
                <path
                  d={svgPath}
                  fill="none"
                  stroke="#2F6FFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Interactive Points */}
                {points.map((p, i) => (
                  <g key={i}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={hoveredPoint === i ? 6 : 4}
                      fill={hoveredPoint === i ? "#2F6FFF" : "#080B12"}
                      stroke="#2F6FFF"
                      strokeWidth="2.5"
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredPoint(i)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    <text
                      x={p.x}
                      y="180"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {p.day} Sep
                    </text>
                  </g>
                ))}
              </svg>

              {/* Floating Tooltip if point hovered */}
              {hoveredPoint !== null && (
                <div
                  className="absolute p-2.5 rounded-xl bg-[#111827] border border-neon-lime/40 shadow-xl pointer-events-none text-xs z-20 animate-in fade-in zoom-in-95"
                  style={{
                    left: `${(points[hoveredPoint].x / 700) * 100}%`,
                    top: `${points[hoveredPoint].y - 30}px`,
                    transform: "translate(-50%, -100%)",
                  }}
                >
                  <p className="text-[10px] text-[#94A3B8] font-mono">
                    {points[hoveredPoint].date}
                  </p>
                  <p className="font-heading font-bold text-neon-lime text-sm">
                    {points[hoveredPoint][metricTab].toLocaleString()} {metricTab}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Top Performing Assets Table */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                  Actifs les plus performants
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  Vos liens et QR codes cumulant le plus de trafic
                </p>
              </div>
              <Link
                href="/app/links"
                className="text-xs font-semibold text-neon-lime hover:underline flex items-center gap-1"
              >
                Voir tout <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                    <th className="pb-3 pl-2">Nom &amp; Type</th>
                    <th className="pb-3">Cible</th>
                    <th className="pb-3 text-right">Trafic</th>
                    <th className="pb-3 text-right">Statut</th>
                    <th className="pb-3 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2535]">
                  {links.slice(0, 3).map((item) => (
                    <tr key={item.id} className="hover:bg-[#111827]/50 transition-colors group">
                      <td className="py-3 pl-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime shrink-0">
                            <Link2 className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="font-semibold text-[#F5F7FA]">{item.title}</p>
                            <p className="text-[11px] text-neon-lime font-mono">
                              {item.domain}/{item.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-[#94A3B8] max-w-[180px] truncate">
                        {item.destination}
                      </td>
                      <td className="py-3 text-right font-heading font-bold text-[#F5F7FA]">
                        {item.clicks.toLocaleString()}
                      </td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Actif
                        </span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        <button
                          onClick={() => copyToClipboard(`https://${item.domain}/${item.slug}`)}
                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                          title="Copier le lien"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Quick Actions & Live Activity Stream (inspired by right column of screenshot) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Actions Panel */}
          <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247]">
            <h3 className="font-heading font-bold text-sm text-[#F5F7FA] mb-3">
              Actions rapides
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/app/links/new"
                className="p-3 rounded-2xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-left transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-neon-lime mb-2 group-hover:scale-105 transition-transform">
                  <Link2 className="w-4 h-4" />
                </div>
                <p className="font-heading font-semibold text-xs text-[#F5F7FA]">Lien court</p>
                <p className="text-[10px] text-[#64748B]">Créer une URL</p>
              </Link>

              <Link
                href="/app/qr-codes/new"
                className="p-3 rounded-2xl bg-[#111827] border border-[#263247] hover:border-signal-cyan/40 text-left transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-signal-cyan mb-2 group-hover:scale-105 transition-transform">
                  <QrCode className="w-4 h-4" />
                </div>
                <p className="font-heading font-semibold text-xs text-[#F5F7FA]">QR Code</p>
                <p className="text-[10px] text-[#64748B]">Générer un SVG</p>
              </Link>

              <Link
                href="/app/files/upload"
                className="p-3 rounded-2xl bg-[#111827] border border-[#263247] hover:border-violet-500/40 text-left transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-[#8B5CF6] mb-2 group-hover:scale-105 transition-transform">
                  <Files className="w-4 h-4" />
                </div>
                <p className="font-heading font-semibold text-xs text-[#F5F7FA]">Fichier</p>
                <p className="text-[10px] text-[#64748B]">Partager un zip/pdf</p>
              </Link>

              <Link
                href="/app/forms/new"
                className="p-3 rounded-2xl bg-[#111827] border border-[#263247] hover:border-amber-500/40 text-left transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-[#F59E0B] mb-2 group-hover:scale-105 transition-transform">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
                <p className="font-heading font-semibold text-xs text-[#F5F7FA]">Formulaire</p>
                <p className="text-[10px] text-[#64748B]">Sondage / lead</p>
              </Link>
            </div>
          </div>

          {/* Activity Feed (matching Right Panel style of screenshot) */}
          <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-sm text-[#F5F7FA]">
                Activité récente
              </h3>
              <span className="text-[10px] font-semibold text-neon-lime">Temps réel</span>
            </div>

            <div className="space-y-4">
              {mockRecentActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime shrink-0">
                    {act.actor.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[#F5F7FA] font-medium leading-tight">
                      <span className="font-semibold text-neon-lime">{act.actor.name}</span> a mis à jour{" "}
                      <span className="text-[#F5F7FA]">{act.title}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-[#64748B]">{act.timestamp}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#111827] border border-[#263247] text-emerald-400 font-mono">
                        {act.metric}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Share Link Box */}
            <div className="mt-5 pt-4 border-t border-[#1B2535]">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-[#111827] border border-[#263247]">
                <Share2 className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                <input
                  type="text"
                  readOnly
                  value={typeof window !== "undefined" ? `${window.location.origin}/r/promo-ete` : "/r/promo-ete"}
                  className="bg-transparent text-[11px] text-[#F5F7FA] font-mono focus:outline-none w-full truncate"
                />
                <button
                  onClick={() =>
                    copyToClipboard(
                      typeof window !== "undefined"
                        ? `${window.location.origin}/r/promo-ete`
                        : "https://blipzy.vercel.app/r/promo-ete"
                    )
                  }
                  className="px-2 py-1 rounded-lg bg-neon-lime text-obsidian text-[10px] font-semibold shrink-0 hover:bg-lime-hover transition-colors"
                >
                  Copier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
