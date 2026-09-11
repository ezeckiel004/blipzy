"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Files,
  UploadCloud,
  Search,
  Download,
  Copy,
  Trash2,
  Lock,
  FileText,
  FileArchive,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function FilesPage() {
  const { files, deleteFile, showToast } = useDashboard();
  const [search, setSearch] = useState("");

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const copyShareLink = (url: string) => {
    navigator.clipboard.writeText(`https://${url}`);
    showToast(`Lien de partage copié : https://${url}`);
  };

  const getFileIcon = (type: string) => {
    if (type === "zip" || type === "tar") return <FileArchive className="w-4 h-4 text-amber-400" />;
    if (type === "pdf") return <FileText className="w-4 h-4 text-red-400" />;
    return <ImageIcon className="w-4 h-4 text-signal-cyan" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Partage de fichiers
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Partagez vos documents, archives et médias protégés par lien sécurisé avec expiration.
          </p>
        </div>

        <Link
          href="/app/files/upload"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <UploadCloud className="w-4 h-4 stroke-[2.5]" />
          <span>Transférer un fichier</span>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Rechercher un fichier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>
      </div>

      {/* Files Table */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                <th className="py-3 px-4">Nom du fichier</th>
                <th className="py-3 px-4">Taille</th>
                <th className="py-3 px-4 text-center">Téléchargements</th>
                <th className="py-3 px-4 text-center">Date</th>
                <th className="py-3 px-4 text-center">Statut</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2535]">
              {filteredFiles.map((file) => (
                <tr key={file.id} className="hover:bg-[#111827]/60 transition-colors group">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center shrink-0">
                        {getFileIcon(file.type)}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-[#F5F7FA]">
                          {file.name}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-[#64748B] font-mono mt-0.5">
                          <span>{file.shareUrl}</span>
                          {file.isPasswordProtected && (
                            <span title="Mot de passe requis">
                              <Lock className="w-3 h-3 text-amber-400" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 font-mono text-[#94A3B8]">
                    {file.size}
                  </td>

                  <td className="py-4 px-4 text-center font-heading font-bold text-sm text-[#F5F7FA]">
                    {file.downloads.toLocaleString()}
                  </td>

                  <td className="py-4 px-4 text-center text-[#64748B] font-mono">
                    {file.createdAt}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Disponible
                    </span>
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => copyShareLink(file.shareUrl)}
                        className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                        title="Copier le lien public"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteFile(file.id)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                        title="Supprimer le fichier"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
