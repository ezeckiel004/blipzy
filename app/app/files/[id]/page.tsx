"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Copy,
  CheckCircle2,
  Lock,
  Clock,
  Trash2,
  ExternalLink,
  QrCode as QrIcon,
  HardDrive,
  Eye,
  EyeOff,
  Smartphone,
  Globe,
  Compass,
  Monitor,
  Calendar,
  AlertCircle,
  Loader2,
  Sparkles,
  Edit3,
  FileText,
  FileArchive,
  Image as ImageIcon,
  Music,
  Video,
  FileCode,
  File as FileGeneric,
  TrendingUp,
  Percent,
} from "lucide-react";
import {
  filesApi,
  formatFileSize,
  getBaseUrl,
  FileDetailResponse,
  SharedFileItem,
} from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function FileDetailPage() {
  const params = useParams();
  const router = useRouter();
  const fileId = params.id as string;

  const [data, setData] = useState<FileDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editExpiresAt, setEditExpiresAt] = useState("");
  const [editMaxDownloads, setEditMaxDownloads] = useState<string>("");
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const loadFileDetail = async () => {
    try {
      setLoading(true);
      const res = await filesApi.getOne(fileId);
      setData(res);
      setEditTitle(res.file.title);
      setEditExpiresAt(
        res.file.expiresAt ? new Date(res.file.expiresAt).toISOString().split("T")[0] : ""
      );
      setEditMaxDownloads(res.file.maxDownloads ? String(res.file.maxDownloads) : "");
    } catch (err: any) {
      setError(err?.message || "Impossible de charger les détails du fichier.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenEdit = () => {
    if (!data) return;
    setEditTitle(data.file.title);
    setEditExpiresAt(
      data.file.expiresAt ? new Date(data.file.expiresAt).toISOString().split("T")[0] : ""
    );
    setEditMaxDownloads(data.file.maxDownloads ? String(data.file.maxDownloads) : "");
    setEnablePasswordProtection(Boolean(data.file.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
    setIsEditing(true);
  };

  useEffect(() => {
    if (fileId) {
      loadFileDetail();
    }
  }, [fileId]);

  const copyShareLink = () => {
    if (!data) return;
    const fullUrl = `${getBaseUrl()}/f/${data.file.slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadQr = async () => {
    if (!data) return;
    const fullUrl = `${getBaseUrl()}/f/${data.file.slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-${data.file.slug}`,
        data: fullUrl,
        foreground: "#080B12",
        background: "#FFFFFF",
        dotStyle: "rounded",
        cornerStyle: "extra-rounded",
        format: "png",
        size: 1024,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!data) return;
    if (!confirm(`Supprimer définitivement le fichier « ${data.file.title} » ?`)) return;

    setIsDeleting(true);
    try {
      await filesApi.delete(fileId);
      router.push("/app/files");
    } catch (err: any) {
      alert(err?.message || "Erreur lors de la suppression.");
      setIsDeleting(false);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;

    let passwordPayload: string | undefined = undefined;
    if (!enablePasswordProtection && data.file.hasPassword) {
      passwordPayload = "";
    } else if (enablePasswordProtection && newPassword.trim()) {
      passwordPayload = newPassword.trim();
    }

    const updatedHasPassword = enablePasswordProtection
      ? (newPassword.trim() ? true : data.file.hasPassword)
      : false;

    setIsSavingEdit(true);
    try {
      const updated = await filesApi.update(fileId, {
        title: editTitle.trim(),
        password: passwordPayload,
        expiresAt: editExpiresAt ? new Date(editExpiresAt).toISOString() : undefined,
        maxDownloads: editMaxDownloads ? parseInt(editMaxDownloads, 10) : undefined,
      });
      setData((prev) =>
        prev
          ? {
              ...prev,
              file: {
                ...updated,
                hasPassword: updatedHasPassword,
              },
            }
          : null
      );
      setIsEditing(false);
      setNewPassword("");
    } catch (err: any) {
      alert(err?.message || "Erreur lors de la mise à jour.");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const getFileIcon = (ext: string) => {
    const lower = ext.toLowerCase();
    if (["zip", "rar", "tar", "gz", "7z"].includes(lower)) {
      return <FileArchive className="w-6 h-6 text-amber-400" />;
    }
    if (["pdf", "doc", "docx", "txt"].includes(lower)) {
      return <FileText className="w-6 h-6 text-red-400" />;
    }
    if (["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(lower)) {
      return <ImageIcon className="w-6 h-6 text-signal-cyan" />;
    }
    if (["mp3", "wav", "ogg", "m4a"].includes(lower)) {
      return <Music className="w-6 h-6 text-purple-400" />;
    }
    if (["mp4", "mov", "avi", "webm"].includes(lower)) {
      return <Video className="w-6 h-6 text-pink-400" />;
    }
    if (["js", "ts", "json", "html", "css", "py"].includes(lower)) {
      return <FileCode className="w-6 h-6 text-emerald-400" />;
    }
    return <FileGeneric className="w-6 h-6 text-neon-lime" />;
  };

  if (loading) {
    return (
      <div className="p-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto" />
        <p className="text-xs text-[#94A3B8]">Chargement de l'analyse du fichier...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">Fichier introuvable</h2>
        <p className="text-xs text-[#94A3B8]">{error || "Ce fichier n'existe pas ou a été supprimé."}</p>
        <Link
          href="/app/files"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Retour aux fichiers
        </Link>
      </div>
    );
  }

  const { file, stats } = data;
  const maxDownloadsDay = Math.max(...stats.downloadsOverTime.map((d) => d.downloads), 1);
  const conversionRate =
    stats.totalViews > 0
      ? Math.round((stats.totalDownloads / stats.totalViews) * 100)
      : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#1B2535]">
        <div className="space-y-2">
          <Link
            href="/app/files"
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tous les fichiers partagés</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center shrink-0">
              {getFileIcon(file.extension)}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA] truncate max-w-md">
                  {file.title}
                </h1>
                {file.hasPassword && (
                  <span
                    title="Protégé par mot de passe"
                    className="p-1 rounded bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs flex items-center gap-1"
                  >
                    <Lock className="w-3 h-3" />
                  </span>
                )}
                {file.isExpired ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    Expiré
                  </span>
                ) : file.isLimitReached ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Limite atteinte
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Actif
                  </span>
                )}
              </div>
              <p className="text-xs text-[#64748B] font-mono mt-0.5">
                {file.originalName} • {formatFileSize(file.fileSize)} • Blipzy Cloud
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={copyShareLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            {copiedLink ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" />
                <span className="text-neon-lime">Lien copié !</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                <span>Copier le lien</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownloadQr}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            title="Télécharger le QR Code"
          >
            <QrIcon className="w-3.5 h-3.5 text-neon-lime" />
            <span>QR Code</span>
          </button>

          <Link
            href={`/f/${file.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-signal-cyan transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Page de téléchargement</span>
          </Link>

          <button
            onClick={handleOpenEdit}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Modifier</span>
          </button>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 rounded-xl bg-[#111827] hover:bg-rose-500/10 border border-[#263247] hover:border-rose-500/20 text-[#64748B] hover:text-rose-400 transition-colors"
            title="Supprimer ce fichier"
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Téléchargements</span>
            <Download className="w-4 h-4 text-neon-lime" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-bold text-2xl text-[#F5F7FA]">
              {stats.totalDownloads.toLocaleString()}
            </span>
            {file.maxDownloads && (
              <span className="text-xs text-[#64748B] font-mono">
                / {file.maxDownloads} max
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#64748B]">Téléchargements réels effectués</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Vues de la page</span>
            <Eye className="w-4 h-4 text-signal-cyan" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-bold text-2xl text-[#F5F7FA]">
              {stats.totalViews.toLocaleString()}
            </span>
            <span className="text-[11px] text-emerald-400 font-mono">
              ({conversionRate}% conv.)
            </span>
          </div>
          <p className="text-[11px] text-[#64748B]">Visites sur /f/{file.slug}</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Expiration</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-heading font-bold text-base text-[#F5F7FA] truncate">
            {file.expiresAt
              ? new Date(file.expiresAt).toLocaleDateString("fr-FR", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "Aucune"}
          </p>
          <p className="text-[11px] text-[#64748B]">
            {file.isExpired ? "Période expirée" : "Validité active"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Taille & Sécurité</span>
            <HardDrive className="w-4 h-4 text-purple-400" />
          </div>
          <p className="font-heading font-bold text-base text-[#F5F7FA]">
            {formatFileSize(file.fileSize)}
          </p>
          <p className="text-[11px] text-[#64748B]">
            {file.hasPassword ? "🔒 Mot de passe actif" : "🔓 Accès libre"}
          </p>
        </div>
      </div>

      {/* Downloads Over Time Chart */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-lime" />
            <h3 className="font-heading font-semibold text-sm text-[#F5F7FA]">
              Téléchargements sur les 7 derniers jours
            </h3>
          </div>
          <span className="text-xs text-[#64748B] font-mono">
            {stats.downloadsOverTime.reduce((sum, d) => sum + d.downloads, 0)} au cours de la semaine
          </span>
        </div>

        <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2 border-b border-[#1B2535]">
          {stats.downloadsOverTime.map((item, idx) => {
            const heightPercent = Math.max(
              Math.round((item.downloads / maxDownloadsDay) * 100),
              item.downloads > 0 ? 8 : 2
            );

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] font-mono text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.downloads}
                </span>
                <div className="w-full max-w-[36px] bg-[#151C2B] rounded-t-lg overflow-hidden flex items-end h-full">
                  <div
                    className="w-full bg-neon-lime rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className="text-[10px] text-[#64748B] font-mono truncate w-full text-center">
                  {new Date(item.date).toLocaleDateString("fr-FR", {
                    weekday: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Analytics Breakdown Grid (Devices, OS, Browsers, Countries) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Devices */}
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
            <Smartphone className="w-4 h-4 text-neon-lime" />
            <span>Appareils</span>
          </div>
          <div className="space-y-3">
            {stats.devices.length === 0 ? (
              <p className="text-xs text-[#64748B] py-2">Aucune donnée</p>
            ) : (
              stats.devices.map((d, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#94A3B8]">{d.name}</span>
                    <span className="font-mono text-[#F5F7FA]">{d.count} ({d.percentage}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#151C2B] overflow-hidden">
                    <div className="h-full bg-neon-lime" style={{ width: `${d.percentage}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Operating Systems */}
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
            <Monitor className="w-4 h-4 text-signal-cyan" />
            <span>Systèmes (OS)</span>
          </div>
          <div className="space-y-3">
            {stats.os.length === 0 ? (
              <p className="text-xs text-[#64748B] py-2">Aucune donnée</p>
            ) : (
              stats.os.map((o, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#94A3B8]">{o.name}</span>
                    <span className="font-mono text-[#F5F7FA]">{o.count} ({o.percentage}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#151C2B] overflow-hidden">
                    <div className="h-full bg-signal-cyan" style={{ width: `${o.percentage}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Browsers */}
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
            <Compass className="w-4 h-4 text-purple-400" />
            <span>Navigateurs</span>
          </div>
          <div className="space-y-3">
            {stats.browsers.length === 0 ? (
              <p className="text-xs text-[#64748B] py-2">Aucune donnée</p>
            ) : (
              stats.browsers.map((b, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#94A3B8]">{b.name}</span>
                    <span className="font-mono text-[#F5F7FA]">{b.count} ({b.percentage}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#151C2B] overflow-hidden">
                    <div className="h-full bg-purple-400" style={{ width: `${b.percentage}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Countries */}
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Localisation</span>
          </div>
          <div className="space-y-3">
            {stats.countries.length === 0 ? (
              <p className="text-xs text-[#64748B] py-2">Aucune donnée</p>
            ) : (
              stats.countries.map((c, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#94A3B8]">{c.name}</span>
                    <span className="font-mono text-[#F5F7FA]">{c.count} ({c.percentage}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#151C2B] overflow-hidden">
                    <div className="h-full bg-emerald-400" style={{ width: `${c.percentage}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Log Table */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden space-y-0">
        <div className="p-5 border-b border-[#1B2535] flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-sm text-[#F5F7FA]">
              Journal des téléchargements récents
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Historique en temps réel des téléchargements effectués pour ce fichier
            </p>
          </div>
          <span className="text-xs text-[#64748B] font-mono">
            {stats.recentActivity.length} enregistrements
          </span>
        </div>

        {stats.recentActivity.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#64748B]">
            Aucun téléchargement enregistré pour le moment.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                  <th className="py-3 px-4">Date & Heure</th>
                  <th className="py-3 px-4">Appareil</th>
                  <th className="py-3 px-4">OS & Navigateur</th>
                  <th className="py-3 px-4">Pays</th>
                  <th className="py-3 px-4 text-right">Adresse IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {stats.recentActivity.map((log) => (
                  <tr key={log.id} className="hover:bg-[#111827]/50 transition-colors">
                    <td className="py-3 px-4 font-mono text-[#F5F7FA] whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString("fr-FR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8] whitespace-nowrap">
                      {log.device || "Desktop"}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8] whitespace-nowrap">
                      {log.os || "Autre"} • {log.browser || "Autre"}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8] whitespace-nowrap">
                      {log.country || "Bénin"}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[#64748B] whitespace-nowrap">
                      {log.ipAddress ? `${log.ipAddress.slice(0, 7)}***` : "Anonyme"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl space-y-4">
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              Modifier les paramètres du fichier
            </h3>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                  Titre d'affichage
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                />
              </div>

              {/* Protection par mot de passe */}
              <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-neon-lime shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F5F7FA] flex items-center gap-2">
                        <span>Protection par mot de passe</span>
                        {data.file.hasPassword && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                            Actif
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#64748B]">
                        Exiger un mot de passe pour télécharger le fichier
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
                      {data.file.hasPassword
                        ? "Nouveau mot de passe (laisser vide pour conserver l'actuel)"
                        : "Définir le mot de passe secret *"}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          data.file.hasPassword
                            ? "•••••••••••• (Inchangé)"
                            : "Ex: Secret2026@"
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime pr-10 font-mono placeholder-[#64748B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswordInput(!showPasswordInput)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                        title={showPasswordInput ? "Masquer" : "Afficher"}
                      >
                        {showPasswordInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {data.file.hasPassword && (
                      <p className="text-[10px] text-[#64748B]">
                        Ce fichier est actuellement protégé. Pour supprimer la protection, désactivez l&apos;interrupteur ci-dessus.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                    Date d'expiration
                  </label>
                  <input
                    type="date"
                    value={editExpiresAt}
                    onChange={(e) => setEditExpiresAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                    Limite téléchargements
                  </label>
                  <input
                    type="number"
                    placeholder="Illimité"
                    value={editMaxDownloads}
                    onChange={(e) => setEditMaxDownloads(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl border border-[#263247] text-xs text-[#94A3B8] hover:text-[#F5F7FA]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover disabled:opacity-50"
                >
                  {isSavingEdit ? "Enregistrement..." : "Sauvegarder"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
