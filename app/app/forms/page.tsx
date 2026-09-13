"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Search,
  Plus,
  Copy,
  ExternalLink,
  Trash2,
  Users,
  CheckCircle2,
  QrCode as QrIcon,
  Eye,
  RefreshCw,
  Loader2,
  Sparkles,
  BarChart3,
  Layers,
  ArrowRight,
  Edit3,
} from "lucide-react";
import { formsApi, getBaseUrl, FormItem, UserFormQuotas } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";

export default function FormsPage() {
  const [forms, setForms] = useState<FormItem[]>([]);
  const [quotas, setQuotas] = useState<UserFormQuotas | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchFormsAndQuotas = async () => {
    setLoading(true);
    try {
      const [allForms, userQuotas] = await Promise.all([
        formsApi.getAll(),
        formsApi.getQuotas().catch(() => null),
      ]);
      setForms(allForms);
      if (userQuotas) setQuotas(userQuotas);
    } catch (err) {
      console.error("Erreur chargement formulaires:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFormsAndQuotas();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyFormLink = (slug: string) => {
    const fullUrl = `${getBaseUrl()}/forms/${slug}`;
    navigator.clipboard.writeText(fullUrl);
    showToast(`Lien copié : ${fullUrl}`);
  };

  const handleDownloadQr = async (form: FormItem) => {
    const fullUrl = `${getBaseUrl()}/forms/${form.slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-form-${form.slug}`,
        data: fullUrl,
        foreground: "#080B12",
        background: "#FFFFFF",
        dotStyle: "rounded",
        cornerStyle: "extra-rounded",
        format: "png",
        size: 1024,
      });
      showToast("QR code du formulaire téléchargé !");
    } catch {
      showToast("Impossible de télécharger le QR code");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Supprimer définitivement le formulaire « ${title} » et toutes ses réponses ?`)) {
      return;
    }

    setDeletingId(id);
    try {
      await formsApi.delete(id);
      setForms((prev) => prev.filter((f) => f.id !== id));
      showToast("Formulaire supprimé avec succès.");
      formsApi.getQuotas().then(setQuotas).catch(() => {});
    } catch (err: any) {
      alert(err.message || "Erreur lors de la suppression.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredForms = forms.filter(
    (f) =>
      f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.slug.toLowerCase().includes(search.toLowerCase()) ||
      (f.description && f.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0D1320] border border-neon-lime/40 text-xs text-[#F5F7FA] shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              Formulaires sans code
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
              Blipzy Forms
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Créez des formulaires réactifs, générez des QR codes et collectez des réponses en direct avec export CSV.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchFormsAndQuotas}
            disabled={loading}
            className="p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#3B4C68] transition-colors"
            title="Rafraîchir"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <Link
            href="/app/forms/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Créer un formulaire</span>
          </Link>
        </div>
      </div>

      {/* Quotas Banner */}
      {quotas && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0D1320] via-[#111827] to-[#0D1320] border border-[#263247] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-6 h-6 text-neon-lime" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-sm text-[#F5F7FA]">
                  Forfait {quotas.plan}
                </span>
                <span className="text-xs text-[#64748B]">•</span>
                <span className="text-xs text-[#94A3B8]">
                  {quotas.usedForms} / {quotas.maxForms >= 9999 ? "Illimité" : `${quotas.maxForms} formulaire(s) actif(s)`}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Collecte de réponses illimitée avec export CSV instantané.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40 sm:w-48">
              <div className="h-2 rounded-full bg-[#1B2535] overflow-hidden">
                <div
                  className="h-full bg-neon-lime transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((quotas.usedForms / (quotas.maxForms || 1)) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {quotas.plan !== "PRO" && (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B2535] hover:bg-[#263247] border border-[#3B4C68] text-[11px] font-semibold text-neon-lime transition-colors shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Augmenter mes quotas</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Rechercher un formulaire..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>

        <div className="text-xs text-[#64748B] font-mono">
          {filteredForms.length} {filteredForms.length > 1 ? "formulaires" : "formulaire"}
        </div>
      </div>

      {/* Forms Grid / Empty State */}
      {loading ? (
        <div className="p-16 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-3">
          <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-[#94A3B8]">Chargement de vos formulaires...</p>
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="p-12 sm:p-16 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center mx-auto text-neon-lime">
            <FileSpreadsheet className="w-7 h-7 stroke-[1.5]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-base text-[#F5F7FA]">
              {search ? "Aucun formulaire correspondant" : "Aucun formulaire pour le moment"}
            </h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto mt-1">
              {search
                ? "Essayez un autre mot-clé ou réinitialisez le filtre de recherche."
                : "Créez votre première fiche d'inscription, questionnaire ou formulaire de commande en moins de 30 secondes."}
            </p>
          </div>

          {!search && (
            <Link
              href="/app/forms/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
            >
              <Plus className="w-4 h-4" />
              <span>Créer mon premier formulaire</span>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredForms.map((form) => {
            const fieldsCount = Array.isArray(form.fieldsConfig) ? form.fieldsConfig.length : 0;

            return (
              <div
                key={form.id}
                className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] hover:border-neon-lime/40 transition-all flex flex-col justify-between group space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime shrink-0">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      {form.isPublished ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Actif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          Fermé
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-base text-[#F5F7FA] group-hover:text-neon-lime transition-colors line-clamp-1" title={form.title}>
                      {form.title}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-2 mt-1 min-h-[32px]">
                      {form.description || "Aucune description renseignée."}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#94A3B8] font-mono">
                    <span className="text-neon-lime truncate">/forms/{form.slug}</span>
                    <span>•</span>
                    <span>{fieldsCount} champ{fieldsCount > 1 ? "s" : ""}</span>
                  </div>

                  {/* Counters */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#1B2535]">
                    <div className="p-2.5 rounded-xl bg-[#111827] border border-[#263247]/60">
                      <span className="text-[10px] text-[#64748B] block">Réponses</span>
                      <span className="font-heading font-bold text-base text-[#F5F7FA]">
                        {form.submissionsCount.toLocaleString()}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#111827] border border-[#263247]/60">
                      <span className="text-[10px] text-[#64748B] block">Vues</span>
                      <span className="font-heading font-bold text-base text-[#F5F7FA]">
                        {form.viewsCount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="pt-3 border-t border-[#1B2535] flex items-center justify-between gap-2">
                  <Link
                    href={`/app/forms/${form.id}/responses`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-neon-lime" />
                    <span>Réponses ({form.submissionsCount})</span>
                  </Link>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => copyFormLink(form.slug)}
                      className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                      title="Copier le lien public"
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDownloadQr(form)}
                      className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors"
                      title="Télécharger le QR Code"
                    >
                      <QrIcon className="w-4 h-4" />
                    </button>

                    <Link
                      href={`/forms/${form.slug}`}
                      target="_blank"
                      className="p-2 rounded-lg text-[#94A3B8] hover:text-signal-cyan hover:bg-[#151C2B] transition-colors"
                      title="Ouvrir le formulaire public"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/app/forms/${form.id}/edit`}
                      className="p-2 rounded-lg text-[#94A3B8] hover:text-neon-lime hover:bg-[#151C2B] transition-colors"
                      title="Modifier le formulaire"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(form.id, form.title)}
                      disabled={deletingId === form.id}
                      className="p-2 rounded-lg text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Supprimer ce formulaire"
                    >
                      {deletingId === form.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
