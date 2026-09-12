"use client";

import React, { useState, useEffect } from "react";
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
  BarChart2,
  Globe,
  FileText,
  Wifi,
  Contact,
  MessageCircle,
  Mail,
  Phone,
  MessageSquare,
  Loader2,
  AlertCircle,
  Eye,
  Lock,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { qrCodesApi, QrCodeItem, QrCodeType, getBaseUrl } from "@/lib/qrCodesApi";
import { QrCodeCanvas } from "@/components/dashboard/QrCodeCanvas";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function QRCodesPage() {
  const { showToast } = useDashboard();
  const [qrCodes, setQrCodes] = useState<QrCodeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchQrCodes = async () => {
    try {
      setLoading(true);
      const data = await qrCodesApi.getAll();
      setQrCodes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("fetchQrCodes error:", err);
      setQrCodes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQrCodes();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Supprimer définitivement le QR Code « ${title} » ?`)) return;
    try {
      await qrCodesApi.delete(id);
      setQrCodes((prev) => (Array.isArray(prev) ? prev.filter((q) => q.id !== id) : []));
      showToast("QR code supprimé avec succès.", "success");
    } catch {
      showToast("Erreur lors de la suppression.", "error");
    }
  };

  const handleCopyLink = (qr: QrCodeItem) => {
    const url = qr.isDynamic
      ? qrCodesApi.getScanUrl(qr.slug)
      : qr.destinationUrl || qr.content;

    navigator.clipboard.writeText(url);
    setCopiedId(qr.id);
    showToast("Lien copié dans le presse-papier !", "success");
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownload = async (qr: QrCodeItem, format: "png" | "svg" = "png") => {
    try {
      const scanTarget = qr.isDynamic
        ? qrCodesApi.getScanUrl(qr.slug)
        : qr.destinationUrl || qr.content;

      await downloadStyledQr({
        title: qr.title,
        data: scanTarget,
        foreground: qr.foreground,
        background: qr.background,
        dotStyle: qr.dotStyle,
        cornerStyle: qr.cornerStyle,
        logoUrl: qr.logoUrl,
        errorCorrection: qr.errorCorrection,
        format,
        size: 1024,
      });
      showToast(`Téléchargement ${format.toUpperCase()} (HD 1024px) réussi !`, "success");
    } catch {
      showToast("Erreur lors du téléchargement.", "error");
    }
  };

  const getTypeIcon = (type: QrCodeType) => {
    switch (type) {
      case "URL":
        return <Globe className="w-3.5 h-3.5 text-blue-400" />;
      case "TEXT":
        return <FileText className="w-3.5 h-3.5 text-amber-400" />;
      case "WIFI":
        return <Wifi className="w-3.5 h-3.5 text-emerald-400" />;
      case "VCARD":
        return <Contact className="w-3.5 h-3.5 text-purple-400" />;
      case "WHATSAPP":
        return <MessageCircle className="w-3.5 h-3.5 text-green-500" />;
      case "EMAIL":
        return <Mail className="w-3.5 h-3.5 text-cyan-400" />;
      case "PHONE":
        return <Phone className="w-3.5 h-3.5 text-rose-400" />;
      case "SMS":
        return <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />;
      default:
        return <QrCode className="w-3.5 h-3.5 text-neon-lime" />;
    }
  };

  const safeList = Array.isArray(qrCodes) ? qrCodes : [];
  const filteredQRs = safeList.filter((qr) => {
    if (!qr || typeof qr !== "object") return false;
    const title = qr.title || "";
    const content = qr.content || "";
    const slug = qr.slug || "";
    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      content.toLowerCase().includes(search.toLowerCase()) ||
      slug.toLowerCase().includes(search.toLowerCase());

    const matchesType = typeFilter === "ALL" || qr.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            QR Codes Intelligents
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Générez, personnalisez et suivez vos QR Codes dynamiques multi-formats en temps réel.
          </p>
        </div>

        <Link
          href="/app/qr-codes/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Créer un QR Code</span>
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Rechercher un QR code, URL, texte..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>

        {/* Type Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["ALL", "URL", "WIFI", "VCARD", "WHATSAPP", "TEXT"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors shrink-0 ${
                typeFilter === t
                  ? "bg-neon-lime text-obsidian font-semibold"
                  : "bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              {t === "ALL" ? "Tous" : t}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto mb-3" />
          <p className="text-xs text-[#94A3B8]">Chargement de vos QR codes...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredQRs.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-neon-lime/10 text-neon-lime flex items-center justify-center mx-auto">
            <QrCode className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              {search || typeFilter !== "ALL" ? "Aucun QR code trouvé" : "Aucun QR Code créé pour le moment"}
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-sm mx-auto mt-1">
              Générez votre premier QR code dynamique pour vos cartes de visite, menus, connexions Wi-Fi ou liens de redirection.
            </p>
          </div>
          <Link
            href="/app/qr-codes/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Créer mon premier QR Code</span>
          </Link>
        </div>
      )}

      {/* Grid of QR Codes */}
      {!loading && filteredQRs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQRs.map((qr) => {
            const scanTarget = qr.isDynamic
              ? qrCodesApi.getScanUrl(qr.slug)
              : qr.destinationUrl || qr.content;

            return (
              <div
                key={qr.id}
                className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] hover:border-[#2A364A] transition-all flex flex-col justify-between space-y-4 group"
              >
                <div>
                  {/* Card Top: Status & Type */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          qr.isActive ? "bg-neon-lime" : "bg-zinc-500"
                        }`}
                      />
                      <span className="text-[11px] font-semibold text-neon-lime uppercase tracking-wider">
                        {qr.isDynamic ? "Dynamique" : "Statique"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {qr.hasPassword && (
                        <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Protégé
                        </span>
                      )}
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111827] border border-[#263247] text-[10px] font-medium text-[#F5F7FA]">
                        {getTypeIcon(qr.type)}
                        <span>{qr.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* QR Preview Block */}
                  <Link
                    href={`/app/qr-codes/${qr.id}`}
                    className="p-5 rounded-2xl bg-[#111827] border border-[#263247] flex flex-col items-center justify-center relative overflow-hidden mb-4 group-hover:border-neon-lime/30 transition-colors"
                  >
                    <div
                      className="p-3 rounded-xl shadow-lg flex items-center justify-center transition-transform group-hover:scale-105"
                      style={{ backgroundColor: qr.background || "#FFFFFF" }}
                    >
                      <QrCodeCanvas
                        data={scanTarget}
                        size={120}
                        foreground={qr.foreground || "#080B12"}
                        background={qr.background || "#FFFFFF"}
                        dotStyle={qr.dotStyle || "square"}
                        cornerSquareStyle={qr.cornerStyle || "square"}
                        cornerDotStyle={qr.cornerStyle === "DOT" ? "dot" : "square"}
                        logoUrl={qr.logoUrl || undefined}
                        errorCorrection={(qr.errorCorrection as any) || (qr.logoUrl ? "H" : "M")}
                      />
                    </div>
                    <p className="mt-3 font-mono text-[10px] text-[#64748B] truncate max-w-[220px]">
                      {qr.content}
                    </p>
                  </Link>

                  {/* Title & Scan Metrics */}
                  <div>
                    <Link
                      href={`/app/qr-codes/${qr.id}`}
                      className="font-heading font-bold text-base text-[#F5F7FA] hover:text-neon-lime transition-colors truncate block"
                    >
                      {qr.title}
                    </Link>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#1B2535]">
                      <span className="text-xs text-[#94A3B8]">Scans totaux</span>
                      <span className="font-heading font-bold text-sm text-neon-lime">
                        {qr.scans?.toLocaleString() || 0}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions Bottom Bar */}
                <div className="pt-3 border-t border-[#1B2535] flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyLink(qr)}
                    className="p-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] flex items-center gap-1.5 transition-colors"
                    title="Copier le lien"
                  >
                    {copiedId === qr.id ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                    )}
                  </button>

                  <button
                    onClick={() => handleDownload(qr, "png")}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-neon-lime" /> PNG
                  </button>

                  <button
                    onClick={() => handleDownload(qr, "svg")}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-neon-lime" /> SVG
                  </button>

                  <Link
                    href={`/app/qr-codes/${qr.id}`}
                    className="p-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                    title="Statistiques & Édition"
                  >
                    <BarChart2 className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => handleDelete(qr.id, qr.title)}
                    className="p-2 rounded-xl text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
