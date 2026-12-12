"use client";

import { asCaughtError } from "@/lib/errors";
import { afterEffect } from "@/lib/deferred";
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
  EyeOff,
  Lock,
  Edit3,
  X,
  Palette,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { qrCodesApi, QrCodeItem, QrCodeType, getBaseUrl } from "@/lib/qrCodesApi";
import { parseQrContent, buildQrContent, ParsedQrFields } from "@/lib/qrParsers";
import { QrTypeFields, getQrTypeMeta } from "@/components/dashboard/QrTypeFields";
import { QrCodeCanvas } from "@/components/dashboard/QrCodeCanvas";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

export default function QRCodesPage() {
  const { showToast } = useDashboard();
  const { dt, language } = useLanguage();
  const [qrCodes, setQrCodes] = useState<QrCodeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Edit QR Code Modal State
  const [editingQr, setEditingQr] = useState<{
    id: string;
    title: string;
    slug: string;
    type: QrCodeType;
    fields: ParsedQrFields;
    destinationUrl: string;
    content: string;
    isDynamic: boolean;
    foreground: string;
    background: string;
    dotStyle: string;
    cornerStyle: string;
    errorCorrection: string;
    isActive: boolean;
    hasPassword: boolean;
  } | null>(null);
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleOpenEdit = (qr: QrCodeItem) => {
    const fields = parseQrContent(qr.type, qr.content, qr.destinationUrl);
    setEditingQr({
      id: qr.id,
      title: qr.title,
      slug: qr.slug,
      type: qr.type,
      fields,
      destinationUrl: qr.destinationUrl || "",
      content: qr.content || "",
      isDynamic: qr.isDynamic,
      foreground: qr.foreground || "#080B12",
      background: qr.background || "#FFFFFF",
      dotStyle: qr.dotStyle || "square",
      cornerStyle: qr.cornerStyle || "square",
      errorCorrection: qr.errorCorrection || "M",
      isActive: qr.isActive,
      hasPassword: Boolean(qr.hasPassword),
    });
    setEnablePasswordProtection(Boolean(qr.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
  };

  const handleFieldsChange = (newFields: ParsedQrFields) => {
    if (!editingQr) return;
    const newContent = buildQrContent(editingQr.type, newFields);
    let newDest = editingQr.destinationUrl;
    if (editingQr.type === "URL") {
      newDest = newFields.url.trim();
    }
    setEditingQr({
      ...editingQr,
      fields: newFields,
      content: newContent,
      destinationUrl: newDest,
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQr) return;

    setIsSavingEdit(true);
    try {
      const finalContent = buildQrContent(editingQr.type, editingQr.fields);
      let finalDest: string | undefined = undefined;
      if (editingQr.type === "URL") {
        const rawUrl = editingQr.fields.url.trim();
        finalDest = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
      } else if (editingQr.isDynamic) {
        finalDest = editingQr.destinationUrl || undefined;
      }

      let passwordPayload: string | undefined = undefined;
      if (!enablePasswordProtection && editingQr.hasPassword) {
        passwordPayload = "";
      } else if (enablePasswordProtection && newPassword.trim()) {
        passwordPayload = newPassword.trim();
      }

      const updated = await qrCodesApi.update(editingQr.id, {
        title: editingQr.title.trim(),
        destinationUrl: finalDest,
        content: finalContent,
        foreground: editingQr.foreground,
        background: editingQr.background,
        dotStyle: editingQr.dotStyle,
        cornerStyle: editingQr.cornerStyle,
        errorCorrection: editingQr.errorCorrection,
        isActive: editingQr.isActive,
        password: passwordPayload,
      });

      const updatedHasPassword = enablePasswordProtection
        ? (newPassword.trim() ? true : editingQr.hasPassword)
        : false;

      setQrCodes((prev) =>
        (Array.isArray(prev) ? prev : []).map((q) =>
          q.id === editingQr.id
            ? {
                ...q,
                ...updated,
                title: editingQr.title.trim(),
                destinationUrl: finalDest || q.destinationUrl,
                content: finalContent,
                foreground: editingQr.foreground,
                background: editingQr.background,
                dotStyle: editingQr.dotStyle,
                cornerStyle: editingQr.cornerStyle,
                errorCorrection: editingQr.errorCorrection,
                isActive: editingQr.isActive,
                hasPassword: updatedHasPassword,
              }
            : q
        )
      );
      showToast(dt.qr.saveSuccess, "success");
      setEditingQr(null);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(err.message || dt.common.error, "error");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const fetchQrCodes = async () => {
    try {
      const data = await qrCodesApi.getAll();
      setQrCodes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("fetchQrCodes error:", err);
      setQrCodes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => afterEffect(fetchQrCodes), []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(language === "fr" ? `Supprimer définitivement le QR Code « ${title} » ?` : `Permanently delete QR Code "${title}"?`)) return;
    try {
      await qrCodesApi.delete(id);
      setQrCodes((prev) => (Array.isArray(prev) ? prev.filter((q) => q.id !== id) : []));
      showToast(dt.qr.deleteSuccess, "success");
    } catch {
      showToast(dt.common.error, "error");
    }
  };

  const handleCopyLink = (qr: QrCodeItem) => {
    const url = qr.isDynamic
      ? qrCodesApi.getScanUrl(qr.slug)
      : qr.destinationUrl || qr.content;

    navigator.clipboard.writeText(url);
    setCopiedId(qr.id);
    showToast(dt.common.copied, "success");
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
      showToast(language === "fr" ? `Téléchargement ${format.toUpperCase()} (HD 1024px) réussi !` : `${format.toUpperCase()} (HD 1024px) downloaded successfully!`, "success");
    } catch {
      showToast(dt.common.error, "error");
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
            {dt.qr.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {dt.qr.subtitle}
          </p>
        </div>

        <Link
          href="/app/qr-codes/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{dt.qr.newQrBtn}</span>
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder={dt.qr.searchPlaceholder}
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
              {t === "ALL" ? dt.common.filterAll : t}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto mb-3" />
          <p className="text-xs text-[#94A3B8]">{dt.common.loading}</p>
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
              {search || typeFilter !== "ALL" ? (language === "fr" ? "Aucun QR code trouvé" : "No QR code found") : dt.qr.emptyTitle}
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-sm mx-auto mt-1">
              {dt.qr.emptyDesc}
            </p>
          </div>
          <Link
            href="/app/qr-codes/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{dt.qr.createFirst}</span>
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
                        {qr.isDynamic ? dt.qr.dynamic : dt.qr.static}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {qr.hasPassword && (
                        <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium flex items-center gap-1">
                          <Lock className="w-3 h-3" /> {dt.links.hasPasswordBadge}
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
                        errorCorrection={(qr.errorCorrection as "L" | "M" | "Q" | "H") || (qr.logoUrl ? "H" : "M")}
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
                      <span className="text-xs text-[#94A3B8]">{language === "fr" ? "Scans totaux" : "Total scans"}</span>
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
                    title={dt.common.copy}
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
                    title={dt.common.details}
                  >
                    <BarChart2 className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => handleOpenEdit(qr)}
                    className="p-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#94A3B8] hover:text-neon-lime transition-colors cursor-pointer"
                    title={dt.common.edit}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(qr.id, qr.title)}
                    className="p-2 rounded-xl text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                    title={dt.common.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit QR Code Modal */}
      {editingQr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 my-8">
            {(() => {
              const typeMeta = getQrTypeMeta(editingQr.type);
              const TypeIcon = typeMeta.icon;

              return (
                <>
                  <div className="flex items-center justify-between border-b border-[#1B2535] pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${typeMeta.color}`}>
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                            {dt.qr.editModalTitle}
                          </h3>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${typeMeta.color}`}>
                            {typeMeta.label}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            editingQr.isDynamic
                              ? "bg-neon-lime/15 text-neon-lime border border-neon-lime/30"
                              : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                          }`}>
                            {editingQr.isDynamic ? dt.qr.dynamic : dt.qr.static}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#64748B]">
                          {typeMeta.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setEditingQr(null)}
                      className="p-1.5 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveEdit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Form fields */}
                      <div className="md:col-span-2 space-y-3.5">
                        <div>
                          <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                            {dt.links.titleLabel} <span className="text-neon-lime">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={editingQr.title}
                            onChange={(e) => setEditingQr({ ...editingQr, title: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                            placeholder={language === "fr" ? "Nom du QR Code" : "QR Code name"}
                          />
                        </div>

                        {/* Type Specific Fields */}
                        <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                          <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]">
                            <span className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                              <TypeIcon className="w-3.5 h-3.5 text-neon-lime" />
                              {language === "fr" ? `Configuration ${typeMeta.label}` : `${typeMeta.label} Configuration`}
                            </span>
                            {editingQr.isDynamic && editingQr.type === "URL" && (
                              <span className="text-[10px] text-neon-lime">
                                {dt.links.directRedirect}
                              </span>
                            )}
                          </div>
                          <QrTypeFields
                            type={editingQr.type}
                            fields={editingQr.fields}
                            onChange={handleFieldsChange}
                            disabled={isSavingEdit}
                          />
                        </div>

                        {/* Colors */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                              {dt.qr.foregroundLabel}
                            </label>
                            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#111827] border border-[#263247]">
                              <input
                                type="color"
                                value={editingQr.foreground}
                                onChange={(e) => setEditingQr({ ...editingQr, foreground: e.target.value })}
                                className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer"
                              />
                              <span className="text-xs font-mono text-[#F5F7FA]">{editingQr.foreground}</span>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                              {dt.qr.backgroundLabel}
                            </label>
                            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#111827] border border-[#263247]">
                              <input
                                type="color"
                                value={editingQr.background}
                                onChange={(e) => setEditingQr({ ...editingQr, background: e.target.value })}
                                className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer"
                              />
                              <span className="text-xs font-mono text-[#F5F7FA]">{editingQr.background}</span>
                            </div>
                          </div>
                        </div>

                        {/* Styles */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                              {dt.qr.dotStyleLabel}
                            </label>
                            <select
                              value={editingQr.dotStyle}
                              onChange={(e) => setEditingQr({ ...editingQr, dotStyle: e.target.value })}
                              className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                            >
                              <option value="square">{language === "fr" ? "Carré (Classique)" : "Square (Classic)"}</option>
                              <option value="dots">{language === "fr" ? "Points ronds" : "Round dots"}</option>
                              <option value="rounded">{language === "fr" ? "Coins arrondis" : "Rounded corners"}</option>
                              <option value="classy">{language === "fr" ? "Élégant (Classy)" : "Classy"}</option>
                              <option value="classy-rounded">{language === "fr" ? "Classy Arrondi" : "Classy Rounded"}</option>
                              <option value="extra-rounded">{language === "fr" ? "Extra Arrondi" : "Extra Rounded"}</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                              {dt.qr.cornerStyleLabel}
                            </label>
                            <select
                              value={editingQr.cornerStyle}
                              onChange={(e) => setEditingQr({ ...editingQr, cornerStyle: e.target.value })}
                              className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                            >
                              <option value="square">{language === "fr" ? "Carré" : "Square"}</option>
                              <option value="dot">{language === "fr" ? "Point circulaire" : "Circle dot"}</option>
                              <option value="extra-rounded">{language === "fr" ? "Extra Arrondi" : "Extra Rounded"}</option>
                            </select>
                          </div>
                        </div>

                        {/* Password Protection */}
                        <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Lock className="w-4 h-4 text-neon-lime shrink-0" />
                              <div>
                                <div className="text-xs font-semibold text-[#F5F7FA] flex items-center gap-2">
                                  <span>{dt.links.passwordProtection}</span>
                                  {editingQr.hasPassword && (
                                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                                      {dt.common.active}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-[#64748B]">
                                  {language === "fr" ? "Exiger un code secret pour déverrouiller le contenu lors du scan" : "Require a secret code to unlock content when scanned"}
                                </p>
                              </div>
                            </div>

                            <label className="relative inline-flex items-center cursor-pointer shrink-0">
                              <input
                                type="checkbox"
                                checked={enablePasswordProtection}
                                onChange={(e) => {
                                  setEnablePasswordProtection(e.target.checked);
                                  if (!e.target.checked) setNewPassword("");
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-[#1B2535] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-lime"></div>
                            </label>
                          </div>

                          {enablePasswordProtection && (
                            <div className="pt-2 border-t border-[#1E293B] space-y-1.5 animate-in fade-in duration-200">
                              <label className="block text-xs font-semibold text-[#94A3B8]">
                                {editingQr.hasPassword
                                  ? dt.links.passwordHint
                                  : (language === "fr" ? "Définir le mot de passe secret *" : "Set secret password *")}
                              </label>
                              <div className="relative">
                                <input
                                  type={showPasswordInput ? "text" : "password"}
                                  value={newPassword}
                                  onChange={(e) => setNewPassword(e.target.value)}
                                  placeholder={
                                    editingQr.hasPassword
                                      ? (language === "fr" ? "•••••••••••• (Inchangé)" : "•••••••••••• (Unchanged)")
                                      : dt.links.passwordPlaceholder
                                  }
                                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime pr-10 font-mono placeholder-[#64748B]"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPasswordInput(!showPasswordInput)}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                                  title={showPasswordInput ? (language === "fr" ? "Masquer" : "Hide") : (language === "fr" ? "Afficher" : "Show")}
                                >
                                  {showPasswordInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                              </div>
                              {editingQr.hasPassword && (
                                <p className="text-[10px] text-[#64748B]">
                                  {language === "fr"
                                    ? "Le QR Code est actuellement protégé. Pour supprimer la protection, désactivez l'interrupteur ci-dessus."
                                    : "QR Code is currently protected. To remove protection, turn off switch above."}
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer pt-1">
                            <input
                              type="checkbox"
                              checked={editingQr.isActive}
                              onChange={(e) => setEditingQr({ ...editingQr, isActive: e.target.checked })}
                              className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
                            />
                            <span>{language === "fr" ? "QR Code actif (décocher pour désactiver temporairement)" : "Active QR Code (uncheck to temporarily disable)"}</span>
                          </label>
                        </div>
                      </div>

                      {/* Live Preview */}
                      <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#111827] border border-[#263247]/70 text-center space-y-3">
                        <span className="text-[10px] font-mono text-[#64748B] uppercase tracking-wider">
                          {language === "fr" ? "Aperçu en direct" : "Live Preview"}
                        </span>
                        <div
                          className="p-3 rounded-2xl flex items-center justify-center shadow-inner"
                          style={{ backgroundColor: editingQr.background }}
                        >
                          <QrCodeCanvas
                            data={
                              editingQr.content ||
                              (editingQr.isDynamic ? editingQr.destinationUrl : "https://blipzy.com") ||
                              "https://blipzy.com"
                            }
                            size={130}
                            foreground={editingQr.foreground}
                            background={editingQr.background}
                            dotStyle={editingQr.dotStyle}
                            cornerSquareStyle={editingQr.cornerStyle}
                            cornerDotStyle={editingQr.cornerStyle === "dot" ? "dot" : "square"}
                            errorCorrection={(editingQr.errorCorrection as "L" | "M" | "Q" | "H") || "M"}
                          />
                        </div>
                        <div className="space-y-1 w-full">
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold text-[#F5F7FA] bg-[#090D16] border border-[#263247]">
                            {editingQr.isDynamic ? dt.qr.dynamic : dt.qr.static}
                          </span>
                          <p className="text-[10px] text-[#64748B] truncate max-w-full px-2" title={editingQr.content}>
                            {editingQr.content}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#1B2535]">
                      <button
                        type="button"
                        onClick={() => setEditingQr(null)}
                        disabled={isSavingEdit}
                        className="px-4 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                      >
                        {dt.common.cancel}
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingEdit}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50"
                      >
                        {isSavingEdit ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : null}
                        <span>{dt.common.save}</span>
                      </button>
                    </div>
                  </form>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
