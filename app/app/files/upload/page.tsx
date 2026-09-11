"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UploadCloud, Lock, FileArchive, Check } from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function UploadFilePage() {
  const router = useRouter();
  const { addFile } = useDashboard();

  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("12.4 Mo");
  const [isPasswordProtected, setIsPasswordProtected] = useState(false);
  const [downloadLimit, setDownloadLimit] = useState<string>("100");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName) return;

    setIsSubmitting(true);
    // Simulate real upload progression
    let current = 0;
    const interval = setInterval(() => {
      current += 20;
      setUploadProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        const slug = fileName.toLowerCase().replace(/[^a-z0-9]/g, "-");
        addFile({
          name: fileName,
          size: fileSize,
          type: fileName.split(".").pop() || "doc",
          status: "active",
          isPasswordProtected,
          downloadLimit: parseInt(downloadLimit) || 100,
          shareUrl: `blipzy.co/f/${slug}`,
        });
        setTimeout(() => {
          router.push("/app/files");
        }, 300);
      }
    }, 150);
  };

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
          Partager un nouveau fichier
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Hébergez et diffusez vos documents avec contrôle d'accès et limitation de téléchargements.
        </p>
      </div>

      <form onSubmit={handleUpload} className="space-y-5">
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          {/* Drag & Drop Simulation Dropzone */}
          <div className="border-2 border-dashed border-[#263247] hover:border-neon-lime/50 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-[#111827]/50">
            <UploadCloud className="w-10 h-10 text-neon-lime mx-auto mb-3 stroke-[1.5]" />
            <p className="font-heading font-semibold text-sm text-[#F5F7FA]">
              Glissez-déposez votre fichier ici
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              Tous formats acceptés jusqu'à 500 Mo (PDF, ZIP, MP4, FIG)
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Nom public du fichier <span className="text-neon-lime">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="ex: Presentation_Client_Final.pdf"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Limite de téléchargements
              </label>
              <input
                type="number"
                placeholder="100"
                value={downloadLimit}
                onChange={(e) => setDownloadLimit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Protection par mot de passe
              </label>
              <div className="flex items-center h-10">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPasswordProtected}
                    onChange={(e) => setIsPasswordProtected(e.target.checked)}
                    className="rounded border-[#263247] bg-[#111827] text-neon-lime focus:ring-0"
                  />
                  <span className="text-xs text-[#94A3B8]">
                    Exiger un code secret
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Upload Progress Bar if active */}
          {isSubmitting && (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-[#94A3B8]">
                <span>Téléversement en cours...</span>
                <span className="font-mono text-neon-lime">{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#111827] overflow-hidden">
                <div
                  className="h-full bg-neon-lime transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link
            href="/app/files"
            className="px-4 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || !fileName}
            className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            {isSubmitting ? "Téléversement..." : "Créer le lien de partage"}
          </button>
        </div>
      </form>
    </div>
  );
}
