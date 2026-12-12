"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Download,
  Lock,
  FileText,
  FileArchive,
  Image as ImageIcon,
  Music,
  Video,
  FileCode,
  File as FileGeneric,
  AlertCircle,
  Clock,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Sparkles,
  QrCode as QrIcon,
  ShieldCheck,
  HardDrive,
  Loader2,
  ExternalLink,
  Layers,
  CheckSquare,
  Square,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Share2,
} from "lucide-react";
import {
  filesApi,
  formatFileSize,
  getBaseUrl,
  PublicShareInfo,
  PublicAlbumFileItem,
  PublicAlbumInfo,
  PublicFileInfo,
} from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function PublicFileDownloadPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [shareData, setShareData] = useState<PublicShareInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Password Unlock State
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Toast / Copy state
  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Album Selection & Lightbox State
  const [selectedFileIds, setSelectedFileIds] = useState<Set<string>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!slug) return;

    filesApi
      .getPublicInfo(slug)
      .then((data) => {
        setShareData(data);
        if (!data.hasPassword) {
          setIsUnlocked(true);
        }
        if (data.workspace?.brandColor && typeof document !== "undefined") {
          document.documentElement.style.setProperty("--workspace-accent", data.workspace.brandColor);
          document.documentElement.style.setProperty("--color-neon-lime", data.workspace.brandColor);
          document.documentElement.style.setProperty("--workspace-accent-hover", data.workspace.brandColor);
        }
      })
      .catch((err) => {
        setError(err.message || "Partage introuvable.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setPasswordError("Veuillez renseigner le mot de passe.");
      return;
    }

    setIsUnlocking(true);
    setPasswordError(null);

    try {
      const res = await filesApi.verifyPassword(slug, password);
      if (res.valid) {
        setIsUnlocked(true);
      } else {
        setPasswordError(res.message || "Mot de passe incorrect.");
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setPasswordError(err.message || "Mot de passe incorrect.");
    } finally {
      setIsUnlocking(false);
    }
  };

  const copyLink = () => {
    const fullUrl = window.location.href;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleDownloadQr = async () => {
    if (!shareData) return;
    try {
      await downloadStyledQr({
        title: `blipzy-${shareData.slug}`,
        data: window.location.href,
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

  const getFileIcon = (ext: string) => {
    const lower = ext.toLowerCase();
    if (["zip", "rar", "tar", "gz", "7z"].includes(lower)) {
      return <FileArchive className="w-8 h-8 text-amber-400" />;
    }
    if (["pdf", "doc", "docx", "txt"].includes(lower)) {
      return <FileText className="w-8 h-8 text-red-400" />;
    }
    if (["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(lower)) {
      return <ImageIcon className="w-8 h-8 text-signal-cyan" />;
    }
    if (["mp3", "wav", "ogg", "m4a"].includes(lower)) {
      return <Music className="w-8 h-8 text-purple-400" />;
    }
    if (["mp4", "mov", "avi", "webm"].includes(lower)) {
      return <Video className="w-8 h-8 text-pink-400" />;
    }
    if (["js", "ts", "json", "html", "css", "py"].includes(lower)) {
      return <FileCode className="w-8 h-8 text-emerald-400" />;
    }
    return <FileGeneric className="w-8 h-8 text-neon-lime" />;
  };

  const isImageExt = (ext: string) =>
    ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(ext.toLowerCase());

  // Toggle selection for album files
  const toggleSelectFile = (fileId: string) => {
    setSelectedFileIds((prev) => {
      const next = new Set(prev);
      if (next.has(fileId)) {
        next.delete(fileId);
      } else {
        next.add(fileId);
      }
      return next;
    });
  };

  const selectAllFiles = (files: PublicAlbumFileItem[]) => {
    if (selectedFileIds.size === files.length) {
      setSelectedFileIds(new Set());
    } else {
      setSelectedFileIds(new Set(files.map((f) => f.id)));
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-[#94A3B8] font-heading tracking-wide">
            Chargement sécurisé du partage...
          </p>
        </div>
      </div>
    );
  }

  // ERROR OR NOT FOUND
  if (error || !shareData) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Partage introuvable
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              {error || "Ce document ou cet album a été supprimé ou n'existe pas."}
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            Découvrir Blipzy
          </Link>
        </div>
      </div>
    );
  }

  // EXPIRED
  if (shareData.isExpired) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-rose-500/20 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Lien de partage expiré
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              La date d&apos;expiration configurée pour ce partage est désormais dépassée.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  // LIMIT REACHED
  if (shareData.isLimitReached) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-amber-500/20 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Limite de téléchargements atteinte
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              Ce contenu a atteint son quota maximum de téléchargements autorisé ({shareData.maxDownloads}).
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  // PASSWORD PROMPT SCREEN
  if (shareData.hasPassword && !isUnlocked) {
    const isAlbum = shareData.type === "album";

    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full pt-2">
          <Link href="/" className="flex items-center gap-2.5 group">
            {shareData.workspace?.logoUrl ? (
              <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center overflow-hidden shrink-0">
                <img src={shareData.workspace.logoUrl} alt={shareData.workspace.name} className="w-full h-full object-contain p-1" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                {isAlbum ? <Layers className="w-4 h-4" /> : <HardDrive className="w-4 h-4" />}
              </div>
            )}
            <span className="font-heading font-bold text-base text-[#F5F7FA]">
              {shareData.workspace?.name || (
                <>
                  Blipzy <span className="text-neon-lime">{isAlbum ? "Album" : "Files"}</span>
                </>
              )}
            </span>
          </Link>
        </div>

        <div className="max-w-md w-full mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>

          <div className="text-center">
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              {isAlbum ? "Album protégé par code secret" : "Fichier protégé par mot de passe"}
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              {isAlbum
                ? `L'album « ${shareData.title} » nécessite un code d'accès pour afficher les photos et télécharger les fichiers.`
                : "Ce document partagé nécessite une clé d'accès pour être déverrouillé et téléchargé."}
            </p>
          </div>

          {passwordError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Code secret / Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Entrez le mot de passe..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-amber-400/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F5F7FA] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isUnlocking || !password}
              className="w-full py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)] flex items-center justify-center gap-2"
            >
              {isUnlocking ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Vérification...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Déverrouiller l&apos;accès</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center text-xs text-[#64748B] py-4">
          {shareData.workspace?.hideBranding ? (
            <p>{shareData.workspace.footerText || shareData.workspace.name || ""}</p>
          ) : (
            <p>
              {shareData.workspace?.footerText ? `${shareData.workspace.footerText} • ` : ""}
              Propulsé par <Link href="/" className="text-neon-lime hover:underline">Blipzy</Link> • Stockage Cloud Haute Performance
            </p>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: ALBUM / EVENT PACK GALLERY VIEW
  // =========================================================================
  if (shareData.type === "album") {
    const album = shareData as PublicAlbumInfo;
    const allFiles = album.files || [];
    const fullZipDownloadUrl = filesApi.getAlbumZipDownloadUrl(slug, password || undefined);
    const selectiveZipDownloadUrl = filesApi.getAlbumZipDownloadUrl(
      slug,
      password || undefined,
      Array.from(selectedFileIds)
    );

    const activeLightboxFile =
      lightboxIndex !== null && allFiles[lightboxIndex] ? allFiles[lightboxIndex] : null;

    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
        {/* Top Navbar */}
        <header className="max-w-6xl mx-auto w-full flex items-center justify-between pb-6 border-b border-[#1B2535]">
          <Link href="/" className="flex items-center gap-2.5 group">
            {shareData.workspace?.logoUrl ? (
              <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                <img src={shareData.workspace.logoUrl} alt={shareData.workspace.name} className="w-full h-full object-contain p-1" />
              </div>
            ) : (
              <div className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
            )}
            <div>
              <span className="font-heading font-bold text-base text-[#F5F7FA] block leading-none">
                {shareData.workspace?.name || (
                  <>
                    Blipzy <span className="text-neon-lime">Album</span>
                  </>
                )}
              </span>
              <span className="text-[10px] text-[#64748B] font-mono">Galerie d&apos;album</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              {copiedLink ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" />
                  <span className="text-neon-lime">Lien copié</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>Partager</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadQr}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-neon-lime transition-colors"
              title="Télécharger le QR code de l'album"
            >
              <QrIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">QR Code</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-6xl w-full mx-auto py-8 space-y-8 flex-1">
          {/* Album Hero Header */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
                  Album Multi-fichiers
                </span>
                {album.hasPassword && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-amber-400 font-mono">
                    <Lock className="w-3 h-3" /> Protégé
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                {album.title}
              </h1>

              {album.description && (
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {album.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] font-mono pt-1">
                <span>
                  <strong className="text-[#F5F7FA]">{album.totalFiles}</strong> fichiers
                </span>
                <span>•</span>
                <span>
                  Volume : <strong className="text-neon-lime">{formatFileSize(album.totalSize)}</strong>
                </span>
                <span>•</span>
                <span>Partagé par {album.ownerName}</span>
              </div>
            </div>

            {/* Action Bar (Download Full ZIP) */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <a
                href={fullZipDownloadUrl}
                download={`${album.title}.zip`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-neon-lime text-obsidian font-heading font-bold text-sm hover:bg-lime-hover transition-all shadow-[0_0_30px_rgba(199,255,0,0.25)] group text-center"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                <span>Tout télécharger en ZIP ({formatFileSize(album.totalSize)})</span>
              </a>

              <div className="flex items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => selectAllFiles(allFiles)}
                  className="text-xs text-[#94A3B8] hover:text-neon-lime transition-colors inline-flex items-center gap-1"
                >
                  {selectedFileIds.size === allFiles.length ? (
                    <>
                      <CheckSquare className="w-3.5 h-3.5 text-neon-lime" />
                      <span>Tout désélectionner</span>
                    </>
                  ) : (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      <span>Tout sélectionner</span>
                    </>
                  )}
                </button>

                {selectedFileIds.size > 0 && (
                  <span className="text-neon-lime font-mono text-[11px]">
                    {selectedFileIds.size} sélectionné(s)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Sticky Selective Download Float Bar */}
          {selectedFileIds.size > 0 && (
            <div className="sticky top-4 z-40 p-4 rounded-2xl bg-[#0D1320]/95 backdrop-blur-md border border-neon-lime/40 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex items-center justify-between gap-4 animate-in slide-in-from-top duration-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime font-mono text-xs font-bold">
                  {selectedFileIds.size}
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    {selectedFileIds.size} fichier(s) sélectionné(s)
                  </span>
                  <span className="text-[10px] text-[#94A3B8]">
                    Téléchargez uniquement vos clichés favoris dans une archive ZIP sur mesure.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedFileIds(new Set())}
                  className="px-3 py-2 rounded-xl text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                >
                  Annuler
                </button>
                <a
                  href={selectiveZipDownloadUrl}
                  download={`${album.title}-selection.zip`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neon-lime text-obsidian font-heading font-semibold text-xs hover:bg-lime-hover transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger la sélection ({selectedFileIds.size})</span>
                </a>
              </div>
            </div>
          )}

          {/* Photos & Files Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {allFiles.map((file, index) => {
              const isImg = isImageExt(file.extension);
              const previewUrl = filesApi.getPreviewUrl(file.slug, password || undefined);
              const downloadUrl = filesApi.getDownloadUrl(file.slug, password || undefined);
              const isSelected = selectedFileIds.has(file.id);

              return (
                <div
                  key={file.id}
                  className={`group relative rounded-2xl bg-[#0D1320] border transition-all overflow-hidden flex flex-col ${
                    isSelected
                      ? "border-neon-lime ring-2 ring-neon-lime/20 shadow-[0_0_20px_rgba(199,255,0,0.15)]"
                      : "border-[#263247] hover:border-neon-lime/40"
                  }`}
                >
                  {/* Select Checkbox (Top Left) */}
                  <button
                    type="button"
                    onClick={() => toggleSelectFile(file.id)}
                    className="absolute top-2.5 left-2.5 z-20 p-1.5 rounded-lg bg-[#080B12]/80 backdrop-blur-sm border border-[#263247] text-[#F5F7FA] hover:text-neon-lime transition-colors"
                    title={isSelected ? "Désélectionner" : "Sélectionner"}
                  >
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4 text-neon-lime" />
                    ) : (
                      <Square className="w-4 h-4 text-[#94A3B8]" />
                    )}
                  </button>

                  {/* Thumbnail / Image Area */}
                  {isImg ? (
                    <div
                      onClick={() => setLightboxIndex(index)}
                      className="aspect-square bg-[#080B12] cursor-pointer overflow-hidden relative group/img"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl}
                        alt={file.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="p-2 rounded-xl bg-black/60 backdrop-blur-sm text-neon-lime">
                          <Maximize2 className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-square bg-[#111827] flex items-center justify-center text-neon-lime">
                      {getFileIcon(file.extension)}
                    </div>
                  )}

                  {/* File Footer Details */}
                  <div className="p-3 bg-[#0D1320] border-t border-[#1B2535] flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#F5F7FA] truncate" title={file.title}>
                        {file.title}
                      </p>
                      <p className="text-[10px] text-[#64748B] font-mono mt-0.5">
                        {formatFileSize(file.fileSize)}
                      </p>
                    </div>

                    {/* Quick Single Download */}
                    <a
                      href={downloadUrl}
                      download={file.originalName}
                      className="p-2 rounded-xl bg-[#151C2B] hover:bg-neon-lime hover:text-obsidian border border-[#263247] text-[#94A3B8] transition-colors shrink-0"
                      title="Télécharger cette photo"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </main>

        {/* Lightbox Fullscreen Modal */}
        {activeLightboxFile && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 animate-in fade-in duration-200">
            {/* Top Lightbox Bar */}
            <div className="flex items-center justify-between max-w-5xl mx-auto w-full">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#F5F7FA] truncate">
                  {activeLightboxFile.title}
                </h3>
                <p className="text-[10px] text-[#94A3B8] font-mono">
                  {formatFileSize(activeLightboxFile.fileSize)} • Photo {lightboxIndex! + 1} sur{" "}
                  {allFiles.length}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={filesApi.getDownloadUrl(activeLightboxFile.slug, password || undefined)}
                  download={activeLightboxFile.originalName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>

                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-xl bg-[#151C2B] text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                  title="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Middle Image Preview + Prev/Next buttons */}
            <div className="relative flex items-center justify-center flex-1 my-4">
              {lightboxIndex! > 0 && (
                <button
                  onClick={() => setLightboxIndex(lightboxIndex! - 1)}
                  className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-black/60 text-[#F5F7FA] hover:text-neon-lime hover:bg-black/80 transition-colors"
                  title="Précédent"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={filesApi.getPreviewUrl(activeLightboxFile.slug, password || undefined)}
                alt={activeLightboxFile.title}
                className="max-h-[75vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
              />

              {lightboxIndex! < allFiles.length - 1 && (
                <button
                  onClick={() => setLightboxIndex(lightboxIndex! + 1)}
                  className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-black/60 text-[#F5F7FA] hover:text-neon-lime hover:bg-black/80 transition-colors"
                  title="Suivant"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom thumbnail scroller */}
            <div className="max-w-3xl mx-auto w-full flex items-center justify-center gap-2 overflow-x-auto py-2 custom-scrollbar">
              {allFiles.map((f, idx) => (
                <button
                  key={f.id}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-12 h-12 rounded-lg overflow-hidden shrink-0 border transition-all ${
                    idx === lightboxIndex
                      ? "border-neon-lime ring-2 ring-neon-lime/30 scale-105"
                      : "border-[#263247] opacity-60 hover:opacity-100"
                  }`}
                >
                  {isImageExt(f.extension) ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={filesApi.getPreviewUrl(f.slug, password || undefined)}
                      alt={f.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#111827] flex items-center justify-center text-[9px] text-[#94A3B8]">
                      {f.extension.toUpperCase()}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="max-w-6xl mx-auto w-full pt-8 text-center text-xs text-[#64748B] space-y-2 border-t border-[#1B2535]">
          {shareData.workspace?.hideBranding ? (
            <p>{shareData.workspace.footerText || shareData.workspace.name || ""}</p>
          ) : (
            <p>
              {shareData.workspace?.footerText ? `${shareData.workspace.footerText} • ` : ""}
              Propulsé par <Link href="/" className="text-neon-lime font-semibold hover:underline">Blipzy</Link> • Partagez vos albums et fichiers sans limite.
            </p>
          )}
        </footer>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: SINGLE FILE VIEW
  // =========================================================================
  const file = shareData as PublicFileInfo;
  const downloadUrl = filesApi.getDownloadUrl(slug, password || undefined);
  const previewUrl = filesApi.getPreviewUrl(slug, password || undefined);

  const isImage = isImageExt(file.extension);
  const isAudio = ["mp3", "wav", "ogg", "m4a"].includes(file.extension.toLowerCase());
  const isPdf = file.extension.toLowerCase() === "pdf";

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Navbar */}
      <header className="max-w-4xl mx-auto w-full flex items-center justify-between pb-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          {file.workspace?.logoUrl ? (
            <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
              <img src={file.workspace.logoUrl} alt={file.workspace.name} className="w-full h-full object-contain p-1" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
              <HardDrive className="w-5 h-5" />
            </div>
          )}
          <div>
            <span className="font-heading font-bold text-base text-[#F5F7FA] block leading-none">
              {file.workspace?.name || (
                <>
                  Blipzy <span className="text-neon-lime">Files</span>
                </>
              )}
            </span>
            <span className="text-[10px] text-[#64748B] font-mono">Transfert sécurisé</span>
          </div>
        </Link>

        <Link
          href="/register"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-neon-lime transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Partagez vos fichiers gratuitement</span>
        </Link>
      </header>

      {/* Main Download Card */}
      <main className="max-w-xl w-full mx-auto space-y-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-6">
          {/* File Header */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center shrink-0">
              {getFileIcon(file.extension)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-heading font-bold text-[#F5F7FA] truncate" title={file.title}>
                  {file.title}
                </h1>
                {file.hasPassword && (
                  <span
                    title="Fichier protégé"
                    className="shrink-0 p-1 rounded-md bg-amber-400/10 border border-amber-400/20 text-amber-400"
                  >
                    <Lock className="w-3 h-3" />
                  </span>
                )}
              </div>
              <p className="text-xs text-[#64748B] font-mono truncate mt-0.5" title={file.originalName}>
                {file.originalName}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#94A3B8] mt-2 font-mono">
                <span className="font-semibold text-neon-lime">{formatFileSize(file.fileSize)}</span>
                <span>•</span>
                <span>Partagé par {file.ownerName}</span>
              </div>
            </div>
          </div>

          {/* Inline Media Preview (Image, Audio, PDF) */}
          {isImage && (
            <div className="rounded-2xl border border-[#263247] bg-[#111827] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={file.title}
                className="w-full max-h-72 object-contain bg-[#080B12]/80"
              />
            </div>
          )}

          {isAudio && (
            <div className="p-4 rounded-2xl border border-[#263247] bg-[#111827] space-y-2">
              <span className="text-[11px] font-mono text-[#94A3B8] block">Lecteur audio direct :</span>
              <audio controls className="w-full" src={previewUrl}>
                Votre navigateur ne supporte pas la lecture audio.
              </audio>
            </div>
          )}

          {isPdf && (
            <div className="p-3 rounded-2xl border border-[#263247] bg-[#111827] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <FileText className="w-4 h-4 text-red-400" />
                <span>Document PDF prêt à être consulté</span>
              </div>
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-signal-cyan hover:underline"
              >
                <span>Aperçu plein écran</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Primary Action: Download Button */}
          <div className="space-y-3 pt-2">
            <a
              href={downloadUrl}
              download={file.originalName}
              className="w-full py-3.5 rounded-2xl bg-neon-lime text-obsidian font-heading font-bold text-sm hover:bg-lime-hover transition-all shadow-[0_0_30px_rgba(199,255,0,0.25)] flex items-center justify-center gap-2.5 group"
            >
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              <span>Télécharger le fichier ({formatFileSize(file.fileSize)})</span>
            </a>

            {/* Sub-actions (Copy link, QR Code) */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={copyLink}
                className="py-2.5 px-3 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors flex items-center justify-center gap-2"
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
                className="py-2.5 px-3 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors flex items-center justify-center gap-2"
              >
                <QrIcon className="w-3.5 h-3.5 text-neon-lime" />
                <span>Télécharger QR</span>
              </button>
            </div>
          </div>

          {/* Security & Expiration Info */}
          <div className="pt-4 border-t border-[#1B2535] flex items-center justify-between text-[11px] text-[#64748B] font-mono">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Analyse et chiffrement sécurisé Blipzy</span>
            </div>
            {file.expiresAt && (
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>
                  Expire le{" "}
                  {new Date(file.expiresAt).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "short",
                  })}
                </span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full pt-8 text-center text-xs text-[#64748B] space-y-2">
        {file.workspace?.hideBranding ? (
          <p>{file.workspace.footerText || file.workspace.name || ""}</p>
        ) : (
          <p>
            {file.workspace?.footerText ? `${file.workspace.footerText} • ` : ""}
            Propulsé par <Link href="/" className="text-neon-lime font-semibold hover:underline">Blipzy</Link> • La plateforme tout-en-un de liens courts, QR codes et transfert de fichiers.
          </p>
        )}
      </footer>
    </div>
  );
}
