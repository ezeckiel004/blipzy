"use client";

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
} from "lucide-react";
import { filesApi, formatFileSize, getBaseUrl, PublicFileInfo } from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function PublicFileDownloadPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [file, setFile] = useState<PublicFileInfo | null>(null);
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
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  useEffect(() => {
    if (!slug) return;

    filesApi
      .getPublicInfo(slug)
      .then((data) => {
        setFile(data);
        if (!data.hasPassword) {
          setIsUnlocked(true);
        }
      })
      .catch((err) => {
        setError(err.message || "Fichier introuvable.");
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
    } catch (err: any) {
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
    if (!file) return;
    try {
      await downloadStyledQr({
        title: `blipzy-${file.slug}`,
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

  const isImage = file && ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(file.extension.toLowerCase());
  const isAudio = file && ["mp3", "wav", "ogg", "m4a"].includes(file.extension.toLowerCase());
  const isPdf = file && file.extension.toLowerCase() === "pdf";

  // LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-[#94A3B8] font-heading tracking-wide">
            Chargement sécurisé du fichier...
          </p>
        </div>
      </div>
    );
  }

  // ERROR OR NOT FOUND
  if (error || !file) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Fichier introuvable
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              {error || "Ce fichier a été supprimé ou n'existe pas."}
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

  // EXPIRED FILE
  if (file.isExpired) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-rose-500/20 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Lien de téléchargement expiré
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              Le propriétaire a configuré une date d'expiration pour ce fichier qui est désormais dépassée.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  // LIMIT REACHED
  if (file.isLimitReached) {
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
              Ce fichier a atteint son quota maximum de téléchargements autorisé ({file.maxDownloads}).
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  // PASSWORD PROMPT SCREEN
  if (file.hasPassword && !isUnlocked) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-6">
        {/* Brand Bar */}
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full pt-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
              <HardDrive className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-base text-[#F5F7FA]">
              Blipzy <span className="text-neon-lime">Files</span>
            </span>
          </Link>
        </div>

        {/* Password Form Box */}
        <div className="max-w-md w-full mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>

          <div className="text-center">
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Fichier protégé par mot de passe
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              Ce document partagé nécessite une clé d'accès pour être déverrouillé et téléchargé.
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
                  <span>Déverrouiller le fichier</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-[#64748B] py-4">
          Propulsé par <Link href="/" className="text-neon-lime hover:underline">Blipzy</Link> • Stockage Cloud Haute Performance
        </div>
      </div>
    );
  }

  // DOWNLOAD & PREVIEW READY SCREEN
  const downloadUrl = filesApi.getDownloadUrl(slug, password || undefined);
  const previewUrl = filesApi.getPreviewUrl(slug, password || undefined);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Navbar */}
      <header className="max-w-4xl mx-auto w-full flex items-center justify-between pb-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <span className="font-heading font-bold text-base text-[#F5F7FA] block leading-none">
              Blipzy <span className="text-neon-lime">Files</span>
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
        <p>
          Propulsé par <Link href="/" className="text-neon-lime font-semibold hover:underline">Blipzy</Link> • La plateforme tout-en-un de liens courts, QR codes et transfert de fichiers.
        </p>
      </footer>
    </div>
  );
}
