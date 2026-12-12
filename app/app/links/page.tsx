"use client";

import { asCaughtError } from "@/lib/errors";
import { afterEffect } from "@/lib/deferred";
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
import { useLanguage } from "@/lib/LanguageContext";

export default function LinksPage() {
  const { showToast } = useDashboard();
  const { dt, language } = useLanguage();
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
      showToast(dt.links.saveSuccess, "success");
      setEditingLink(null);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(err.message || dt.common.error, "error");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const fetchLinks = async () => {
    try {
      const data = await linksApi.getAll();
      setLinks(data);
    } catch {
      // Si hors-ligne ou backend non démarré, ne bloque pas la page
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => afterEffect(fetchLinks), []);

  const handleDelete = async (id: string) => {
    if (!confirm(dt.common.deleteConfirm)) return;
    try {
      await linksApi.delete(id);
      setLinks((prev) => prev.filter((l) => l.id !== id));
      showToast(dt.links.deleteSuccess, "success");
    } catch {
      showToast(dt.common.error, "error");
    }
  };

  const handleCopy = (id: string, shortUrl: string) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);
    showToast(dt.common.copied, "success");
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
            {dt.links.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {dt.links.subtitle}
          </p>
        </div>

        <Link
          href="/app/links/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{dt.links.newLinkBtn}</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder={dt.links.searchPlaceholder}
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
              {dt.common.filterAll}
            </button>
            <button
              onClick={() => setStatusFilter("active")}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                statusFilter === "active"
                  ? "bg-[#111827] text-emerald-400 font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              {dt.common.filterActive}
            </button>
            <button
              onClick={() => setStatusFilter("paused")}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                statusFilter === "paused"
                  ? "bg-[#111827] text-amber-400 font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA]"
              }`}
            >
              {dt.common.filterPaused}
            </button>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime mb-3" />
          <p className="text-xs text-[#94A3B8]">{dt.common.loading}</p>
        </div>
      ) : filteredLinks.length === 0 ? (
        /* Empty State */
        <div className="p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247]">
          <div className="w-12 h-12 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#94A3B8] mx-auto mb-4">
            <Link2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-heading font-semibold text-[#F5F7FA]">
            {dt.links.emptyTitle}
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-sm mx-auto">
            {search
              ? (language === "fr" ? "Aucun résultat ne correspond à votre recherche." : "No results match your search.")
              : dt.links.emptyDesc}
          </p>
          {!search && (
            <Link
              href="/app/links/new"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              {dt.links.createFirst}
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
                  <th className="py-3.5 px-4 font-semibold">{dt.links.titleLabel} &amp; URL</th>
                  <th className="py-3.5 px-4 font-semibold">{dt.links.destinationLabel}</th>
                  <th className="py-3.5 px-4 font-semibold text-center">{dt.links.clicks}</th>
                  <th className="py-3.5 px-4 font-semibold text-center">{dt.common.created}</th>
                  <th className="py-3.5 px-4 font-semibold text-center">{dt.common.status}</th>
                  <th className="py-3.5 px-4 font-semibold text-right">{dt.common.actions}</th>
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
                              {link.title || (language === "fr" ? "Lien sans titre" : "Untitled link")}
                            </Link>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-mono text-neon-lime font-medium">
                                {link.shortUrl}
                              </span>
                              {link.hasPassword && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-400 font-medium">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>{dt.links.hasPasswordBadge}</span>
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
                        {new Date(link.createdAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}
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
                          {link.isActive ? dt.common.active : dt.common.paused}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Voir détails & statistiques */}
                          <Link
                            href={`/app/links/${link.id}`}
                            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                            title={dt.common.details}
                          >
                            <BarChart2 className="w-4 h-4 text-neon-lime" />
                          </Link>

                          {/* Copier */}
                          <button
                            onClick={() => handleCopy(link.id, shortUrl)}
                            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors cursor-pointer"
                            title={dt.common.copy}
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
                            title={dt.common.edit}
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {/* Supprimer */}
                          <button
                            onClick={() => handleDelete(link.id)}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
                            title={dt.common.delete}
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
                    {dt.links.editModalTitle}
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    {language === "fr" ? "Mise à jour de la destination et options du lien" : "Update destination and link options"}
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
                  {dt.links.titleLabel}
                </label>
                <input
                  type="text"
                  value={editingLink.title}
                  onChange={(e) => setEditingLink({ ...editingLink, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  placeholder={language === "fr" ? "Ex: Mon portfolio, Promo été..." : "E.g. My portfolio, Summer promo..."}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  {dt.links.destinationLabel} <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={editingLink.originalUrl}
                  onChange={(e) => setEditingLink({ ...editingLink, originalUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                  placeholder="https://example.com/page"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                  {dt.links.slugLabel} <span className="text-neon-lime">*</span>
                </label>
                <div className="flex items-center rounded-xl bg-[#111827] border border-[#263247] px-3 focus-within:border-neon-lime/40">
                  <span className="text-[11px] text-[#64748B] font-mono shrink-0">/r/</span>
                  <input
                    type="text"
                    required
                    value={editingLink.slug}
                    onChange={(e) => setEditingLink({ ...editingLink, slug: e.target.value })}
                    className="w-full py-2.5 pl-1 rounded-r-xl bg-transparent text-xs text-[#F5F7FA] font-mono focus:outline-none"
                    placeholder="my-link"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1.5">
                    {language === "fr" ? "Date d'expiration" : "Expiration date"}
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
                    {language === "fr" ? "Clics maximum" : "Max clicks"}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editingLink.maxClicks || ""}
                    onChange={(e) => setEditingLink({ ...editingLink, maxClicks: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                    placeholder={language === "fr" ? "Illimité" : "Unlimited"}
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
                        <span>{dt.links.passwordProtection}</span>
                        {editingLink.hasPassword && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-400 font-medium">
                            {dt.common.active}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#64748B]">
                        {language === "fr" ? "Exiger un mot de passe pour accéder à la destination" : "Require password to access destination"}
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
                        ? dt.links.passwordHint
                        : (language === "fr" ? "Définir le mot de passe secret *" : "Set secret password *")}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          editingLink.hasPassword
                            ? (language === "fr" ? "•••••••••••• (Inchangé)" : "•••••••••••• (Unchanged)")
                            : dt.links.passwordPlaceholder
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
                    {editingLink.hasPassword && (
                      <p className="text-[10px] text-[#64748B]">
                        {language === "fr"
                          ? "Le lien est actuellement protégé. Pour supprimer la protection, désactivez l'interrupteur ci-dessus."
                          : "Link is currently protected. To remove protection, turn off switch above."}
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
                  <span>{language === "fr" ? "Lien actif (décocher pour mettre en pause la redirection)" : "Active link (uncheck to pause redirection)"}</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#1B2535]">
                <button
                  type="button"
                  onClick={() => setEditingLink(null)}
                  disabled={isSavingEdit}
                  className="px-4 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                >
                  {dt.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50"
                >
                  {isSavingEdit ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : null}
                  <span>{dt.common.save}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
