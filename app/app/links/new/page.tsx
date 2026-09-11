"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Link2,
  Sparkles,
  Lock,
  Globe,
  Tag,
  Check,
  QrCode,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function NewLinkPage() {
  const router = useRouter();
  const { addLink } = useDashboard();

  const [destination, setDestination] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [domain, setDomain] = useState("blipzy.co");
  const [hasPassword, setHasPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [tagsInput, setTagsInput] = useState("marketing, 2026");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedSlug = slug.trim() || Math.random().toString(36).substring(2, 8);
      const generatedTitle = title.trim() || "Nouveau lien";

      addLink({
        title: generatedTitle,
        slug: generatedSlug,
        destination: destination.startsWith("http") ? destination : `https://${destination}`,
        domain,
        status: "active",
        hasPassword,
        tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
      });

      setIsSubmitting(false);
      router.push("/app/links");
    }, 400);
  };

  const previewSlug = slug.trim() || "mon-slug";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/app/links"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#98A2B3] hover:text-[#F5F7F2] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour à la liste des liens
      </Link>

      <div>
        <h1 className="text-2xl font-heading font-bold text-[#F5F7F2]">
          Créer un lien court
        </h1>
        <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
          Raccourcissez une URL, ajoutez un slug personnalisé et protégez l'accès.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Column */}
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-5">
          <div className="p-6 rounded-3xl bg-[#0D1321] border border-[#202938] space-y-4">
            {/* Destination URL */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7F2] mb-1.5">
                URL de destination <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="https://votre-site.com/ma-page-longue"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime"
              />
            </div>

            {/* Internal Title */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7F2] mb-1.5">
                Titre interne (optionnel)
              </label>
              <input
                type="text"
                placeholder="ex: Campagne LinkedIn Q4"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime"
              />
            </div>

            {/* Custom Slug & Domain */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7F2] mb-1.5">
                  Domaine
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#111827] border border-[#202938] text-xs text-[#F5F7F2] focus:outline-none focus:border-neon-lime"
                >
                  <option value="blipzy.co">blipzy.co</option>
                  <option value="blip.me">blip.me</option>
                  <option value="acme.link">acme.link (Custom)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#F5F7F2] mb-1.5">
                  Slug personnalisé
                </label>
                <div className="flex items-center rounded-xl bg-[#111827] border border-[#202938] px-3 focus-within:border-neon-lime">
                  <span className="text-xs text-[#667085] font-mono select-none">/</span>
                  <input
                    type="text"
                    placeholder="promo-automne"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))}
                    className="w-full py-2.5 pl-1 bg-transparent text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Password Protection */}
            <div className="pt-2 border-t border-[#18202E]">
              <label className="flex items-center gap-2 cursor-pointer mb-2">
                <input
                  type="checkbox"
                  checked={hasPassword}
                  onChange={(e) => setHasPassword(e.target.checked)}
                  className="rounded border-[#202938] bg-[#111827] text-neon-lime focus:ring-0"
                />
                <span className="text-xs font-medium text-[#F5F7F2] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Protéger par mot de passe
                </span>
              </label>

              {hasPassword && (
                <input
                  type="password"
                  placeholder="Définir un mot de passe d'accès"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime mt-1"
                />
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/app/links"
              className="px-4 py-2.5 rounded-xl border border-[#202938] text-xs font-medium text-[#98A2B3] hover:text-[#F5F7F2] hover:bg-[#111827] transition-colors"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || !destination}
              className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
            >
              {isSubmitting ? "Création..." : "Générer le lien court"}
            </button>
          </div>
        </form>

        {/* Live Preview Card */}
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-[#0D1321] border border-[#202938]">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085] mb-3 font-mono">
              Aperçu en direct
            </p>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#202938] space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                  <Link2 className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-semibold text-xs text-[#F5F7F2] truncate">
                    {title.trim() || "Titre du lien"}
                  </p>
                  <p className="font-mono text-[11px] text-neon-lime truncate">
                    {domain}/{previewSlug}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#18202E] text-[10px] text-[#98A2B3]">
                <p className="text-[#667085]">Destination :</p>
                <p className="font-mono truncate mt-0.5">
                  {destination || "https://..."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#18202E] text-[10px] text-[#667085]">
                <span>Analytics actifs</span>
                <span className="text-emerald-400 font-semibold">Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
