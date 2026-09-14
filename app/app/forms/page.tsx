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
import { useLanguage } from "@/lib/LanguageContext";

export default function FormsPage() {
  const { language } = useLanguage();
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
    showToast(
      language === "fr" ? `Lien copié : ${fullUrl}` : `Link copied: ${fullUrl}`
    );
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
      showToast(
        language === "fr"
          ? "QR code du formulaire téléchargé !"
          : "Form QR code downloaded!"
      );
    } catch {
      showToast(
        language === "fr"
          ? "Impossible de télécharger le QR code"
          : "Failed to download QR code"
      );
    }
  };

  const handleDelete = async (id: string, title: string) => {
    const confirmMsg =
      language === "fr"
        ? `Supprimer définitivement le formulaire « ${title} » et toutes ses réponses ?`
        : `Permanently delete the form "${title}" and all its responses?`;
    if (!confirm(confirmMsg)) {
      return;
    }

    setDeletingId(id);
    try {
      await formsApi.delete(id);
      setForms((prev) => prev.filter((f) => f.id !== id));
      showToast(
        language === "fr"
          ? "Formulaire supprimé avec succès."
          : "Form deleted successfully."
      );
      formsApi.getQuotas().then(setQuotas).catch(() => {});
    } catch (err: any) {
      alert(
        err.message ||
          (language === "fr"
            ? "Erreur lors de la suppression."
            : "Error during deletion.")
      );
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
              {language === "fr" ? "Formulaires sans code" : "No-Code Forms"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
              Blipzy Forms
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Créez des formulaires réactifs, générez des QR codes et collectez des réponses en direct avec export CSV."
              : "Create responsive forms, generate QR codes and collect live responses with instant CSV export."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchFormsAndQuotas}
            disabled={loading}
            className="p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#3B4C68] transition-colors"
            title={language === "fr" ? "Rafraîchir" : "Refresh"}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <Link
            href="/app/forms/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{language === "fr" ? "Créer un formulaire" : "Create a form"}</span>
          </Link>
        </div>
      </div>

      {/* Quotas Banner */}
      {quotas && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0D1320] border border-slate-200 dark:border-[#263247] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-6 h-6 text-neon-lime" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-heading font-bold text-sm text-slate-900 dark:text-[#F5F7FA]">
                  {language === "fr" ? `Forfait ${quotas.plan}` : `${quotas.plan} Plan`}
                </span>
                <span className="text-xs text-slate-400 dark:text-[#64748B]">•</span>
                <span className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  {quotas.usedForms} /{" "}
                  {quotas.maxForms >= 9999
                    ? (language === "fr" ? "Illimité" : "Unlimited")
                    : (language === "fr"
                        ? `${quotas.maxForms} formulaire(s) actif(s)`
                        : `${quotas.maxForms} active form(s)`)}
                </span>
                {quotas.usedForms >= quotas.maxForms && quotas.maxForms < 9999 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                    {language === "fr" ? "Limite atteinte" : "Limit reached"}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-[#64748B] mt-1">
                {language === "fr"
                  ? "Collecte de réponses illimitée avec export CSV instantané."
                  : "Unlimited response collection with instant CSV export."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40 sm:w-48">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 dark:text-[#64748B] mb-1">
                <span>
                  {quotas.maxForms >= 9999
                    ? "100%"
                    : `${Math.min(100, Math.round((quotas.usedForms / (quotas.maxForms || 1)) * 100))}%`}
                </span>
                <span>{quotas.usedForms} / {quotas.maxForms >= 9999 ? "∞" : quotas.maxForms}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2535] overflow-hidden border border-slate-200/60 dark:border-transparent">
                <div
                  className={`h-full transition-all duration-300 ${
                    quotas.usedForms >= quotas.maxForms && quotas.maxForms < 9999
                      ? "bg-amber-500"
                      : "bg-neon-lime"
                  }`}
                  style={{
                    width: `${Math.min(100, Math.round((quotas.usedForms / (quotas.maxForms || 1)) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {quotas.plan !== "PRO" && (
              <Link
                href="/app/billing"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neon-lime hover:bg-lime-hover text-white text-xs font-heading font-semibold transition-all shadow-sm shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Augmenter mes quotas" : "Upgrade quotas"}</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-[#64748B]" />
          <input
            type="text"
            placeholder={language === "fr" ? "Rechercher un formulaire..." : "Search forms..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#0D1320] border border-slate-200 dark:border-[#263247] text-xs text-slate-900 dark:text-[#F5F7FA] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40 transition-colors shadow-sm"
          />
        </div>

        <div className="text-xs text-slate-500 dark:text-[#64748B] font-mono">
          {filteredForms.length}{" "}
          {filteredForms.length > 1
            ? (language === "fr" ? "formulaires" : "forms")
            : (language === "fr" ? "formulaire" : "form")}
        </div>
      </div>

      {/* Forms Grid / Empty State */}
      {loading ? (
        <div className="p-16 rounded-3xl bg-white dark:bg-[#0D1320] border border-slate-200 dark:border-[#263247] text-center space-y-3 shadow-sm">
          <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
            {language === "fr" ? "Chargement de vos formulaires..." : "Loading your forms..."}
          </p>
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="p-12 sm:p-16 rounded-3xl bg-white dark:bg-[#0D1320] border border-slate-200 dark:border-[#263247] text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-[#263247] flex items-center justify-center mx-auto text-neon-lime">
            <FileSpreadsheet className="w-7 h-7 stroke-[1.5]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-base text-slate-900 dark:text-[#F5F7FA]">
              {search
                ? (language === "fr" ? "Aucun formulaire correspondant" : "No matching forms")
                : (language === "fr" ? "Aucun formulaire pour le moment" : "No forms yet")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-[#64748B] max-w-sm mx-auto mt-1">
              {search
                ? (language === "fr"
                    ? "Essayez un autre mot-clé ou réinitialisez le filtre de recherche."
                    : "Try another keyword or reset the search filter.")
                : (language === "fr"
                    ? "Créez votre première fiche d'inscription, questionnaire ou formulaire de commande en moins de 30 secondes."
                    : "Create your first registration sheet, survey or order form in under 30 seconds.")}
            </p>
          </div>

          {!search && (
            <Link
              href="/app/forms/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-white text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>{language === "fr" ? "Créer mon premier formulaire" : "Create my first form"}</span>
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
                className="p-5 rounded-3xl bg-white dark:bg-[#0D1320] border border-slate-200 dark:border-[#263247] hover:border-neon-lime/40 transition-all flex flex-col justify-between group space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-[#263247] flex items-center justify-center text-neon-lime shrink-0">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      {form.isPublished ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {language === "fr" ? "Actif" : "Active"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          {language === "fr" ? "Fermé" : "Closed"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-base text-slate-900 dark:text-[#F5F7FA] group-hover:text-neon-lime transition-colors line-clamp-1" title={form.title}>
                      {form.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#64748B] line-clamp-2 mt-1 min-h-[32px]">
                      {form.description || (language === "fr" ? "Aucune description renseignée." : "No description provided.")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-[#94A3B8] font-mono">
                    <span className="text-neon-lime font-semibold truncate">/forms/{form.slug}</span>
                    <span>•</span>
                    <span>
                      {fieldsCount}{" "}
                      {language === "fr"
                        ? `champ${fieldsCount > 1 ? "s" : ""}`
                        : `field${fieldsCount > 1 ? "s" : ""}`}
                    </span>
                  </div>

                  {/* Counters */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-[#1B2535]">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#111827] border border-slate-200/80 dark:border-[#263247]/60">
                      <span className="text-[10px] text-slate-500 dark:text-[#64748B] block">
                        {language === "fr" ? "Réponses" : "Responses"}
                      </span>
                      <span className="font-heading font-bold text-base text-slate-900 dark:text-[#F5F7FA]">
                        {form.submissionsCount.toLocaleString()}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#111827] border border-slate-200/80 dark:border-[#263247]/60">
                      <span className="text-[10px] text-slate-500 dark:text-[#64748B] block">
                        {language === "fr" ? "Vues" : "Views"}
                      </span>
                      <span className="font-heading font-bold text-base text-slate-900 dark:text-[#F5F7FA]">
                        {form.viewsCount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="pt-3 border-t border-slate-100 dark:border-[#1B2535] flex items-center justify-between gap-2">
                  <Link
                    href={`/app/forms/${form.id}/responses`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#151C2B] dark:hover:bg-[#1B2535] border border-slate-200 dark:border-[#263247] text-xs font-semibold text-slate-800 dark:text-[#F5F7FA] transition-colors"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-neon-lime" />
                    <span>
                      {language === "fr" ? "Réponses" : "Responses"} ({form.submissionsCount})
                    </span>
                  </Link>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => copyFormLink(form.slug)}
                      className="p-2 rounded-lg text-slate-500 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F5F7FA] hover:bg-slate-100 dark:hover:bg-[#151C2B] transition-colors cursor-pointer"
                      title={language === "fr" ? "Copier le lien public" : "Copy public link"}
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDownloadQr(form)}
                      className="p-2 rounded-lg text-slate-500 dark:text-[#94A3B8] hover:text-neon-lime hover:bg-slate-100 dark:hover:bg-[#151C2B] transition-colors cursor-pointer"
                      title={language === "fr" ? "Télécharger le QR Code" : "Download QR Code"}
                    >
                      <QrIcon className="w-4 h-4" />
                    </button>

                    <Link
                      href={`/forms/${form.slug}`}
                      target="_blank"
                      className="p-2 rounded-lg text-slate-500 dark:text-[#94A3B8] hover:text-signal-cyan hover:bg-slate-100 dark:hover:bg-[#151C2B] transition-colors"
                      title={language === "fr" ? "Ouvrir le formulaire public" : "Open public form"}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/app/forms/${form.id}/edit`}
                      className="p-2 rounded-lg text-slate-500 dark:text-[#94A3B8] hover:text-neon-lime hover:bg-slate-100 dark:hover:bg-[#151C2B] transition-colors"
                      title={language === "fr" ? "Modifier le formulaire" : "Edit form"}
                    >
                      <Edit3 className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(form.id, form.title)}
                      disabled={deletingId === form.id}
                      className="p-2 rounded-lg text-slate-400 dark:text-[#64748B] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title={language === "fr" ? "Supprimer ce formulaire" : "Delete this form"}
                    >
                      {deletingId === form.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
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
