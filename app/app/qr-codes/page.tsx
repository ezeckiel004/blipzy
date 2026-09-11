"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  QrCode,
  Search,
  Plus,
  Download,
  Copy,
  ExternalLink,
  Trash2,
  Share2,
  CheckCircle2,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function QRCodesPage() {
  const { qrCodes, deleteQRCode, showToast } = useDashboard();
  const [search, setSearch] = useState("");

  const filteredQRs = qrCodes.filter(
    (qr) =>
      qr.name.toLowerCase().includes(search.toLowerCase()) ||
      qr.destination.toLowerCase().includes(search.toLowerCase())
  );

  const handleDownload = (name: string) => {
    showToast(`Téléchargement de ${name}.svg lancé !`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#18202E]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7F2]">
            QR Codes dynamiques
          </h1>
          <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
            Modifiez la destination à tout moment sans jamais réimprimer vos supports physiques.
          </p>
        </div>

        <Link
          href="/app/qr-codes/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Créer un QR Code</span>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
          <input
            type="text"
            placeholder="Rechercher un QR code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1321] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime/40"
          />
        </div>
      </div>

      {/* Grid of Dynamic QR Codes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQRs.map((qr) => (
          <div
            key={qr.id}
            className="p-5 rounded-3xl bg-[#0D1321] border border-[#202938] hover:border-[#2A364A] transition-all flex flex-col justify-between space-y-4 group"
          >
            <div>
              {/* Card Top: Title & Status */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neon-lime" />
                  <span className="text-[11px] font-semibold text-neon-lime uppercase tracking-wider">
                    Dynamique
                  </span>
                </div>
                <span className="text-[10px] text-[#667085] font-mono">
                  {qr.createdAt}
                </span>
              </div>

              {/* QR Preview Block */}
              <div className="p-6 rounded-2xl bg-[#111827] border border-[#202938] flex flex-col items-center justify-center relative overflow-hidden mb-4 group-hover:border-neon-lime/30 transition-colors">
                <div className="w-32 h-32 p-3 bg-white rounded-xl shadow-lg flex items-center justify-center">
                  {/* Stylized QR Vector */}
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Corners */}
                    <rect x="5" y="5" width="30" height="30" rx="4" fill="#080B12" />
                    <rect x="11" y="11" width="18" height="18" rx="2" fill="#FFFFFF" />
                    <rect x="15" y="15" width="10" height="10" rx="1" fill="#080B12" />

                    <rect x="65" y="5" width="30" height="30" rx="4" fill="#080B12" />
                    <rect x="71" y="11" width="18" height="18" rx="2" fill="#FFFFFF" />
                    <rect x="75" y="15" width="10" height="10" rx="1" fill="#080B12" />

                    <rect x="5" y="65" width="30" height="30" rx="4" fill="#080B12" />
                    <rect x="11" y="71" width="18" height="18" rx="2" fill="#FFFFFF" />
                    <rect x="15" y="75" width="10" height="10" rx="1" fill="#080B12" />

                    {/* Data matrix dots */}
                    <rect x="45" y="10" width="8" height="8" rx="1" fill="#080B12" />
                    <rect x="45" y="25" width="8" height="8" rx="1" fill="#080B12" />
                    <rect x="10" y="45" width="8" height="8" rx="1" fill="#080B12" />
                    <rect x="25" y="45" width="8" height="8" rx="1" fill="#080B12" />
                    <rect x="40" y="45" width="20" height="12" rx="1" fill="#080B12" />
                    <rect x="68" y="45" width="12" height="12" rx="1" fill="#080B12" />
                    <rect x="45" y="65" width="12" height="8" rx="1" fill="#080B12" />
                    <rect x="65" y="65" width="8" height="20" rx="1" fill="#080B12" />
                    <rect x="80" y="75" width="12" height="12" rx="1" fill="#080B12" />
                  </svg>
                </div>
                <p className="mt-3 font-mono text-[10px] text-[#667085] truncate max-w-[200px]">
                  {qr.destination}
                </p>
              </div>

              {/* Title & Scan Metrics */}
              <div>
                <h3 className="font-heading font-bold text-base text-[#F5F7F2]">
                  {qr.name}
                </h3>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#18202E]">
                  <span className="text-xs text-[#98A2B3]">Scans comptabilisés</span>
                  <span className="font-heading font-bold text-sm text-neon-lime">
                    {qr.scans.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Bottom Bar */}
            <div className="pt-3 border-t border-[#18202E] flex items-center justify-between gap-2">
              <button
                onClick={() => handleDownload(qr.name)}
                className="flex-1 py-1.5 px-3 rounded-xl bg-[#111827] border border-[#202938] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7F2] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> SVG / PNG
              </button>
              <button
                onClick={() => deleteQRCode(qr.id)}
                className="p-2 rounded-xl text-[#667085] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                title="Supprimer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
