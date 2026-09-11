"use client";

import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Globe,
  Smartphone,
  Monitor,
  Share2,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { mockStats } from "@/lib/mockData";

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  const deviceDistribution = [
    { name: "Mobile (iOS & Android)", percentage: 68, count: "16,926", color: "#C7FF00" },
    { name: "Desktop (Chrome, Safari, Edge)", percentage: 26, count: "6,471", color: "#38BDF8" },
    { name: "Tablette", percentage: 6, count: "1,495", color: "#8B5CF6" },
  ];

  const topCountries = [
    { country: "France", code: "FR", percentage: 54, count: "13,441" },
    { country: "Belgique", code: "BE", percentage: 18, count: "4,480" },
    { country: "Suisse", code: "CH", percentage: 12, count: "2,987" },
    { country: "Canada", code: "CA", percentage: 9, count: "2,240" },
    { country: "Autres", code: "WW", percentage: 7, count: "1,744" },
  ];

  const topReferrers = [
    { name: "WhatsApp & Messageries", percentage: 48, clicks: "11,948" },
    { name: "Instagram Bio & Stories", percentage: 24, clicks: "5,974" },
    { name: "QR Codes physique (affiches)", percentage: 16, clicks: "3,982" },
    { name: "Recherche directe & Liens email", percentage: 12, clicks: "2,988" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Analytics détaillés
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Visualisez les sources de trafic, les appareils et la répartition géographique de votre audience.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0D1320] border border-[#263247]">
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                period === p
                  ? "bg-[#111827] text-[#F5F7FA] shadow-sm border border-[#263247]"
                  : "text-[#64748B] hover:text-[#94A3B8]"
              }`}
            >
              {p === "7d" ? "7 derniers jours" : p === "30d" ? "30 derniers jours" : "Trimestre"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Devices + Countries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Device breakdown */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              Répartition par appareil
            </h3>
            <Smartphone className="w-4 h-4 text-neon-lime" />
          </div>

          <div className="space-y-3 pt-2">
            {deviceDistribution.map((d) => (
              <div key={d.name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#F5F7FA] font-medium">{d.name}</span>
                  <span className="text-neon-lime font-mono font-semibold">
                    {d.percentage}% ({d.count})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${d.percentage}%`, backgroundColor: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic breakdown */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              Top Pays &amp; Régions
            </h3>
            <Globe className="w-4 h-4 text-signal-cyan" />
          </div>

          <div className="space-y-3 pt-2">
            {topCountries.map((c) => (
              <div key={c.country} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#F5F7FA] font-medium flex items-center gap-2">
                    <span className="w-5 text-[10px] font-mono text-[#64748B]">{c.code}</span>
                    {c.country}
                  </span>
                  <span className="text-signal-cyan font-mono font-semibold">
                    {c.percentage}% ({c.count})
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

      {/* Top Referrers */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
          Canaux d'acquisition et référents
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Canal</th>
                <th className="pb-3 text-right">Part du trafic</th>
                <th className="pb-3 text-right pr-2">Clics enregistrés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2535]">
              {topReferrers.map((ref) => (
                <tr key={ref.name} className="hover:bg-[#111827]/40 transition-colors">
                  <td className="py-3.5 pl-2 font-medium text-[#F5F7FA]">{ref.name}</td>
                  <td className="py-3.5 text-right font-mono text-neon-lime">{ref.percentage}%</td>
                  <td className="py-3.5 text-right pr-2 font-heading font-bold text-[#F5F7FA]">
                    {ref.clicks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
