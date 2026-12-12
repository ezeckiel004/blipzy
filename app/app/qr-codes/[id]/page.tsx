"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  QrCode,
  ExternalLink,
  Copy,
  CheckCircle2,
  BarChart3,
  Calendar,
  Smartphone,
  Globe2,
  Compass,
  Trash2,
  Loader2,
  AlertCircle,
  Download,
  Edit3,
  Check,
  RefreshCw,
  Eye,
  EyeOff,
  Sliders,
  Sparkles,
  Lock,
} from "lucide-react";
import { qrCodesApi, QrCodeDetailResponse, QrCodeItem } from "@/lib/qrCodesApi";
import { parseQrContent, buildQrContent, ParsedQrFields, defaultQrFields } from "@/lib/qrParsers";
import { QrTypeFields, getQrTypeMeta } from "@/components/dashboard/QrTypeFields";
import { useDashboard } from "@/lib/DashboardContext";
import { useLanguage } from "@/lib/LanguageContext";
import { QrCodeCanvas, QrCodeCanvasHandle } from "@/components/dashboard/QrCodeCanvas";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function QrCodeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const qrId = params.id as string;
  const { showToast } = useDashboard();
  const { dt, language } = useLanguage();
  const canvasRef = useRef<QrCodeCanvasHandle>(null);

  const [data, setData] = useState<QrCodeDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // In-place editing considering QR type
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editFields, setEditFields] = useState<ParsedQrFields>(defaultQrFields);
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadQrCode() {
      try {
        setLoading(true);
        const res = await qrCodesApi.getOne(qrId);
        setData(res);
        setEditTitle(res.qr.title);
        setEditFields(parseQrContent(res.qr.type, res.qr.content, res.qr.destinationUrl));
        setEnablePasswordProtection(Boolean(res.qr.hasPassword));
      } catch (rawError) {
   const err = asCaughtError(rawError);
        setError(err?.message || (language === "fr" ? "Impossible de charger les statistiques du QR Code." : "Unable to load QR Code analytics."));
      } finally {
        setLoading(false);
      }
    }
    if (qrId) {
      loadQrCode();
    }
  }, [qrId, language]);

  const scanUrl = data?.qr
    ? data.qr.isDynamic
      ? qrCodesApi.getScanUrl(data.qr.slug)
      : data.qr.destinationUrl || data.qr.content
    : "";

  const handleCopy = () => {
    if (!scanUrl) return;
    navigator.clipboard.writeText(scanUrl);
    setCopied(true);
    showToast(dt.common.copied, "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async (format: "png" | "svg" = "png", size = 1024) => {
    if (!data) return;
    try {
      await downloadStyledQr({
        title: data.qr.title,
        data: scanUrl,
        foreground: data.qr.foreground,
        background: data.qr.background,
        dotStyle: data.qr.dotStyle,
        cornerStyle: data.qr.cornerStyle,
        logoUrl: data.qr.logoUrl,
        errorCorrection: data.qr.errorCorrection,
        format,
        size,
      });
      showToast(language === "fr" ? `Téléchargement ${format.toUpperCase()} (${size}px) réussi !` : `${format.toUpperCase()} (${size}px) downloaded successfully!`, "success");
    } catch {
      showToast(dt.common.error, "error");
    }
  };

  const handleStartEdit = () => {
    if (!data) return;
    setEditTitle(data.qr.title);
    setEditFields(parseQrContent(data.qr.type, data.qr.content, data.qr.destinationUrl));
    setEnablePasswordProtection(Boolean(data.qr.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (!data) return;
    try {
      setIsSaving(true);
      const finalContent = buildQrContent(data.qr.type, editFields);
      let finalDest: string | undefined = undefined;
      if (data.qr.type === "URL") {
        const raw = editFields.url.trim();
        finalDest = raw.startsWith("http") ? raw : `https://${raw}`;
      } else if (data.qr.isDynamic) {
        finalDest = data.qr.destinationUrl || undefined;
      }

      let passwordPayload: string | undefined = undefined;
      if (!enablePasswordProtection && data.qr.hasPassword) {
        passwordPayload = "";
      } else if (enablePasswordProtection && newPassword.trim()) {
        passwordPayload = newPassword.trim();
      }

      const updated = await qrCodesApi.update(data.qr.id, {
        title: editTitle.trim(),
        destinationUrl: finalDest,
        content: finalContent,
        password: passwordPayload,
      });

      const updatedHasPassword = enablePasswordProtection
        ? (newPassword.trim() ? true : data.qr.hasPassword)
        : false;

      setData((prev) =>
        prev
          ? {
              ...prev,
              qr: {
                ...prev.qr,
                ...updated,
                title: editTitle.trim(),
                destinationUrl: finalDest || prev.qr.destinationUrl,
                content: finalContent,
                hasPassword: updatedHasPassword,
              },
            }
          : null
      );
      setIsEditing(false);
      showToast(dt.qr.saveSuccess, "success");
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(err?.message || dt.common.error, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!data) return;
    if (!confirm(language === "fr" ? `Supprimer définitivement le QR Code « ${data.qr.title} » ?` : `Permanently delete QR Code "${data.qr.title}"?`)) return;
    try {
      await qrCodesApi.delete(data.qr.id);
      showToast(dt.qr.deleteSuccess, "success");
      router.push("/app/qr-codes");
    } catch {
      showToast(dt.common.error, "error");
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime mb-3" />
        <p className="text-xs text-[#94A3B8]">{dt.common.loading}</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
          {language === "fr" ? "QR Code introuvable" : "QR Code not found"}
        </h2>
        <p className="text-xs text-[#94A3B8]">{error || (language === "fr" ? "Ce QR Code n'existe pas ou a été supprimé." : "This QR Code does not exist or has been deleted.")}</p>
        <Link
          href="/app/qr-codes"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {language === "fr" ? "Retour aux QR Codes" : "Back to QR Codes"}
        </Link>
      </div>
    );
  }

  const { qr, stats } = data;
  const maxScanDay = Math.max(...stats.scansOverTime.map((d) => d.scans), 1);

  return (
    <div className="space-y-6 pb-16">
      {/* Top navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/app/qr-codes"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {language === "fr" ? "Retour aux QR Codes" : "Back to QR Codes"}
        </Link>

        <button
          onClick={handleDelete}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> {language === "fr" ? "Supprimer" : "Delete"}
        </button>
      </div>

      {/* Hero Overview Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* QR Canvas Render */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div
            className="p-4 rounded-2xl shadow-xl border border-[#263247] flex items-center justify-center"
            style={{ backgroundColor: qr.background || "#FFFFFF" }}
          >
            <QrCodeCanvas
              ref={canvasRef}
              data={scanUrl}
              size={180}
              foreground={qr.foreground || "#080B12"}
              background={qr.background || "#FFFFFF"}
              dotStyle={qr.dotStyle || "square"}
              cornerSquareStyle={qr.cornerStyle || "square"}
              cornerDotStyle={qr.cornerStyle === "DOT" ? "dot" : "square"}
              logoUrl={qr.logoUrl || undefined}
              errorCorrection={qr.errorCorrection as "L" | "M" | "Q" | "H" | undefined}
            />
          </div>

          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={() => handleDownload("png", 1024)}
              className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-neon-lime" /> PNG HD
            </button>
            <button
              onClick={() => handleDownload("svg")}
              className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-neon-lime" /> {language === "fr" ? "SVG Vectoriel" : "Vector SVG"}
            </button>
          </div>
        </div>

        {/* Details & Destination Editor */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                qr.isDynamic
                  ? "bg-neon-lime/15 text-neon-lime border border-neon-lime/30"
                  : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
              }`}
            >
              {qr.isDynamic ? (language === "fr" ? "Dynamique" : "Dynamic") : (language === "fr" ? "Statique" : "Static")}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-[10px] font-mono text-[#94A3B8]">
              Type: {qr.type}
            </span>
            {qr.hasPassword && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium flex items-center gap-1">
                <Lock className="w-3 h-3" /> {language === "fr" ? "Protégé par mot de passe" : "Password Protected"}
              </span>
            )}
            <span className="text-xs text-[#64748B]">
              {language === "fr" ? "Créé le " : "Created on "}
              {new Date(qr.createdAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}
            </span>
          </div>

          {!isEditing ? (
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                  {qr.title}
                </h1>
                <button
                  onClick={handleStartEdit}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#111827] transition-colors cursor-pointer"
                  title={language === "fr" ? "Modifier le QR Code" : "Edit QR Code"}
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              {/* Dynamic Scan URL */}
              <div className="mt-3 flex items-center gap-2 max-w-xl">
                <div className="flex-1 px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-mono text-[#F5F7FA] truncate">
                  {scanUrl}
                </div>
                <button
                  onClick={handleCopy}
                  className="px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <CheckCircle2 className="w-4 h-4 text-neon-lime" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#94A3B8]" />
                  )}
                  <span>{copied ? (language === "fr" ? "Copié" : "Copied") : (language === "fr" ? "Copier" : "Copy")}</span>
                </button>
              </div>

              {/* Destination URL or Content preview */}
              {qr.type === "URL" && qr.destinationUrl ? (
                <div className="mt-2 text-xs text-[#94A3B8] flex items-center gap-1.5 truncate">
                  <span>{language === "fr" ? "Redirige vers :" : "Redirects to:"}</span>
                  <a
                    href={qr.destinationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neon-lime hover:underline inline-flex items-center gap-1 font-mono"
                  >
                    {qr.destinationUrl} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ) : (
                <div className="mt-2 text-xs text-[#94A3B8] flex items-center gap-1.5 truncate">
                  <span>{language === "fr" ? "Contenu encodé :" : "Encoded content:"}</span>
                  <span className="font-mono text-[#F5F7FA] bg-[#111827] px-2 py-0.5 rounded border border-[#263247] truncate max-w-md">
                    {qr.content}
                  </span>
                </div>
              )}
            </div>
          ) : (
            /* Type-Aware Editing form */
            <div className="p-4 sm:p-5 rounded-2xl bg-[#111827] border border-neon-lime/30 space-y-3.5">
              <div className="flex items-center justify-between pb-2 border-b border-[#263247]">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-neon-lime" />
                  <span className="text-xs font-semibold text-[#F5F7FA]">
                    {language === "fr" ? "Modifier les informations du QR Code" : "Edit QR Code Details"}
                  </span>
                </div>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getQrTypeMeta(qr.type).color}`}>
                  {getQrTypeMeta(qr.type).label}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                  {language === "fr" ? "Titre du QR Code" : "QR Code Title"} <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                  placeholder={language === "fr" ? "Titre" : "Title"}
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B]">
                <QrTypeFields
                  type={qr.type}
                  fields={editFields}
                  onChange={setEditFields}
                  disabled={isSaving}
                />
              </div>

              {/* Password Protection */}
              <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-neon-lime shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F5F7FA] flex items-center gap-2">
                        <span>{language === "fr" ? "Protection par mot de passe" : "Password Protection"}</span>
                        {qr.hasPassword && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                            {language === "fr" ? "Actif" : "Active"}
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
                      {qr.hasPassword
                        ? (language === "fr" ? "Nouveau mot de passe (laisser vide pour conserver l'actuel)" : "New password (leave blank to keep current)")
                        : (language === "fr" ? "Définir le mot de passe secret *" : "Set secret password *")}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          qr.hasPassword
                            ? (language === "fr" ? "•••••••••••• (Inchangé)" : "•••••••••••• (Unchanged)")
                            : "Ex: Secret2026@"
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime pr-10 font-mono placeholder-[#64748B]"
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
                    {qr.hasPassword && (
                      <p className="text-[10px] text-[#64748B]">
                        {language === "fr"
                          ? "Le QR Code est actuellement protégé. Pour supprimer la protection, désactivez l'interrupteur ci-dessus."
                          : "The QR Code is currently protected. To remove protection, turn off the switch above."}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={isSaving}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  {language === "fr" ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleSaveEdit}
                  className="px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  <span>{language === "fr" ? "Enregistrer les modifications" : "Save changes"}</span>
                </button>
              </div>
            </div>
          )}

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
            <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247]">
              <div className="text-[11px] text-[#94A3B8]">{language === "fr" ? "Scans totaux" : "Total Scans"}</div>
              <div className="text-xl font-heading font-bold text-neon-lime mt-1">
                {stats.totalScans.toLocaleString()}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247]">
              <div className="text-[11px] text-[#94A3B8]">{language === "fr" ? "Statut" : "Status"}</div>
              <div className="text-sm font-heading font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {qr.isActive
                  ? (language === "fr" ? "Actif & Scannable" : "Active & Scannable")
                  : (language === "fr" ? "En pause" : "Paused")}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247]">
              <div className="text-[11px] text-[#94A3B8]">{language === "fr" ? "Redirection" : "Routing"}</div>
              <div className="text-sm font-heading font-bold text-[#F5F7FA] mt-1 truncate">
                {qr.isDynamic
                  ? (language === "fr" ? "Dynamique (< 200ms)" : "Dynamic (< 200ms)")
                  : (language === "fr" ? "Statique directe" : "Direct static")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard Section */}
      <div className="space-y-6">
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-neon-lime" /> {language === "fr" ? "Statistiques de Scans" : "Scan Analytics"}
        </h2>

        {/* Scans over time Chart */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Activité des scans" : "Scan Activity"}
            </h3>
            <span className="text-xs text-[#94A3B8]">{language === "fr" ? "Historique récent" : "Recent history"}</span>
          </div>

          {stats.scansOverTime.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#64748B]">
              {language === "fr"
                ? "Aucun scan enregistré pour l'instant. Scannez le QR code avec votre téléphone pour tester !"
                : "No scans recorded yet. Scan the QR code with your phone to test it!"}
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <div className="h-44 flex items-end gap-2 sm:gap-3 border-b border-[#1B2535] pb-2">
                {stats.scansOverTime.map((point) => {
                  const heightPercent = Math.max(12, Math.round((point.scans / maxScanDay) * 100));
                  return (
                    <div
                      key={point.date}
                      className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end"
                    >
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-8 px-2 py-1 rounded bg-[#111827] border border-[#263247] text-[10px] font-mono text-[#F5F7FA] pointer-events-none transition-opacity z-10 whitespace-nowrap">
                        {point.scans} scan{point.scans > 1 ? "s" : ""}
                      </div>
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className="w-full max-w-[36px] rounded-t-lg bg-neon-lime/80 group-hover:bg-neon-lime transition-all"
                      />
                      <span className="text-[10px] text-[#64748B] font-mono truncate w-full text-center">
                        {point.date.slice(5)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Breakdown: Devices, Browsers, Countries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Devices */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-neon-lime" />
              <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Appareils" : "Devices"}
              </h3>
            </div>
            {stats.devices.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "Données en attente" : "Pending data"}</p>
            ) : (
              <div className="space-y-3">
                {stats.devices.map((d) => (
                  <div key={d.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#F5F7FA] font-medium">{d.name}</span>
                      <span className="text-[#94A3B8] font-mono">{d.percentage}% ({d.count})</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-neon-lime"
                        style={{ width: `${d.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Browsers */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Navigateurs" : "Browsers"}
              </h3>
            </div>
            {stats.browsers.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "Données en attente" : "Pending data"}</p>
            ) : (
              <div className="space-y-3">
                {stats.browsers.map((b) => (
                  <div key={b.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#F5F7FA] font-medium">{b.name}</span>
                      <span className="text-[#94A3B8] font-mono">{b.percentage}% ({b.count})</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-400"
                        style={{ width: `${b.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Countries */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Origine Géographique" : "Geographic Origin"}
              </h3>
            </div>
            {stats.countries.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "Données en attente" : "Pending data"}</p>
            ) : (
              <div className="space-y-3">
                {stats.countries.map((c) => (
                  <div key={c.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#F5F7FA] font-medium">{c.name}</span>
                      <span className="text-[#94A3B8] font-mono">{c.percentage}% ({c.count})</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${c.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
            {language === "fr" ? "Derniers scans enregistrés" : "Recent Recorded Scans"}
          </h3>

          {stats.recentActivity.length === 0 ? (
            <p className="text-xs text-[#64748B]">{language === "fr" ? "Aucun scan récent." : "No recent scans."}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1B2535] text-[#64748B]">
                    <th className="pb-3 font-semibold">{language === "fr" ? "Date & Heure" : "Date & Time"}</th>
                    <th className="pb-3 font-semibold">{language === "fr" ? "Appareil" : "Device"}</th>
                    <th className="pb-3 font-semibold">{language === "fr" ? "Système / Navigateur" : "System / Browser"}</th>
                    <th className="pb-3 font-semibold">{language === "fr" ? "Pays" : "Country"}</th>
                    <th className="pb-3 font-semibold text-right">{language === "fr" ? "Adresse IP" : "IP Address"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2535]">
                  {stats.recentActivity.map((scan) => (
                    <tr key={scan.id} className="text-[#F5F7FA]">
                      <td className="py-3 font-mono text-[#94A3B8]">
                        {new Date(scan.createdAt).toLocaleString(language === "fr" ? "fr-FR" : "en-US")}
                      </td>
                      <td className="py-3">{scan.device || (language === "fr" ? "Mobile" : "Mobile")}</td>
                      <td className="py-3">
                        {scan.os || "OS"} • {scan.browser || (language === "fr" ? "Navigateur" : "Browser")}
                      </td>
                      <td className="py-3">{scan.country || (language === "fr" ? "Bénin" : "Benin")}</td>
                      <td className="py-3 font-mono text-[#64748B] text-right">
                        {scan.ipAddress ? scan.ipAddress.replace(/\.\d+$/, ".***") : (language === "fr" ? "Anonyme" : "Anonymous")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
