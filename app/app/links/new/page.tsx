"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Link2,
  Sparkles,
  Lock,
  Globe,
  Loader2,
  AlertCircle,
  Calendar,
  Hash,
} from "lucide-react";
import { linksApi } from "@/lib/linksApi";
import { useDashboard } from "@/lib/DashboardContext";
import { useLanguage } from "@/lib/LanguageContext";
import { AiAssistantStudioModal } from "@/components/dashboard/AiAssistantStudioModal";

export default function NewLinkPage() {
  const router = useRouter();
  const { showToast } = useDashboard();
  const { dt, language } = useLanguage();

  const [destination, setDestination] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [maxClicks, setMaxClicks] = useState<string>("");
  const [password, setPassword] = useState("");
  const [hasPassword, setHasPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    let cleanDest = destination.trim();
    if (!cleanDest) return;
    if (!cleanDest.startsWith("http://") && !cleanDest.startsWith("https://")) {
      cleanDest = `https://${cleanDest}`;
    }

    setIsSubmitting(true);

    try {
      await linksApi.create({
        originalUrl: cleanDest,
        title: title.trim() || undefined,
        slug: slug.trim() || undefined,
        expiresAt: expiresAt ? new Date(expiresAt).toISOString() : undefined,
        maxClicks: maxClicks ? parseInt(maxClicks, 10) : undefined,
        password: hasPassword && password ? password : undefined,
      });

      showToast(dt.links.saveSuccess, "success");
      router.push("/app/links");
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setError(err?.message || (language === "fr" ? "Erreur lors de la création du lien." : "Error while creating link."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewSlug = slug.trim() || (language === "fr" ? "mon-slug" : "my-slug");

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/app/links"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {language === "fr" ? "Retour à la liste des liens" : "Back to links list"}
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {dt.links.newLinkBtn}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Raccourcissez une URL, ajoutez un slug personnalisé et suivez les statistiques en direct."
              : "Shorten a URL, customize the slug, and track live click statistics."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAiModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-xs font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all cursor-pointer active:scale-95 shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>{language === "fr" ? "Générer avec l'IA" : "Generate with AI"}</span>
          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[9px] font-mono font-bold tracking-wider">
            PRO
          </span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-xs text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Column */}
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-5">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            {/* Destination URL */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {dt.links.destinationLabel} <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={language === "fr" ? "https://votre-site.com/ma-page-longue" : "https://your-site.com/my-long-page"}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            {/* Internal Title */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {dt.links.titleLabel} ({dt.common.optional})
              </label>
              <input
                type="text"
                placeholder={language === "fr" ? "Ex: Campagne Promo Été" : "E.g. Summer Promo Campaign"}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            {/* Custom Slug */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#F5F7FA]">
                  {dt.links.slugLabel} ({dt.common.optional})
                </label>
                <span className="text-[10px] text-[#64748B]">
                  {language === "fr" ? "Laissez vide pour générer automatiquement" : "Leave blank to auto-generate"}
                </span>
              </div>
              <div className="flex rounded-xl overflow-hidden border border-[#263247] focus-within:border-neon-lime">
                <span className="px-3 py-2.5 bg-[#151C2B] text-xs text-[#94A3B8] border-r border-[#263247] font-mono select-none flex items-center">
                  /r/
                </span>
                <input
                  type="text"
                  placeholder={language === "fr" ? "promo-2026" : "promo-2026"}
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                  className="flex-1 px-3 py-2.5 bg-[#111827] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="pt-2 border-t border-[#1B2535] space-y-4">
              <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                {language === "fr" ? "Options avancées & Expiration" : "Advanced Options & Expiration"}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#94A3B8] mb-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-signal-cyan" />
                    {language === "fr" ? "Date d'expiration" : "Expiration date"}
                  </label>
                  <input
                    type="datetime-local"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#94A3B8] mb-1 flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-[#F59E0B]" />
                    {language === "fr" ? "Nombre max de clics" : "Max clicks"}
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder={language === "fr" ? "Ex: 500" : "E.g. 500"}
                    value={maxClicks}
                    onChange={(e) => setMaxClicks(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
              </div>

              {/* Password Protection */}
              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#F5F7FA]">
                  <input
                    type="checkbox"
                    checked={hasPassword}
                    onChange={(e) => setHasPassword(e.target.checked)}
                    className="rounded border-[#263247] bg-[#111827] text-neon-lime focus:ring-0"
                  />
                  <span>{dt.links.passwordProtection}</span>
                </label>

                {hasPassword && (
                  <div className="mt-2.5">
                    <input
                      type="password"
                      placeholder={dt.links.passwordPlaceholder}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/app/links"
              className="px-4 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
            >
              {dt.common.cancel}
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || !destination}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {dt.common.saving}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  {dt.links.newLinkBtn}
                </>
              )}
            </button>
          </div>
        </form>

        {/* Preview Column */}
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              {language === "fr" ? "Aperçu en direct" : "Live Preview"}
            </p>

            <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-mono text-neon-lime font-semibold truncate">
                  /r/{previewSlug}
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] truncate">
                ↳ {destination || (language === "fr" ? "https://votre-destination.com" : "https://your-destination.com")}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#151C2B] border border-[#263247] text-[11px] text-[#94A3B8] space-y-1">
              <p className="font-medium text-[#F5F7FA]">⚡ {dt.links.directRedirect}</p>
              <p className="text-[10px] text-[#64748B] leading-relaxed">
                {language === "fr"
                  ? "Toutes les redirections passent par notre moteur optimisé avec un temps de réponse < 200 ms."
                  : "All redirects pass through our optimized engine with response time < 200 ms."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant Studio Modal */}
      <AiAssistantStudioModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        defaultMode="link"
      />
    </div>
  );
}
