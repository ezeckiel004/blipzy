"use client";

import { asCaughtError } from "@/lib/errors";
import { afterEffect } from "@/lib/deferred";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  UploadCloud,
  Search,
  Download,
  Copy,
  Trash2,
  Lock,
  FileText,
  FileArchive,
  Image as ImageIcon,
  Music,
  Video,
  FileCode,
  File as FileGeneric,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  QrCode as QrIcon,
  HardDrive,
  Sparkles,
  Loader2,
  RefreshCw,
  Eye,
  EyeOff,
  BarChart3,
  Layers,
  ChevronDown,
  ChevronRight,
  Edit3,
  X,
} from "lucide-react";
import {
  filesApi,
  formatFileSize,
  getBaseUrl,
  SharedFileItem,
  SharedAlbumItem,
  UserFileQuotas,
} from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

export default function FilesPage() {
  const { language, dt } = useLanguage();
  const [files, setFiles] = useState<SharedFileItem[]>([]);
  const [albums, setAlbums] = useState<SharedAlbumItem[]>([]);
  const [quotas, setQuotas] = useState<UserFileQuotas | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "albums" | "files">("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [expandedAlbumIds, setExpandedAlbumIds] = useState<Set<string>>(new Set());

  // Edit State (File or Album)
  const [editingItem, setEditingItem] = useState<{
    type: "file" | "album";
    id: string;
    title: string;
    description?: string;
    hasPassword: boolean;
    expiresAt?: string;
    maxDownloads?: string;
    isActive: boolean;
  } | null>(null);
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const toggleAlbumExpanded = (id: string) => {
    setExpandedAlbumIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleOpenEdit = (item: SharedFileItem | SharedAlbumItem, type: "file" | "album") => {
    setEditingItem({
      type,
      id: item.id,
      title: item.title,
      description: "description" in item ? (item.description || "") : "",
      hasPassword: Boolean(item.hasPassword),
      expiresAt: item.expiresAt ? new Date(item.expiresAt).toISOString().split("T")[0] : "",
      maxDownloads: item.maxDownloads ? String(item.maxDownloads) : "",
      isActive: item.isActive,
    });
    setEnablePasswordProtection(Boolean(item.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    let passwordPayload: string | undefined = undefined;
    if (!enablePasswordProtection && editingItem.hasPassword) {
      passwordPayload = "";
    } else if (enablePasswordProtection && newPassword.trim()) {
      passwordPayload = newPassword.trim();
    }

    const updatedHasPassword = enablePasswordProtection
      ? (newPassword.trim() ? true : editingItem.hasPassword)
      : false;

    setIsSavingEdit(true);
    try {
      if (editingItem.type === "file") {
        const updated = await filesApi.update(editingItem.id, {
          title: editingItem.title.trim(),
          password: passwordPayload,
          expiresAt: editingItem.expiresAt ? new Date(editingItem.expiresAt).toISOString() : undefined,
          maxDownloads: editingItem.maxDownloads ? parseInt(editingItem.maxDownloads, 10) : undefined,
          isActive: editingItem.isActive,
        });
        setFiles((prev) =>
          prev.map((f) =>
            f.id === editingItem.id
              ? {
                  ...f,
                  ...updated,
                  title: editingItem.title.trim(),
                  isActive: editingItem.isActive,
                  hasPassword: updatedHasPassword,
                }
              : f
          )
        );
        showToast(language === "fr" ? "Fichier mis à jour avec succès." : "File updated successfully.");
      } else {
        const updated = await filesApi.updateAlbum(editingItem.id, {
          title: editingItem.title.trim(),
          description: editingItem.description?.trim(),
          password: passwordPayload,
          expiresAt: editingItem.expiresAt ? new Date(editingItem.expiresAt).toISOString() : undefined,
          maxDownloads: editingItem.maxDownloads ? parseInt(editingItem.maxDownloads, 10) : undefined,
          isActive: editingItem.isActive,
        });
        setAlbums((prev) =>
          prev.map((a) =>
            a.id === editingItem.id
              ? {
                  ...a,
                  ...updated,
                  title: editingItem.title.trim(),
                  description: editingItem.description?.trim() || null,
                  isActive: editingItem.isActive,
                  hasPassword: updatedHasPassword,
                }
              : a
          )
        );
        showToast(language === "fr" ? "Album mis à jour avec succès." : "Album updated successfully.");
      }
      setEditingItem(null);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      alert(err.message || (language === "fr" ? "Erreur lors de la mise à jour." : "Update failed."));
    } finally {
      setIsSavingEdit(false);
    }
  };

  const fetchFilesAndQuotas = async () => {
    try {
      const [allData, userQuotas] = await Promise.all([
        filesApi.getAll(),
        filesApi.getQuotas().catch(() => null),
      ]);
      setFiles(allData.files || []);
      setAlbums(allData.albums || []);
      if (userQuotas) setQuotas(userQuotas);
    } catch (err) {
      console.error("Erreur chargement fichiers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => afterEffect(fetchFilesAndQuotas), []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyShareLink = (slug: string) => {
    const fullUrl = `${getBaseUrl()}/f/${slug}`;
    navigator.clipboard.writeText(fullUrl);
    showToast(language === "fr" ? `Lien copié : ${fullUrl}` : `Link copied: ${fullUrl}`);
  };

  const handleDeleteFile = async (id: string, name: string) => {
    if (
      !confirm(
        language === "fr"
          ? `Êtes-vous sûr de vouloir supprimer définitivement « ${name} » ?`
          : `Are you sure you want to permanently delete "${name}"?`
      )
    ) {
      return;
    }

    setDeletingId(id);
    try {
      await filesApi.delete(id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      showToast(language === "fr" ? "Fichier supprimé avec succès." : "File deleted successfully.");
      filesApi.getQuotas().then(setQuotas).catch(() => {});
    } catch (rawError) {
   const err = asCaughtError(rawError);
      alert(err.message || (language === "fr" ? "Erreur lors de la suppression du fichier." : "Error deleting file."));
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteAlbum = async (id: string, title: string) => {
    if (
      !confirm(
        language === "fr"
          ? `Êtes-vous sûr de vouloir supprimer définitivement l'album « ${title} » et tous ses fichiers ?`
          : `Are you sure you want to permanently delete album "${title}" and all its files?`
      )
    ) {
      return;
    }

    setDeletingId(id);
    try {
      await filesApi.deleteAlbum(id);
      setAlbums((prev) => prev.filter((a) => a.id !== id));
      showToast(language === "fr" ? "Album supprimé avec succès." : "Album deleted successfully.");
      filesApi.getQuotas().then(setQuotas).catch(() => {});
    } catch (rawError) {
   const err = asCaughtError(rawError);
      alert(err.message || (language === "fr" ? "Erreur lors de la suppression de l'album." : "Error deleting album."));
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownloadQr = async (slug: string, title: string) => {
    const fullUrl = `${getBaseUrl()}/f/${slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-${slug}`,
        data: fullUrl,
        foreground: "#080B12",
        background: "#FFFFFF",
        dotStyle: "rounded",
        cornerStyle: "extra-rounded",
        format: "png",
        size: 1024,
      });
      showToast(language === "fr" ? "QR code téléchargé !" : "QR code downloaded!");
    } catch {
      showToast(language === "fr" ? "Impossible de télécharger le QR code" : "Failed to download QR code");
    }
  };

  const getFileIcon = (ext: string) => {
    const lowerExt = ext.toLowerCase();
    if (["zip", "rar", "tar", "gz", "7z"].includes(lowerExt)) {
      return <FileArchive className="w-5 h-5 text-amber-400" />;
    }
    if (["pdf", "doc", "docx", "txt", "rtf", "odt"].includes(lowerExt)) {
      return <FileText className="w-5 h-5 text-red-400" />;
    }
    if (["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(lowerExt)) {
      return <ImageIcon className="w-5 h-5 text-signal-cyan" />;
    }
    if (["mp3", "wav", "ogg", "m4a", "flac"].includes(lowerExt)) {
      return <Music className="w-5 h-5 text-purple-400" />;
    }
    if (["mp4", "mov", "avi", "mkv", "webm"].includes(lowerExt)) {
      return <Video className="w-5 h-5 text-pink-400" />;
    }
    if (["js", "ts", "json", "html", "css", "py", "sql"].includes(lowerExt)) {
      return <FileCode className="w-5 h-5 text-emerald-400" />;
    }
    return <FileGeneric className="w-5 h-5 text-[#94A3B8]" />;
  };

  // Filter items
  const filteredFiles = files.filter(
    (f) =>
      f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.originalName.toLowerCase().includes(search.toLowerCase()) ||
      f.slug.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAlbums = albums.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.slug.toLowerCase().includes(search.toLowerCase()) ||
      (a.description && a.description.toLowerCase().includes(search.toLowerCase()))
  );

  const totalItems =
    activeTab === "all"
      ? filteredFiles.length + filteredAlbums.length
      : activeTab === "albums"
      ? filteredAlbums.length
      : filteredFiles.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0D1320] border border-neon-lime/40 text-xs text-[#F5F7FA] shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Partage de fichiers & albums" : "File & Album Sharing"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
              Blipzy Cloud
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Hébergement sans limite de bande passante, galeries d'albums, téléchargement ZIP et QR codes automatiques."
              : "Unlimited bandwidth hosting, album galleries, instant ZIP download and automatic QR codes."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setLoading(true);
              fetchFilesAndQuotas();
            }}
            disabled={loading}
            className="p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#3B4C68] transition-colors cursor-pointer"
            title={language === "fr" ? "Rafraîchir" : "Refresh"}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <Link
            href="/app/files/upload"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            <span>{language === "fr" ? "Nouveau partage / Album" : "New Share / Album"}</span>
          </Link>
        </div>
      </div>

      {/* Quotas & Usage Banner */}
      {quotas && (
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center shrink-0">
              <HardDrive className="w-6 h-6 text-neon-lime" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-sm text-[#F5F7FA]">
                  {language === "fr" ? `Forfait ${quotas.plan}` : `${quotas.plan} Plan`}
                </span>
                <span className="text-xs text-[#64748B]">•</span>
                <span className="text-xs text-[#94A3B8]">
                  {quotas.usedFiles} {language === "fr" ? "fichiers" : "files"}{" "}
                  {quotas.usedAlbums ? `+ ${quotas.usedAlbums} ${language === "fr" ? "albums" : "albums"}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1.5 text-xs text-[#64748B] flex-wrap">
                <span>
                  {language === "fr" ? "Fichier max :" : "Max file:"}{" "}
                  <strong className="text-[#F5F7FA]">
                    {quotas.maxFileSizeMb} {language === "fr" ? "Mo" : "MB"}
                  </strong>
                </span>
                <span>•</span>
                <span>
                  {language === "fr" ? "Album max :" : "Max album:"}{" "}
                  <strong className="text-[#F5F7FA]">
                    {quotas.maxAlbumTotalSizeMb || 50} {language === "fr" ? "Mo" : "MB"}
                  </strong>{" "}
                  ({quotas.maxAlbumFiles || 15} photos)
                </span>
                <span>•</span>
                <span>
                  {language === "fr" ? "Rétention :" : "Retention:"}{" "}
                  <strong className="text-[#F5F7FA]">
                    {quotas.maxRetentionDays} {language === "fr" ? "jours" : "days"}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {quotas.plan !== "PRO" && (
              <Link
                href="/app/billing"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neon-lime hover:bg-lime-hover text-white text-xs font-heading font-semibold transition-all shadow-sm shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Augmenter mes quotas" : "Upgrade Quotas"}</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0D1320] border border-[#263247] w-fit">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeTab === "all"
                ? "bg-neon-lime text-obsidian shadow-sm"
                : "text-[#94A3B8] hover:text-[#F5F7FA]"
            }`}
          >
            {language === "fr" ? "Tous" : "All"} ({files.length + albums.length})
          </button>
          <button
            onClick={() => setActiveTab("albums")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeTab === "albums"
                ? "bg-neon-lime text-obsidian shadow-sm"
                : "text-[#94A3B8] hover:text-[#F5F7FA]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{language === "fr" ? "Albums Multi-fichiers" : "Multi-file Albums"} ({albums.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("files")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeTab === "files"
                ? "bg-neon-lime text-obsidian shadow-sm"
                : "text-[#94A3B8] hover:text-[#F5F7FA]"
            }`}
          >
            <FileGeneric className="w-3.5 h-3.5" />
            <span>{language === "fr" ? "Fichiers Uniques" : "Standalone Files"} ({files.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder={
              language === "fr"
                ? "Rechercher par titre, album ou slug..."
                : "Search by title, album or slug..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>
      </div>

      {/* Table / Empty state */}
      {loading ? (
        <div className="p-16 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-3">
          <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-[#94A3B8]">
            {language === "fr" ? "Chargement de vos partages..." : "Loading your shares..."}
          </p>
        </div>
      ) : totalItems === 0 ? (
        <div className="p-12 sm:p-16 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center mx-auto text-neon-lime">
            <UploadCloud className="w-7 h-7 stroke-[1.5]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-base text-[#F5F7FA]">
              {search
                ? (language === "fr" ? "Aucun élément correspondant" : "No matching items")
                : (language === "fr" ? "Aucun partage pour le moment" : "No files shared yet")}
            </h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto mt-1">
              {search
                ? (language === "fr" ? "Essayez une autre recherche ou réinitialisez le filtre." : "Try another search or reset your filter.")
                : (language === "fr" ? "Créez votre premier album ou partagez des documents uniques." : "Create your first album or share standalone files.")}
            </p>
          </div>

          {!search && (
            <Link
              href="/app/files/upload"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
            >
              <UploadCloud className="w-4 h-4" />
              <span>{language === "fr" ? "Créer mon premier partage" : "Create first share"}</span>
            </Link>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/60">
                  <th className="py-3.5 px-4">{language === "fr" ? "Contenu & Type" : "Content & Type"}</th>
                  <th className="py-3.5 px-4">{language === "fr" ? "Taille / Volume" : "Size / Volume"}</th>
                  <th className="py-3.5 px-4 text-center">{language === "fr" ? "Téléchargements" : "Downloads"}</th>
                  <th className="py-3.5 px-4 text-center">{language === "fr" ? "Vues" : "Views"}</th>
                  <th className="py-3.5 px-4 text-center">{language === "fr" ? "Expiration" : "Expiration"}</th>
                  <th className="py-3.5 px-4 text-center">{language === "fr" ? "Statut" : "Status"}</th>
                  <th className="py-3.5 px-4 text-right">{language === "fr" ? "Actions" : "Actions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {/* 1. ALBUMS */}
                {(activeTab === "all" || activeTab === "albums") &&
                  filteredAlbums.map((album) => {
                    const isExpired = album.isExpired;
                    const isLimitReached = album.isLimitReached;
                    const isExpanded = expandedAlbumIds.has(album.id);

                    return (
                      <React.Fragment key={album.id}>
                        <tr
                          className="hover:bg-[#111827]/60 transition-colors group bg-neon-lime/[0.015]"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center shrink-0 text-neon-lime mt-0.5">
                                <Layers className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <Link
                                    href={`/f/${album.slug}`}
                                    target="_blank"
                                    className="font-heading font-bold text-sm text-[#F5F7FA] hover:text-neon-lime transition-colors truncate max-w-xs sm:max-w-md block"
                                  >
                                    {album.title}
                                  </Link>
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20 shrink-0">
                                    ALBUM ({album.filesCount})
                                  </span>
                                  {album.hasPassword && (
                                    <span
                                      title={language === "fr" ? "Protégé par mot de passe" : "Password Protected"}
                                      className="shrink-0 text-amber-400 p-0.5 rounded bg-amber-400/10 border border-amber-400/20"
                                    >
                                      <Lock className="w-3 h-3" />
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-[#64748B] font-mono mt-0.5">
                                  <span className="text-neon-lime/90 truncate">/f/{album.slug}</span>
                                  {album.description && (
                                    <>
                                      <span>•</span>
                                      <span className="truncate max-w-[200px]" title={album.description}>
                                        {album.description}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => toggleAlbumExpanded(album.id)}
                                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neon-lime hover:underline mt-1.5 cursor-pointer"
                                >
                                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                                  <span>
                                    {isExpanded
                                      ? (language === "fr" ? "Masquer les fichiers" : "Hide files")
                                      : (language === "fr" ? `Afficher les ${album.filesCount} fichiers` : `Show ${album.filesCount} files`)}
                                  </span>
                                </button>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-4 font-mono text-neon-lime font-medium whitespace-nowrap">
                            {formatFileSize(album.totalSize)}
                          </td>

                          <td className="py-4 px-4 text-center font-heading font-bold text-sm text-[#F5F7FA] whitespace-nowrap">
                            {album.downloadsCount.toLocaleString()}
                            {album.maxDownloads && (
                              <span className="text-[#64748B] font-normal text-xs ml-1">
                                / {album.maxDownloads}
                              </span>
                            )}
                          </td>

                          <td className="py-4 px-4 text-center text-xs text-[#94A3B8] font-mono whitespace-nowrap">
                            {album.viewsCount.toLocaleString()}
                          </td>

                          <td className="py-4 px-4 text-center text-[#94A3B8] font-mono text-[11px] whitespace-nowrap">
                            {album.expiresAt ? (
                              <span className={isExpired ? "text-rose-400 font-semibold" : "text-[#94A3B8]"}>
                                {new Date(album.expiresAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            ) : (
                              <span className="text-[#64748B]">{language === "fr" ? "Sans fin" : "Never"}</span>
                            )}
                          </td>

                          <td className="py-4 px-4 text-center whitespace-nowrap">
                            {isExpired ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                                {language === "fr" ? "Expiré" : "Expired"}
                              </span>
                            ) : isLimitReached ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                {language === "fr" ? "Limite atteinte" : "Limit reached"}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                {language === "fr" ? "Actif" : "Active"}
                              </span>
                            )}
                          </td>

                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => copyShareLink(album.slug)}
                                className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors cursor-pointer"
                                title={language === "fr" ? "Copier le lien de l'album" : "Copy album link"}
                              >
                                <Copy className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => handleDownloadQr(album.slug, album.title)}
                                className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors cursor-pointer"
                                title={language === "fr" ? "Télécharger le QR Code de l'album" : "Download album QR Code"}
                              >
                                <QrIcon className="w-4 h-4" />
                              </button>

                              <Link
                                href={`/f/${album.slug}`}
                                target="_blank"
                                className="p-2 rounded-lg text-[#94A3B8] hover:text-signal-cyan hover:bg-[#151C2B] transition-colors"
                                title={language === "fr" ? "Ouvrir la galerie publique" : "Open public gallery"}
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Link>

                              <button
                                onClick={() => handleOpenEdit(album, "album")}
                                className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors cursor-pointer"
                                title={language === "fr" ? "Modifier l'album" : "Edit album"}
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => handleDeleteAlbum(album.id, album.title)}
                                disabled={deletingId === album.id}
                                className="p-2 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors disabled:opacity-50 cursor-pointer"
                                title={language === "fr" ? "Supprimer définitivement l'album" : "Permanently delete album"}
                              >
                                {deletingId === album.id ? (
                                  <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>

                        {isExpanded && album.files && album.files.length > 0 && (
                          <tr className="bg-[#090D16]">
                            <td colSpan={7} className="p-0">
                              <div className="p-4 sm:p-5 border-y border-[#1B2535] bg-[#090D16] space-y-3">
                                <div className="flex items-center justify-between text-xs text-[#94A3B8] font-mono pb-2 border-b border-[#1B2535]/80">
                                  <span className="font-medium text-[#F5F7FA]">
                                    {language === "fr"
                                      ? `Fichiers de l'album « ${album.title} » (${album.files.length})`
                                      : `Files in album "${album.title}" (${album.files.length})`}
                                  </span>
                                  <span>
                                    {language === "fr" ? "Volume total :" : "Total size:"} {formatFileSize(album.totalSize)}
                                  </span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                  {album.files.map((subFile) => (
                                    <div
                                      key={subFile.id}
                                      className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] hover:border-[#3B4C68] transition-colors"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        <div className="w-8 h-8 rounded-lg bg-[#111827] flex items-center justify-center shrink-0">
                                          {getFileIcon(subFile.extension)}
                                        </div>
                                        <div className="min-w-0">
                                          <p
                                            className="text-xs font-semibold text-[#F5F7FA] truncate"
                                            title={subFile.originalName}
                                          >
                                            {subFile.title || subFile.originalName}
                                          </p>
                                          <p className="text-[10px] text-[#64748B] font-mono">
                                            {formatFileSize(subFile.fileSize)} • .{subFile.extension}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => copyShareLink(subFile.slug)}
                                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#1B2535] transition-colors cursor-pointer"
                                          title={language === "fr" ? "Copier le lien direct de ce fichier" : "Copy direct file link"}
                                        >
                                          <Copy className="w-3.5 h-3.5" />
                                        </button>
                                        <Link
                                          href={`/f/${subFile.slug}`}
                                          target="_blank"
                                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-signal-cyan hover:bg-[#1B2535] transition-colors"
                                          title={language === "fr" ? "Ouvrir la page du fichier" : "Open file page"}
                                        >
                                          <ExternalLink className="w-3.5 h-3.5" />
                                        </Link>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}

                {/* 2. STANDALONE FILES */}
                {(activeTab === "all" || activeTab === "files") &&
                  filteredFiles.map((file) => {
                    const isExpired = file.isExpired;
                    const isLimitReached = file.isLimitReached;

                    return (
                      <tr
                        key={file.id}
                        className="hover:bg-[#111827]/60 transition-colors group"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center shrink-0">
                              {getFileIcon(file.extension)}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/app/files/${file.id}`}
                                  className="font-heading font-semibold text-sm text-[#F5F7FA] hover:text-neon-lime transition-colors truncate max-w-xs sm:max-w-md block"
                                >
                                  {file.title}
                                </Link>
                                {file.hasPassword && (
                                  <span
                                    title={language === "fr" ? "Protégé par mot de passe" : "Password Protected"}
                                    className="shrink-0 text-amber-400 p-0.5 rounded bg-amber-400/10 border border-amber-400/20"
                                  >
                                    <Lock className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-[11px] text-[#64748B] font-mono mt-0.5">
                                <span className="text-neon-lime/90 truncate">/f/{file.slug}</span>
                                <span>•</span>
                                <span className="truncate max-w-[140px]" title={file.originalName}>
                                  {file.originalName}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 font-mono text-[#94A3B8] whitespace-nowrap">
                          {formatFileSize(file.fileSize)}
                        </td>

                        <td className="py-4 px-4 text-center font-heading font-bold text-sm text-[#F5F7FA] whitespace-nowrap">
                          {file.downloadsCount.toLocaleString()}
                          {file.maxDownloads && (
                            <span className="text-[#64748B] font-normal text-xs ml-1">
                              / {file.maxDownloads}
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-4 text-center text-xs text-[#94A3B8] font-mono whitespace-nowrap">
                          {file.viewsCount.toLocaleString()}
                        </td>

                        <td className="py-4 px-4 text-center text-[#94A3B8] font-mono text-[11px] whitespace-nowrap">
                          {file.expiresAt ? (
                            <span className={isExpired ? "text-rose-400 font-semibold" : "text-[#94A3B8]"}>
                              {new Date(file.expiresAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          ) : (
                            <span className="text-[#64748B]">{language === "fr" ? "Sans fin" : "Never"}</span>
                          )}
                        </td>

                        <td className="py-4 px-4 text-center whitespace-nowrap">
                          {isExpired ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                              {language === "fr" ? "Expiré" : "Expired"}
                            </span>
                          ) : isLimitReached ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              {language === "fr" ? "Limite atteinte" : "Limit reached"}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {language === "fr" ? "Actif" : "Active"}
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1">
                            <Link
                              href={`/app/files/${file.id}`}
                              className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors"
                              title={language === "fr" ? "Voir l'analyse et les statistiques" : "View analytics and stats"}
                            >
                              <BarChart3 className="w-4 h-4" />
                            </Link>

                            <button
                              onClick={() => copyShareLink(file.slug)}
                              className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors cursor-pointer"
                              title={language === "fr" ? "Copier le lien public" : "Copy public link"}
                            >
                              <Copy className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDownloadQr(file.slug, file.title)}
                              className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors cursor-pointer"
                              title={language === "fr" ? "Télécharger le QR Code" : "Download QR Code"}
                            >
                              <QrIcon className="w-4 h-4" />
                            </button>

                            <Link
                              href={`/f/${file.slug}`}
                              target="_blank"
                              className="p-2 rounded-lg text-[#94A3B8] hover:text-signal-cyan hover:bg-[#151C2B] transition-colors"
                              title={language === "fr" ? "Ouvrir la page de téléchargement" : "Open download page"}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>

                            <button
                              onClick={() => handleOpenEdit(file, "file")}
                              className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors cursor-pointer"
                              title={language === "fr" ? "Modifier le fichier" : "Edit file"}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDeleteFile(file.id, file.title)}
                              disabled={deletingId === file.id}
                              className="p-2 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors disabled:opacity-50 cursor-pointer"
                              title={language === "fr" ? "Supprimer définitivement" : "Delete permanently"}
                            >
                              {deletingId === file.id ? (
                                <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Modal (File or Album) */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-[#1B2535] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                    {editingItem.type === "album"
                      ? (language === "fr" ? "Modifier l'album" : "Edit Album")
                      : (language === "fr" ? "Modifier le fichier" : "Edit File")}
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    {language === "fr"
                      ? "Mise à jour des paramètres et options d'accès"
                      : "Update settings and access options"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  {language === "fr" ? "Titre" : "Title"} <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  placeholder={language === "fr" ? "Nom de l'élément" : "Item name"}
                />
              </div>

              {editingItem.type === "album" && (
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    {language === "fr" ? "Description" : "Description"}
                  </label>
                  <textarea
                    rows={2}
                    value={editingItem.description || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40 resize-none"
                    placeholder={language === "fr" ? "Description optionnelle..." : "Optional description..."}
                  />
                </div>
              )}

              {/* Protection par mot de passe / code PIN */}
              <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-neon-lime shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F5F7FA] flex items-center gap-2">
                        <span>{language === "fr" ? "Protection par mot de passe" : "Password Protection"}</span>
                        {editingItem.hasPassword && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                            {language === "fr" ? "Actif" : "Active"}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#64748B]">
                        {editingItem.type === "album"
                          ? (language === "fr"
                              ? "Exiger un code pour déverrouiller l'accès à l'album"
                              : "Require a code to unlock album access")
                          : (language === "fr"
                              ? "Exiger un code pour télécharger le fichier"
                              : "Require a code to download the file")}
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
                      {editingItem.hasPassword
                        ? (language === "fr"
                            ? "Nouveau mot de passe (laisser vide pour conserver l'actuel)"
                            : "New password (leave blank to keep current)")
                        : (language === "fr" ? "Définir le mot de passe secret *" : "Set secret password *")}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          editingItem.hasPassword
                            ? (language === "fr" ? "•••••••••••• (Inchangé)" : "•••••••••••• (Unchanged)")
                            : "Ex: Secret2026@"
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
                    {editingItem.hasPassword && (
                      <p className="text-[10px] text-[#64748B]">
                        {language === "fr"
                          ? "Cet élément est actuellement protégé. Pour supprimer la protection, désactivez l'interrupteur ci-dessus."
                          : "This item is currently protected. To remove protection, toggle off the switch above."}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    {language === "fr" ? "Date d'expiration" : "Expiration Date"}
                  </label>
                  <input
                    type="date"
                    value={editingItem.expiresAt || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, expiresAt: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    {language === "fr" ? "Téléchargements max" : "Max Downloads"}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editingItem.maxDownloads || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, maxDownloads: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                    placeholder={language === "fr" ? "Illimité" : "Unlimited"}
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2.5 text-xs text-[#94A3B8] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={editingItem.isActive}
                    onChange={(e) => setEditingItem({ ...editingItem, isActive: e.target.checked })}
                    className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
                  />
                  <span>
                    {language === "fr" ? "Activer l'accès public au lien" : "Enable public access to link"}
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#1B2535]">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  disabled={isSavingEdit}
                  className="px-4 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                >
                  {language === "fr" ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSavingEdit ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : null}
                  <span>{language === "fr" ? "Enregistrer" : "Save"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
