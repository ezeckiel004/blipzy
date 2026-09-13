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
  Layers,
  Plus,
  Info,
} from "lucide-react";
import { filesApi, formatFileSize, getBaseUrl, UserFileQuotas } from "@/lib/filesApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function UploadFilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // User limits
  const [quotas, setQuotas] = useState<UserFileQuotas | null>(null);

  // Mode: 'single' or 'album'
  const [mode, setMode] = useState<"single" | "album">("single");

  // Selected files
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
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
    isAlbum: boolean;
    filesCount: number;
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

  // Previews for images
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({});

  useEffect(() => {
    const urls: Record<string, string> = {};
    selectedFiles.forEach((file) => {
      if (file.type.startsWith("image/")) {
        urls[file.name] = URL.createObjectURL(file);
      }
    });
    setThumbnails(urls);

    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  const handleFilesAdded = (newFiles: FileList | File[]) => {
    setErrorMessage(null);
    const incoming = Array.from(newFiles);
    if (incoming.length === 0) return;

    // Check if adding multiple files or already in album mode
    const combined = [...selectedFiles, ...incoming];

    if (combined.length > 1) {
      setMode("album");
    }

    // Validate against quotas if in album mode
    if (combined.length > 1) {
      const maxAllowedFiles = quotas?.maxAlbumFiles || 15;
      if (combined.length > maxAllowedFiles) {
        setErrorMessage(
          `Vous ne pouvez pas dépasser ${maxAllowedFiles} fichiers par album avec votre forfait ${quotas?.plan || "FREE"}.`
        );
        return;
      }

      const totalSizeBytes = combined.reduce((acc, f) => acc + f.size, 0);
      const maxAllowedSize = (quotas?.maxAlbumTotalSizeMb || 50) * 1024 * 1024;
      if (totalSizeBytes > maxAllowedSize) {
        setErrorMessage(
          `Le volume total sélectionné (${formatFileSize(totalSizeBytes)}) dépasse la limite de ${quotas?.maxAlbumTotalSizeMb || 50} Mo pour votre forfait ${quotas?.plan || "FREE"}.`
        );
        return;
      }
    } else if (combined.length === 1) {
      // Validate single file size
      const maxAllowedSize = (quotas?.maxFileSizeMb || 25) * 1024 * 1024;
      if (combined[0].size > maxAllowedSize) {
        setErrorMessage(
          `Ce fichier (${formatFileSize(combined[0].size)}) dépasse la limite de ${quotas?.maxFileSizeMb || 25} Mo pour votre forfait ${quotas?.plan || "FREE"}.`
        );
        return;
      }
    }

    setSelectedFiles(combined);

    // Auto-set title if empty
    if (!title) {
      if (combined.length === 1) {
        setTitle(combined[0].name.replace(/\.[^/.]+$/, ""));
      } else {
        setTitle(`Album Photos (${combined.length} éléments)`);
      }
    }
  };

  const removeFileAt = (index: number) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
    if (updated.length <= 1) {
      setMode("single");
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
      handleFilesAdded(e.dataTransfer.files);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setErrorMessage("Veuillez sélectionner au moins un fichier à téléverser.");
      return;
    }

    if (hasPassword && (!password || password.trim().length === 0)) {
      setErrorMessage("Veuillez saisir un mot de passe pour protéger votre partage.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      if (mode === "album" || selectedFiles.length > 1) {
        // Upload Album
        const res = await filesApi.uploadAlbum(
          selectedFiles,
          {
            title: title.trim() || `Album Événement (${selectedFiles.length} fichiers)`,
            description: description.trim() || undefined,
            slug: customSlug.trim() || undefined,
            password: hasPassword ? password.trim() : undefined,
            expiresInDays: expiresInDays > 0 ? expiresInDays : undefined,
            maxDownloads: maxDownloads ? parseInt(maxDownloads, 10) : undefined,
          },
          (progress) => {
            setUploadProgress(progress);
          }
        );

        const finalSlug = res?.slug || res?.album?.slug || customSlug;
        const finalTitle = res?.album?.title || title;

        setUploadSuccess({
          slug: finalSlug,
          title: finalTitle,
          isAlbum: true,
          filesCount: selectedFiles.length,
        });
      } else {
        // Single File Upload
        const singleFile = selectedFiles[0];
        const res = await filesApi.upload(
          singleFile,
          {
            title: title.trim() || singleFile.name,
            slug: customSlug.trim() || undefined,
            password: hasPassword ? password.trim() : undefined,
            expiresInDays: expiresInDays > 0 ? expiresInDays : undefined,
            maxDownloads: maxDownloads ? parseInt(maxDownloads, 10) : undefined,
          },
          (progress) => {
            setUploadProgress(progress);
          }
        );

        const finalSlug = res?.slug || res?.file?.slug || customSlug;
        const finalTitle = res?.file?.title || title || singleFile.name;

        setUploadSuccess({
          slug: finalSlug,
          title: finalTitle,
          isAlbum: false,
          filesCount: 1,
        });
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors du téléversement.");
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

  const totalBytesSelected = selectedFiles.reduce((acc, f) => acc + f.size, 0);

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
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon-lime/10 border border-neon-lime/20 text-neon-lime text-xs font-semibold mb-2">
              {uploadSuccess.isAlbum ? (
                <>
                  <Layers className="w-3.5 h-3.5" />
                  <span>Album Multi-Fichiers ({uploadSuccess.filesCount} éléments)</span>
                </>
              ) : (
                <>
                  <FileGeneric className="w-3.5 h-3.5" />
                  <span>Fichier Individuel</span>
                </>
              )}
            </div>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              {uploadSuccess.isAlbum ? "Album prêt et partagé !" : "Fichier prêt et partagé !"}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-md mx-auto">
              <strong className="text-[#F5F7FA]">« {uploadSuccess.title} »</strong> est maintenant hébergé en ligne. Vos invités peuvent explorer la galerie, choisir leurs fichiers ou tout télécharger en ZIP !
            </p>
          </div>

          {/* Share Link Box */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between gap-3">
            <div className="min-w-0 text-left">
              <span className="text-[10px] uppercase font-semibold text-[#64748B] block tracking-wider">
                Lien unique de partage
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
              <span>Télécharger le QR Code de l'événement</span>
            </button>

            <Link
              href={`/f/${uploadSuccess.slug}`}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-signal-cyan" />
              <span>Tester la galerie de téléchargement</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[#1B2535] flex items-center justify-center gap-4">
            <button
              onClick={() => {
                setUploadSuccess(null);
                setSelectedFiles([]);
                setTitle("");
                setDescription("");
                setCustomSlug("");
                setPassword("");
                setHasPassword(false);
                setMode("single");
              }}
              className="text-xs text-[#94A3B8] hover:text-neon-lime transition-colors"
            >
              Créer un autre partage
            </button>
            <span className="text-[#64748B]">•</span>
            <Link
              href="/app/files"
              className="text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
            >
              Voir tous mes fichiers & albums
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
          Partager des fichiers & albums d'événements
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Partagez un document individuel ou un album photo complet avec galerie interactive, sélection à la carte et téléchargement ZIP.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0D1320] border border-[#263247] w-fit">
        <button
          type="button"
          onClick={() => {
            setMode("single");
            if (selectedFiles.length > 1) {
              setSelectedFiles(selectedFiles.slice(0, 1));
            }
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold transition-all ${
            mode === "single"
              ? "bg-neon-lime text-obsidian shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <FileGeneric className="w-3.5 h-3.5" />
          <span>Fichier unique</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("album")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold transition-all ${
            mode === "album"
              ? "bg-neon-lime text-obsidian shadow-sm"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Album Événementiel (Multi-fichiers)</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <p>{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-5">
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6">
          {/* File input (Hidden, supports multiple) */}
          <input
            ref={fileInputRef}
            type="file"
            multiple={mode === "album"}
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleFilesAdded(e.target.files);
              }
            }}
          />

          {/* Drag & Drop Dropzone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-7 sm:p-9 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-neon-lime bg-neon-lime/10 scale-[1.01]"
                : "border-[#263247] hover:border-neon-lime/40 bg-[#111827]/40 hover:bg-[#111827]/70"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center mx-auto mb-3 text-neon-lime">
              {mode === "album" ? (
                <Layers className="w-7 h-7 stroke-[1.8]" />
              ) : (
                <UploadCloud className="w-7 h-7 stroke-[1.8]" />
              )}
            </div>
            <p className="font-heading font-semibold text-sm sm:text-base text-[#F5F7FA]">
              {mode === "album"
                ? "Glissez-déposez plusieurs photos ou fichiers ici"
                : "Glissez-déposez votre fichier ici, ou "}
              <span className="text-neon-lime underline">parcourez vos dossiers</span>
            </p>
            <p className="text-xs text-[#64748B] mt-1.5">
              {mode === "album" ? (
                <>
                  Sélectionnez jusqu'à{" "}
                  <strong className="text-[#94A3B8]">
                    {quotas?.maxAlbumFiles || 15} fichiers
                  </strong>{" "}
                  ({quotas?.maxAlbumTotalSizeMb || 50} Mo au total avec votre plan {quotas?.plan || "Free"})
                </>
              ) : (
                <>
                  PDF, DOCX, ZIP, MP4, MP3, images... (Jusqu'à{" "}
                  <strong className="text-[#94A3B8]">
                    {quotas ? `${quotas.maxFileSizeMb} Mo` : "25 Mo"}
                  </strong>{" "}
                  avec votre plan {quotas?.plan || "Free"})
                </>
              )}
            </p>
          </div>

          {/* Selected Files List / Gallery */}
          {selectedFiles.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span className="font-semibold text-[#F5F7FA]">
                  {selectedFiles.length}{" "}
                  {selectedFiles.length > 1 ? "fichiers sélectionnés" : "fichier sélectionné"}{" "}
                  ({formatFileSize(totalBytesSelected)})
                </span>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 text-neon-lime hover:underline text-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Ajouter d'autres fichiers</span>
                </button>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {selectedFiles.map((file, idx) => {
                  const isImg = file.type.startsWith("image/");
                  const thumb = thumbnails[file.name];

                  return (
                    <div
                      key={`${file.name}-${idx}`}
                      className="p-2.5 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isImg && thumb ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={thumb}
                            alt={file.name}
                            className="w-10 h-10 rounded-lg object-cover bg-[#080B12] border border-[#263247] shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-[#151C2B] border border-[#263247] flex items-center justify-center shrink-0 text-neon-lime">
                            <FileGeneric className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-xs text-[#F5F7FA] truncate">
                            {file.name}
                          </p>
                          <p className="text-[10px] text-[#64748B] font-mono">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFileAt(idx)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                        title="Retirer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Title & Custom Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {mode === "album" ? "Titre de l'album / événement" : "Titre d'affichage"}
              </label>
              <input
                type="text"
                required
                placeholder={
                  mode === "album"
                    ? "ex: Mariage Marc & Sophie"
                    : "ex: Rapport Trimestriel 2026"
                }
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
                  placeholder={mode === "album" ? "mariage-marc-sophie" : "rapport-q3"}
                  value={customSlug}
                  onChange={(e) =>
                    setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))
                  }
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] font-mono focus:outline-none focus:border-neon-lime/50"
                />
              </div>
            </div>
          </div>

          {/* Description for Album */}
          {mode === "album" && (
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Description ou message aux invités (Optionnel)
              </label>
              <textarea
                rows={2}
                placeholder="ex: Retrouvez toutes les photos officielles de notre soirée ! Téléchargez vos clichés préférés ou tout l'album en ZIP."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/50 resize-none"
              />
            </div>
          )}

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
                Le partage sera automatiquement désactivé après cette date.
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
                Ex: 100 pour restreindre l'accès après 100 téléchargements.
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
                  Protéger par mot de passe / code PIN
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
                  placeholder="Définir un code secret pour les invités..."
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
                  {mode === "album"
                    ? `Téléversement de l'album (${selectedFiles.length} fichiers)...`
                    : "Téléversement sécurisé en cours..."}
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
            disabled={isSubmitting || selectedFiles.length === 0}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            {mode === "album" ? (
              <Layers className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            )}
            <span>
              {isSubmitting
                ? `Téléversement (${uploadProgress}%)...`
                : mode === "album"
                ? `Publier l'Album (${selectedFiles.length} fichiers)`
                : "Téléverser et Partager"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
