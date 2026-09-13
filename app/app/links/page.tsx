"use client";

import React, { useState, useEffect } from "react";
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
  CheckCircle2,
  Loader2,
  Calendar,
  AlertCircle,
  Eye,
  EyeOff,
  Edit3,
  X,
} from "lucide-react";
import { linksApi, LinkItem } from "@/lib/linksApi";
import { useDashboard } from "@/lib/DashboardContext";

export default function LinksPage() {
  const { showToast } = useDashboard();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "paused">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Edit Modal State
  const [editingLink, setEditingLink] = useState<{
    id: string;
    title: string;
    originalUrl: string;
    slug: string;
    isActive: boolean;
    hasPassword: boolean;
    expiresAt?: string;
    maxClicks?: string;
  } | null>(null);
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleOpenEdit = (link: LinkItem) => {
    setEditingLink({
      id: link.id,
      title: link.title || "",
      originalUrl: link.originalUrl,
      slug: link.slug,
      isActive: link.isActive,
      hasPassword: Boolean(link.hasPassword),
      expiresAt: link.expiresAt ? new Date(link.expiresAt).toISOString().split("T")[0] : "",
      maxClicks: link.maxClicks ? String(link.maxClicks) : "",
    });
    setEnablePasswordProtection(Boolean(link.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLink) return;

    let passwordPayload: string | undefined = undefined;
    if (!enablePasswordProtection && editingLink.hasPassword) {
      passwordPayload = "";
    } else if (enablePasswordProtection && newPassword.trim()) {
      passwordPayload = newPassword.trim();
    }

    setIsSavingEdit(true);
    try {
      const updated = await linksApi.update(editingLink.id, {
        title: editingLink.title.trim(),
        originalUrl: editingLink.originalUrl.trim(),
        slug: editingLink.slug.trim(),
        isActive: editingLink.isActive,
        expiresAt: editingLink.expiresAt ? new Date(editingLink.expiresAt).toISOString() : null,
        maxClicks: editingLink.maxClicks ? parseInt(editingLink.maxClicks, 10) : null,
        password: passwordPayload,
      });

      const updatedHasPassword = enablePasswordProtection
        ? (newPassword.trim() ? true : editingLink.hasPassword)
        : false;

      setLinks((prev) =>
        prev.map((l) =>
          l.id === editingLink.id
            ? {
                ...l,
                ...updated,
                title: editingLink.title.trim(),
                originalUrl: editingLink.originalUrl.trim(),
                slug: editingLink.slug.trim(),
                isActive: editingLink.isActive,
                hasPassword: updatedHasPassword,
              }
            : l
        )
      );
      showToast("Lien mis à jour avec succès !", "success");
      setEditingLink(null);
    } catch (err: any) {
      showToast(err.message || "Erreur lors de la mise à jour du lien.", "error");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const fetchLinks = async () => {
    try {
      setLoading(true);
      const data = await linksApi.getAll();
      setLinks(data);
    } catch {
      // Si hors-ligne ou backend non démarré, ne bloque pas la page
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce lien court ?")) return;
    try {
      await linksApi.delete(id);
      setLinks((prev) => prev.filter((l) => l.id !== id));
      showToast("Lien supprimé avec succès.", "success");
    } catch {
      showToast("Erreur lors de la suppression.", "error");
    }
  };

  const handleCopy = (id: string, shortUrl: string) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);
    showToast("Lien copié dans le presse-papiers !", "success");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredLinks = links.filter((l) => {
    const matchesSearch =
      (l.title || "").toLowerCase().includes(search.toLowerCase()) ||
      l.slug.toLowerCase().includes(search.toLowerCase()) ||
      l.originalUrl.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && l.isActive) ||
      (statusFilter === "paused" && !l.isActive);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Liens courts
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Générez, personnalisez et analysez les statistiques de chaque lien court en temps réel.
          </p>
        </div>

        <Link
          href="/app/links/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Créer un lien court</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Rechercher par titre, slug ou URL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0D1320] border border-[#263247] text-xs">
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                statusFilter === "all"
                  ? "bg-[#111827] text-[#F5F7FA] font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setStatusFilter("active")}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                statusFilter === "active"
                  ? "bg-[#111827] text-emerald-400 font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              Actifs
            </button>
            <button
              onClick={() => setStatusFilter("paused")}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                statusFilter === "paused"
                  ? "bg-[#111827] text-amber-400 font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              En pause
            </button>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime mb-3" />
          <p className="text-xs text-[#94A3B8]">Chargement de vos liens courts...</p>
        </div>
      ) : filteredLinks.length === 0 ? (
        /* Empty State */
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <div className="w-12 h-12 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#94A3B8] mx-auto mb-4">
            <Link2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-heading font-semibold text-[#F5F7FA]">
            Aucun lien court trouvé
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-sm mx-auto">
            {search
              ? "Aucun résultat ne correspond à votre recherche."
              : "Créez votre premier lien court ultra-rapide pour commencer à tracer vos clics."}
          </p>
          {!search && (
            <Link
              href="/app/links/new"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              Créer un lien
            </Link>
          )}
        </div>
      ) : (
        /* Links Table */
        <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] bg-[#111827]/40 text-[#64748B] font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">Titre &amp; Lien court</th>
                  <th className="py-3.5 px-4 font-semibold">URL de destination</th>
                  <th className="py-3.5 px-4 font-semibold text-center">Clics</th>
                  <th className="py-3.5 px-4 font-semibold text-center">Créé le</th>
                  <th className="py-3.5 px-4 font-semibold text-center">Statut</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {filteredLinks.map((link) => {
                  const shortUrl = link.shortUrl;
                  const isCopied = copiedId === link.id;

                  return (
                    <tr
                      key={link.id}
                      className="hover:bg-[#111827]/60 transition-colors group"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime shrink-0 mt-0.5">
                            <Link2 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/app/links/${link.id}`}
                              className="font-heading font-semibold text-sm text-[#F5F7FA] hover:text-neon-lime transition-colors block truncate"
                            >
                              {link.title || "Lien sans titre"}
                            </Link>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-mono text-neon-lime font-medium">
                                {link.shortUrl}
                              </span>
                              {link.hasPassword && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-400 font-medium">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>Protégé</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-[#94A3B8] max-w-xs truncate">
                        <a
                          href={link.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline flex items-center gap-1.5"
                        >
                          <span className="truncate">{link.originalUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-[#64748B]" />
                        </a>
                      </td>

                      <td className="py-4 px-4 text-center font-heading font-bold text-sm text-[#F5F7FA]">
                        {link.clicks.toLocaleString()}
                      </td>

                      <td className="py-4 px-4 text-center text-[#64748B] font-mono">
                        {new Date(link.createdAt).toLocaleDateString("fr-FR")}
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            link.isActive
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              link.isActive ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                          />
                          {link.isActive ? "Actif" : "En pause"}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Voir détails & statistiques */}
                          <Link
                            href={`/app/links/${link.id}`}
                            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                            title="Voir les statistiques"
                          >
                            <BarChart2 className="w-4 h-4 text-neon-lime" />
                          </Link>

                          {/* Copier */}
                          <button
                            onClick={() => handleCopy(link.id, shortUrl)}
                            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors cursor-pointer"
                            title="Copier le lien court"
                          >
                            {isCopied ? (
                              <CheckCircle2 className="w-4 h-4 text-neon-lime" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          {/* Modifier */}
                          <button
                            onClick={() => handleOpenEdit(link)}
                            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors cursor-pointer"
                            title="Modifier le lien court"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {/* Supprimer */}
                          <button
                            onClick={() => handleDelete(link.id)}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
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

      {/* Edit Link Modal */}
      {editingLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-[#1B2535] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                    Modifier le lien court
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    Mise à jour de la destination et options du lien
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingLink(null)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  Titre du lien
                </label>
                <input
                  type="text"
                  value={editingLink.title}
                  onChange={(e) => setEditingLink({ ...editingLink, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  placeholder="Ex: Mon portfolio, Promo été..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  URL de destination <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={editingLink.originalUrl}
                  onChange={(e) => setEditingLink({ ...editingLink, originalUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  placeholder="https://monsite.com/page"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  Slug personnalisé <span className="text-neon-lime">*</span>
                </label>
                <div className="flex items-center rounded-xl bg-[#111827] border border-[#263247] px-3 focus-within:border-neon-lime/40">
                  <span className="text-[11px] text-[#64748B] font-mono shrink-0">/r/</span>
                  <input
                    type="text"
                    required
                    value={editingLink.slug}
                    onChange={(e) => setEditingLink({ ...editingLink, slug: e.target.value })}
                    className="w-full py-2.5 pl-1 rounded-r-xl bg-transparent text-xs text-[#F5F7FA] font-mono focus:outline-none"
                    placeholder="mon-lien"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    Date d'expiration
                  </label>
                  <input
                    type="date"
                    value={editingLink.expiresAt || ""}
                    onChange={(e) => setEditingLink({ ...editingLink, expiresAt: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    Clics maximum
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editingLink.maxClicks || ""}
                    onChange={(e) => setEditingLink({ ...editingLink, maxClicks: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                    placeholder="Illimité"
                  />
                </div>
              </div>

              {/* Protection par mot de passe */}
              <div className="p-3.5 rounded-2xl bg-[#0B101B] border border-[#1E293B] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-neon-lime shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F5F7FA] flex items-center gap-2">
                        <span>Protection par mot de passe</span>
                        {editingLink.hasPassword && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                            Actif
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#64748B]">
                        Exiger un mot de passe pour accéder à la destination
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
                      {editingLink.hasPassword
                        ? "Nouveau mot de passe (laisser vide pour conserver l'actuel)"
                        : "Définir le mot de passe secret *"}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          editingLink.hasPassword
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
                    {editingLink.hasPassword && (
                      <p className="text-[10px] text-[#64748B]">
                        Le lien est actuellement protégé. Pour supprimer la protection, désactivez l&apos;interrupteur ci-dessus.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2.5 text-xs text-[#94A3B8] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={editingLink.isActive}
                    onChange={(e) => setEditingLink({ ...editingLink, isActive: e.target.checked })}
                    className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
                  />
                  <span>Lien actif (décocher pour mettre en pause la redirection)</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#1B2535]">
                <button
                  type="button"
                  onClick={() => setEditingLink(null)}
                  disabled={isSavingEdit}
                  className="px-4 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50"
                >
                  {isSavingEdit ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : null}
                  <span>Enregistrer</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
