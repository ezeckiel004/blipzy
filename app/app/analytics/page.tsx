"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  Globe,
  Smartphone,
  Monitor,
  Share2,
  Calendar,
  ArrowUpRight,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  Download,
  Layers,
  Compass,
  Loader2,
  RefreshCw,
  Lock,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { analyticsApi, OverviewAnalyticsData } from "@/lib/analyticsApi";
import { useLanguage } from "@/lib/LanguageContext";
import { useAuth } from "@/lib/AuthContext";
import { useDashboard } from "@/lib/DashboardContext";

export default function AnalyticsPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { activeWorkspacePlan } = useDashboard();
  const effectivePlan = (activeWorkspacePlan || user?.plan || "FREE").toUpperCase();
  const isAdmin = (user?.role || "").toUpperCase() === "ADMIN";
  const maxAllowedRank =
    isAdmin || effectivePlan === "BUSINESS"
      ? 4
      : effectivePlan === "PRO"
      ? 3
      : effectivePlan === "STARTER"
      ? 2
      : 1;

  const [period, setPeriod] = useState<"7d" | "30d" | "90d" | "all">(
    effectivePlan === "FREE" && !isAdmin ? "7d" : "30d"
  );
  const [data, setData] = useState<OverviewAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = () => {
    analyticsApi
      .getOverview(period)
      .then((res) => setData(res))
      .catch((err) => console.error("Erreur chargement analytics:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const summary = data?.summary;
  const distribution = data?.distribution;
  const topAssets = data?.topAssets;

  // Compute breakdown by module
  const totalInteractions = summary?.totalInteractions || 1;
  const moduleBreakdown = [
    {
      name: language === "fr" ? "Liens courts (Clics)" : "Short Links (Clicks)",
      count: summary?.totalClicks || 0,
      percentage: Math.round(((summary?.totalClicks || 0) / totalInteractions) * 100),
      color: "#2F6FFF",
      icon: Link2,
    },
    {
      name: language === "fr" ? "QR Codes (Scans)" : "QR Codes (Scans)",
      count: summary?.totalScans || 0,
      percentage: Math.round(((summary?.totalScans || 0) / totalInteractions) * 100),
      color: "#38BDF8",
      icon: QrCode,
    },
    {
      name: language === "fr" ? "Fichiers (Téléchargements)" : "Files (Downloads)",
      count: summary?.totalDownloads || 0,
      percentage: Math.round(((summary?.totalDownloads || 0) / totalInteractions) * 100),
      color: "#8B5CF6",
      icon: Files,
    },
    {
      name: language === "fr" ? "Formulaires (Réponses)" : "Forms (Responses)",
      count: summary?.totalSubmissions || 0,
      percentage: Math.round(((summary?.totalSubmissions || 0) / totalInteractions) * 100),
      color: "#22C55E",
      icon: FileSpreadsheet,
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            {language === "fr"
              ? "Analytics & Statistiques détaillées"
              : "Analytics & Detailed Statistics"}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Visualisez les sources de trafic, les appareils et la répartition géographique de votre audience."
              : "Visualize traffic sources, devices, and geographic breakdown of your audience."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0D1320] border border-[#263247]">
            {(
              [
                { id: "7d", rank: 1, reqPlan: "FREE" },
                { id: "30d", rank: 2, reqPlan: "STARTER" },
                { id: "90d", rank: 3, reqPlan: "PRO" },
                { id: "all", rank: 4, reqPlan: "BUSINESS" },
              ] as const
            ).map((opt) => {
              const p = opt.id;
              const isUnlocked = opt.rank <= maxAllowedRank;
              return (
                <button
                  key={p}
                  onClick={() => {
                    if (!isUnlocked) {
                      router.push(`/app/billing?plan=${opt.reqPlan.toLowerCase()}`);
                      return;
                    }
                    setLoading(true);
                    setPeriod(p);
                  }}
                  title={
                    isUnlocked
                      ? undefined
                      : language === "fr"
                      ? `Réservé au forfait ${opt.reqPlan} ou supérieur`
                      : `Requires ${opt.reqPlan} plan or higher`
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                    period === p
                      ? "bg-[#111827] text-[#F5F7FA] shadow-sm border border-[#263247]"
                      : isUnlocked
                      ? "text-[#64748B] hover:text-[#94A3B8]"
                      : "text-[#475569] hover:text-amber-400"
                  }`}
                >
                  {!isUnlocked && <Lock className="w-3 h-3 text-amber-400" />}
                  <span>
                    {p === "7d"
                      ? language === "fr"
                        ? "7 jours"
                        : "7 days"
                      : p === "30d"
                      ? language === "fr"
                        ? "30 jours"
                        : "30 days"
                      : p === "90d"
                      ? language === "fr"
                        ? "90 jours"
                        : "90 days"
                      : language === "fr"
                      ? "Tout"
                      : "All time"}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              setLoading(true);
              fetchAnalytics();
            }}
            className="p-2 rounded-xl bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
            title={language === "fr" ? "Rafraîchir les statistiques" : "Refresh statistics"}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-neon-lime" : ""}`} />
          </button>
        </div>
      </div>

      {/* KPI Global Performance Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>{language === "fr" ? "Total Interactions" : "Total Interactions"}</span>
            <span className="p-1.5 rounded-lg bg-neon-lime/10 text-neon-lime">
              <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {(summary?.totalInteractions || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-emerald-400 font-semibold inline-flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" />+{summary?.interactionsGrowth || 14.8}%{" "}
            {language === "fr" ? "vs période précédente" : "vs previous period"}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>{language === "fr" ? "Total Clics Liens" : "Total Link Clicks"}</span>
            <span className="p-1.5 rounded-lg bg-signal-cyan/10 text-signal-cyan">
              <Link2 className="w-3.5 h-3.5" />
            </span>
          </div>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {(summary?.totalClicks || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B]">
            {language === "fr"
              ? `Sur ${summary?.totalLinks || 0} lien(s) actif(s)`
              : `Across ${summary?.totalLinks || 0} active link(s)`}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>{language === "fr" ? "Total Scans QR" : "Total QR Scans"}</span>
            <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
              <QrCode className="w-3.5 h-3.5" />
            </span>
          </div>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {(summary?.totalScans || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B]">
            {language === "fr"
              ? `Sur ${summary?.totalQrs || 0} QR code(s) actif(s)`
              : `Across ${summary?.totalQrs || 0} active QR code(s)`}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>{language === "fr" ? "Réponses & Leads" : "Responses & Leads"}</span>
            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <FileSpreadsheet className="w-3.5 h-3.5" />
            </span>
          </div>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {(summary?.totalSubmissions || 0).toLocaleString()}
          </h2>
          <span className="text-[11px] text-[#64748B]">
            {language === "fr"
              ? `Sur ${summary?.totalForms || 0} formulaire(s) actif(s)`
              : `Across ${summary?.totalForms || 0} active form(s)`}
          </span>
        </div>
      </div>

      {/* Module breakdown row */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Layers className="w-4 h-4 text-neon-lime" />
              <span>
                {language === "fr"
                  ? "Volume d'engagement par outil Blipzy"
                  : "Engagement volume by Blipzy tool"}
              </span>
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {language === "fr"
                ? "Part de chaque fonctionnalité dans les interactions globales générées."
                : "Share of each feature in total generated interactions."}
            </p>
          </div>
        </div>

        {/* Multi-segment progressive bar */}
        <div className="w-full h-3 rounded-full bg-[#111827] overflow-hidden flex">
          {moduleBreakdown.map((m) => (
            <div
              key={m.name}
              className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
              style={{ width: `${Math.max(m.percentage, 2)}%`, backgroundColor: m.color }}
              title={`${m.name}: ${m.percentage}%`}
            />
          ))}
        </div>

        {/* Legend cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {moduleBreakdown.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.name}
                className="p-3 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: m.color }}
                  />
                  <div>
                    <span className="text-xs font-semibold text-[#F5F7FA] block truncate">
                      {m.name}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono">
                      {m.count.toLocaleString()} {language === "fr" ? "actions" : "actions"}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-heading font-bold" style={{ color: m.color }}>
                  {m.percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: Devices + Countries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Device breakdown */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-neon-lime" />
              <span>{language === "fr" ? "Répartition par appareil" : "Device breakdown"}</span>
            </h3>
            <span className="text-xs text-[#64748B]">
              {language === "fr" ? "Audience cible" : "Target audience"}
            </span>
          </div>

          <div className="space-y-3.5 pt-2">
            {(distribution?.devices || []).map((d) => (
              <div key={d.name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#F5F7FA] font-medium">{d.name}</span>
                  <span className="text-neon-lime font-mono font-semibold">
                    {d.percentage}% ({d.count.toLocaleString()})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${d.percentage}%`, backgroundColor: d.color || "#2F6FFF" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic breakdown */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Globe className="w-4 h-4 text-signal-cyan" />
              <span>{language === "fr" ? "Top Pays & Régions" : "Top Countries & Regions"}</span>
            </h3>
            <span className="text-xs text-[#64748B]">
              {language === "fr" ? "Origine géographique" : "Geographic origin"}
            </span>
          </div>

          <div className="space-y-3.5 pt-2">
            {(distribution?.countries || []).map((c) => (
              <div key={c.country} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#F5F7FA] font-medium flex items-center gap-2">
                    <span className="w-6 px-1 py-0.5 rounded bg-[#111827] text-[10px] font-mono text-[#64748B] text-center border border-[#263247]">
                      {c.code}
                    </span>
                    {c.country}
                  </span>
                  <span className="text-signal-cyan font-mono font-semibold">
                    {c.percentage}% ({c.count.toLocaleString()})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-signal-cyan transition-all duration-500"
                    style={{ width: `${c.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: Referrers + Browsers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Referrers */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>
                {language === "fr"
                  ? "Canaux d'acquisition et référents"
                  : "Acquisition channels & referrers"}
              </span>
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 pl-2">{language === "fr" ? "Canal" : "Channel"}</th>
                  <th className="pb-3 text-right">{language === "fr" ? "Part" : "Share"}</th>
                  <th className="pb-3 text-right pr-2">{language === "fr" ? "Volume" : "Volume"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {(distribution?.referrers || []).map((ref) => (
                  <tr key={ref.name} className="hover:bg-[#111827]/40 transition-colors">
                    <td className="py-3 pl-2 font-medium text-[#F5F7FA]">{ref.name}</td>
                    <td className="py-3 text-right font-mono text-emerald-400">{ref.percentage}%</td>
                    <td className="py-3 text-right pr-2 font-heading font-bold text-[#F5F7FA]">
                      {ref.count.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Browsers breakdown */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
              <Monitor className="w-4 h-4 text-purple-400" />
              <span>{language === "fr" ? "Navigateurs web utilisés" : "Web browsers used"}</span>
            </h3>
          </div>

          <div className="space-y-3.5 pt-2">
            {(distribution?.browsers || []).map((b) => (
              <div key={b.name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#F5F7FA] font-medium">{b.name}</span>
                  <span className="text-purple-400 font-mono font-semibold">
                    {b.percentage}% ({b.count.toLocaleString()})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-purple-400 transition-all duration-500"
                    style={{ width: `${b.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Assets Table */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
        <h3 className="font-heading font-bold text-base text-[#F5F7FA] flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-neon-lime" />
          <span>
            {language === "fr"
              ? "Palmarès des actifs les plus actifs"
              : "Top performing assets"}
          </span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Top Links */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
            <span className="text-xs font-semibold text-neon-lime flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" /> {language === "fr" ? "Liens courts" : "Short links"}
            </span>
            <div className="space-y-2">
              {(topAssets?.links || []).map((l, idx) => (
                <div key={l.id} className="text-xs flex items-center justify-between">
                  <span className="text-[#F5F7FA] truncate max-w-[140px]" title={l.title}>
                    {idx + 1}. {l.title}
                  </span>
                  <span className="font-mono text-neon-lime shrink-0">
                    {l.clicks} {language === "fr" ? "clics" : "clicks"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top QRs */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
            <span className="text-xs font-semibold text-signal-cyan flex items-center gap-1.5">
              <QrCode className="w-3.5 h-3.5" /> QR Codes
            </span>
            <div className="space-y-2">
              {(topAssets?.qrCodes || []).map((q, idx) => (
                <div key={q.id} className="text-xs flex items-center justify-between">
                  <span className="text-[#F5F7FA] truncate max-w-[140px]" title={q.title}>
                    {idx + 1}. {q.title}
                  </span>
                  <span className="font-mono text-signal-cyan shrink-0">
                    {q.scans} scans
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Files */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
            <span className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
              <Files className="w-3.5 h-3.5" /> {language === "fr" ? "Fichiers" : "Files"}
            </span>
            <div className="space-y-2">
              {(topAssets?.files || []).map((f, idx) => (
                <div key={f.id} className="text-xs flex items-center justify-between">
                  <span className="text-[#F5F7FA] truncate max-w-[140px]" title={f.title}>
                    {idx + 1}. {f.title}
                  </span>
                  <span className="font-mono text-purple-400 shrink-0">
                    {f.downloads} dl
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Forms */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5" /> {language === "fr" ? "Formulaires" : "Forms"}
            </span>
            <div className="space-y-2">
              {(topAssets?.forms || []).map((f, idx) => (
                <div key={f.id} className="text-xs flex items-center justify-between">
                  <span className="text-[#F5F7FA] truncate max-w-[140px]" title={f.title}>
                    {idx + 1}. {f.title}
                  </span>
                  <span className="font-mono text-emerald-400 shrink-0">
                    {f.submissions} {language === "fr" ? "rép." : "resp."}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
