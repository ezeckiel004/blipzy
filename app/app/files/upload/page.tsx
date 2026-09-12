"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UploadCloud,
  Lock,
  Calendar,
  Download,
  Copy,
  CheckCircle2,
  AlertCircle,
  FileText,
  FileArchive,
  Image as ImageIcon,
  Music,
  Video,
  File as FileGeneric,
  X,
  Eye,
  EyeOff,
  Sparkles,
  QrCode as QrIcon,
  ExternalLink,
} from "lucide-react";
import { filesApi, formatFileSize, getBaseUrl, UserFileQuotas } from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function UploadFilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // User limits
  const [quotas, setQuotas] = useState<UserFileQuotas | null>(null);

  // Form State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [title, setTitle] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [hasPassword, setHasPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [expiresInDays, setExpiresInDays] = useState<number>(7);
  const [maxDownloads, setMaxDownloads] = useState<string>("");

  // Upload state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Success state
  const [uploadSuccess, setUploadSuccess] = useState<{
    slug: string;
    title: string;
    originalName: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    filesApi
      .getQuotas()
      .then((q) => {
        setQuotas(q);
        if (q?.maxRetentionDays) {
          setExpiresInDays(Math.min(7, q.maxRetentionDays));
        }
      })
      .catch(() => {});
  }, []);

  const handleFileSelect = (file: File) => {
    setErrorMessage(null);

    // Validate size against quota
    if (quotas && file.size > quotas.maxFileSizeMb * 1024 * 1024) {
      setErrorMessage(
        `Ce fichier (${formatFileSize(file.size)}) dépasse la limite de ${quotas.maxFileSizeMb} Mo autorisée pour votre forfait ${quotas.plan}.`,
      );
      return;
    }

    setSelectedFile(file);
    if (!title) {
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMessage("Veuillez sélectionner un fichier à téléverser.");
      return;
    }

    if (hasPassword && (!password || password.trim().length === 0)) {
      setErrorMessage("Veuillez saisir un mot de passe pour protéger votre fichier.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const res = await filesApi.upload(
        selectedFile,
        {
          title: title.trim() || selectedFile.name,
          slug: customSlug.trim() || undefined,
          password: hasPassword ? password.trim() : undefined,
          expiresInDays: expiresInDays > 0 ? expiresInDays : undefined,
          maxDownloads: maxDownloads ? parseInt(maxDownloads, 10) : undefined,
        },
        (progress) => {
          setUploadProgress(progress);
        },
      );

      const finalSlug = res?.slug || res?.file?.slug || customSlug;
      const finalTitle = res?.file?.title || title || selectedFile.name;

      setUploadSuccess({
        slug: finalSlug,
        title: finalTitle,
        originalName: selectedFile.name,
      });
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors du téléversement du fichier.");
      setIsSubmitting(false);
    }
  };

  const copyShareLink = () => {
    if (!uploadSuccess) return;
    const fullUrl = `${getBaseUrl()}/f/${uploadSuccess.slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleDownloadQr = async () => {
    if (!uploadSuccess) return;
    const fullUrl = `${getBaseUrl()}/f/${uploadSuccess.slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-${uploadSuccess.slug}`,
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

  // SUCCESS SCREEN
  if (uploadSuccess) {
    const fullShareUrl = `${getBaseUrl()}/f/${uploadSuccess.slug}`;

    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
        <div className="p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              Fichier prêt et partagé !
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-md mx-auto">
              Votre fichier <strong className="text-[#F5F7FA]">« {uploadSuccess.title} »</strong> est maintenant hébergé en toute sécurité sur Blipzy Cloud et accessible via votre lien unique.
            </p>
          </div>

          {/* Share Link Box */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between gap-3">
            <div className="min-w-0 text-left">
              <span className="text-[10px] uppercase font-semibold text-[#64748B] block tracking-wider">
                Lien de téléchargement
              </span>
              <span className="font-mono text-xs sm:text-sm text-neon-lime truncate block mt-0.5">
                {fullShareUrl}
              </span>
            </div>

            <button
              onClick={copyShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all shrink-0"
            >
              {copiedLink ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Copié !</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copier</span>
                </>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleDownloadQr}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <QrIcon className="w-4 h-4 text-neon-lime" />
              <span>Télécharger le QR Code</span>
            </button>

            <Link
              href={`/f/${uploadSuccess.slug}`}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-signal-cyan" />
              <span>Tester la page de téléchargement</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[#1B2535] flex items-center justify-center gap-4">
            <button
              onClick={() => {
                setUploadSuccess(null);
                setSelectedFile(null);
                setTitle("");
                setCustomSlug("");
                setPassword("");
                setHasPassword(false);
              }}
              className="text-xs text-[#94A3B8] hover:text-neon-lime transition-colors"
            >
              Transférer un autre fichier
            </button>
            <span className="text-[#64748B]">•</span>
            <Link
              href="/app/files"
              className="text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
            >
              Voir tous mes fichiers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/app/files"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour aux fichiers
      </Link>

      <div>
        <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
          Transférer un nouveau fichier
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Hébergez vos fichiers volumineux à haute vitesse, sécurisez l'accès par mot de passe et limitez les téléchargements.
        </p>
      </div>

      {/* Quota limit warnings */}
      {quotas && quotas.usedFiles >= quotas.maxFiles && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-rose-200">
              Limite de fichiers atteinte ({quotas.usedFiles} / {quotas.maxFiles})
            </p>
            <p className="text-rose-300/90">
              Vous avez atteint la limite de fichiers partagés pour votre forfait {quotas.plan}. Supprimez d'anciens fichiers ou passez à un forfait supérieur pour continuer.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 font-semibold text-neon-lime hover:underline pt-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Découvrir les forfaits Blipzy</span>
            </Link>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <p>{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-5">
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6">
          {/* File input (Hidden) */}
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleFileSelect(e.target.files[0]);
              }
            }}
          />

          {/* Drag & Drop Dropzone */}
          {!selectedFile ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-neon-lime bg-neon-lime/10 scale-[1.01]"
                  : "border-[#263247] hover:border-neon-lime/40 bg-[#111827]/40 hover:bg-[#111827]/70"
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center mx-auto mb-3 text-neon-lime">
                <UploadCloud className="w-7 h-7 stroke-[1.8]" />
              </div>
              <p className="font-heading font-semibold text-sm sm:text-base text-[#F5F7FA]">
                Glissez-déposez votre fichier ici, ou{" "}
                <span className="text-neon-lime underline">parcourez vos documents</span>
              </p>
              <p className="text-xs text-[#64748B] mt-1.5">
                PDF, ZIP, DOCX, XLSX, MP4, MP3, images... (Jusqu'à{" "}
                <strong className="text-[#94A3B8]">
                  {quotas ? `${quotas.maxFileSizeMb} Mo` : "25 Mo"}
                </strong>{" "}
                avec votre forfait {quotas?.plan || "Free"})
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center shrink-0 text-neon-lime">
                  <FileGeneric className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-semibold text-sm text-[#F5F7FA] truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-[#64748B] font-mono mt-0.5">
                    {formatFileSize(selectedFile.size)} • {selectedFile.type || "Fichier binaire"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="p-2 rounded-xl text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                title="Retirer ce fichier"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Title & Custom Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Titre d'affichage
              </label>
              <input
                type="text"
                placeholder="ex: Rapport Trimestriel 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Lien court personnalisé (Optionnel)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#64748B] font-mono">
                  /f/
                </span>
                <input
                  type="text"
                  placeholder="rapport-q3"
                  value={customSlug}
                  onChange={(e) =>
                    setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))
                  }
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] font-mono focus:outline-none focus:border-neon-lime/50"
                />
              </div>
            </div>
          </div>

          {/* Expiration & Download Limit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#1B2535]">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Durée de rétention / Expiration
              </label>
              <select
                value={expiresInDays}
                onChange={(e) => setExpiresInDays(parseInt(e.target.value, 10))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/50"
              >
                <option value={1}>1 jour</option>
                <option value={3}>3 jours</option>
                <option value={7}>7 jours (Défaut Gratuit)</option>
                {(quotas?.maxRetentionDays || 7) >= 30 && <option value={30}>30 jours (Starter)</option>}
                {(quotas?.maxRetentionDays || 7) >= 90 && <option value={90}>90 jours (Pro)</option>}
                {(quotas?.maxRetentionDays || 7) >= 365 && <option value={365}>1 an (Illimité)</option>}
              </select>
              <p className="text-[11px] text-[#64748B] mt-1">
                Le fichier sera automatiquement rendu inaccessible après cette période.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Limite de téléchargements (Optionnel)
              </label>
              <input
                type="number"
                min="1"
                placeholder="Illimité"
                value={maxDownloads}
                onChange={(e) => setMaxDownloads(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/50"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Ex: 10 pour bloquer le lien après 10 téléchargements.
              </p>
            </div>
          </div>

          {/* Password Protection */}
          <div className="pt-2 border-t border-[#1B2535] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400" />
                <label
                  htmlFor="passwordToggle"
                  className="text-xs font-semibold text-[#F5F7FA] cursor-pointer"
                >
                  Protéger par mot de passe
                </label>
              </div>

              <input
                id="passwordToggle"
                type="checkbox"
                checked={hasPassword}
                onChange={(e) => setHasPassword(e.target.checked)}
                className="w-4 h-4 rounded border-[#263247] bg-[#111827] text-neon-lime focus:ring-0 cursor-pointer"
              />
            </div>

            {hasPassword && (
              <div className="relative animate-in fade-in duration-200">
                <input
                  type={showPassword ? "text" : "password"}
                  required={hasPassword}
                  placeholder="Définir un mot de passe secret..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-amber-400/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F5F7FA] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>

          {/* Real Upload Progress Bar */}
          {isSubmitting && (
            <div className="space-y-2 pt-2 border-t border-[#1B2535] animate-in fade-in duration-200">
              <div className="flex justify-between text-xs text-[#94A3B8]">
                <span className="flex items-center gap-2">
                  <UploadCloud className="w-3.5 h-3.5 text-neon-lime animate-pulse" />
                  Téléversement sécurisé en cours...
                </span>
                <span className="font-mono text-neon-lime font-bold">{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                <div
                  className="h-full bg-neon-lime transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3">
          <Link
            href="/app/files"
            className="px-4 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || !selectedFile || (quotas ? quotas.usedFiles >= quotas.maxFiles : false)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            <span>{isSubmitting ? `Téléversement (${uploadProgress}%)...` : "Téléverser et Partager"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
