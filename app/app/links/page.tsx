"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Link2,
  Search,
  Plus,
  Copy,
  ExternalLink,
  Trash2,
  BarChart2,
  Lock,
  Globe,
  Filter,
  ArrowUpDown,
  CheckCircle2,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function LinksPage() {
  const { links, deleteLink, showToast } = useDashboard();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "paused">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredLinks = links.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.slug.toLowerCase().includes(search.toLowerCase()) ||
      l.destination.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast("Lien copié dans le presse-papiers !");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#18202E]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7F2]">
            Liens courts
          </h1>
          <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
            Générez, personnalisez et suivez les performances de vos URLs courtes.
          </p>
        </div>

        <Link
          href="/app/links/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Créer un lien court</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
          <input
            type="text"
            placeholder="Rechercher par titre, slug ou URL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1321] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime/40"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0D1321] border border-[#202938] text-xs">
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                statusFilter === "all"
                  ? "bg-[#111827] text-[#F5F7F2] font-semibold"
                  : "text-[#667085] hover:text-[#98A2B3]"
              }`}
            >
              Tous ({links.length})
            </button>
            <button
              onClick={() => setStatusFilter("active")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                statusFilter === "active"
                  ? "bg-[#111827] text-neon-lime font-semibold"
                  : "text-[#667085] hover:text-[#98A2B3]"
              }`}
            >
              Actifs
            </button>
            <button
              onClick={() => setStatusFilter("paused")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                statusFilter === "paused"
                  ? "bg-[#111827] text-amber-400 font-semibold"
                  : "text-[#667085] hover:text-[#98A2B3]"
              }`}
            >
              En pause
            </button>
          </div>
        </div>
      </div>

      {/* Links List / Table */}
      {filteredLinks.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-[#0D1321] border border-[#202938]">
          <div className="w-12 h-12 rounded-2xl bg-[#111827] border border-[#202938] flex items-center justify-center text-neon-lime mx-auto mb-3">
            <Link2 className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-base text-[#F5F7F2]">
            Aucun lien trouvé
          </h3>
          <p className="text-xs text-[#98A2B3] max-w-sm mx-auto mt-1 mb-5">
            Aucun lien ne correspond à vos critères de recherche.
          </p>
          <Link
            href="/app/links/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Créer mon premier lien
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#0D1321] border border-[#202938] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#18202E] text-[#667085] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                  <th className="py-3 px-4">Lien court &amp; Titre</th>
                  <th className="py-3 px-4">Destination</th>
                  <th className="py-3 px-4 text-center">Clics</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Statut</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18202E]">
                {filteredLinks.map((link) => {
                  const fullUrl = `https://${link.domain}/${link.slug}`;
                  const isCopied = copiedId === link.id;

                  return (
                    <tr
                      key={link.id}
                      className="hover:bg-[#111827]/60 transition-colors group"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#202938] flex items-center justify-center text-neon-lime shrink-0 mt-0.5">
                            <Link2 className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-heading font-semibold text-sm text-[#F5F7F2]">
                              {link.title}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-mono text-neon-lime font-medium">
                                {link.domain}/{link.slug}
                              </span>
                              {link.hasPassword && (
                                <span title="Protégé par mot de passe">
                                  <Lock className="w-3 h-3 text-[#F59E0B]" />
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-[#98A2B3] max-w-xs truncate">
                        <a
                          href={link.destination}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline flex items-center gap-1.5"
                        >
                          <span className="truncate">{link.destination}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-[#667085]" />
                        </a>
                      </td>

                      <td className="py-4 px-4 text-center font-heading font-bold text-sm text-[#F5F7F2]">
                        {link.clicks.toLocaleString()}
                      </td>

                      <td className="py-4 px-4 text-center text-[#667085] font-mono">
                        {link.createdAt}
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            link.status === "active"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              link.status === "active" ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                          />
                          {link.status === "active" ? "Actif" : "En pause"}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleCopy(link.id, fullUrl)}
                            className="p-1.5 rounded-lg text-[#98A2B3] hover:text-[#F5F7F2] hover:bg-[#151C2B] transition-colors"
                            title="Copier le lien court"
                          >
                            {isCopied ? (
                              <CheckCircle2 className="w-4 h-4 text-neon-lime" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() => deleteLink(link.id)}
                            className="p-1.5 rounded-lg text-[#667085] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                            title="Supprimer le lien"
                          >
                            <Trash2 className="w-4 h-4" />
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
    </div>
  );
}
