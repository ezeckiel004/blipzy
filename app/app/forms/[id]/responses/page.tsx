"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Search,
  CheckCircle2,
  Clock,
  ExternalLink,
  Copy,
  FileSpreadsheet,
  AlertCircle,
  Loader2,
  Users,
  Eye,
  Percent,
  QrCode as QrIcon,
} from "lucide-react";
import { formsApi, FormDetailResponse, getBaseUrl } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

export default function FormResponsesPage(props: {
  params?: Promise<{ id: string }> | { id: string };
}) {
  const resolvedParams = props.params
    ? (typeof (props.params as any).then === "function"
      ? React.use(props.params as Promise<{ id: string }>)
      : (props.params as { id: string }))
    : null;
  const clientParams = useParams();
  const rawId = resolvedParams?.id || (clientParams?.id as string | string[] | undefined);
  const formId = (Array.isArray(rawId) ? rawId[0] : (rawId || "")).trim();
  const { language } = useLanguage();

  const [data, setData] = useState<FormDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!formId) return;

    formsApi
      .getOne(formId)
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        setError(
          err.message ||
            (language === "fr"
              ? "Impossible de charger les réponses."
              : "Failed to load responses.")
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [formId, language]);

  const copyFormLink = () => {
    if (!data) return;
    const fullUrl = `${getBaseUrl()}/forms/${data.form.slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = async () => {
    if (!data) return;
    const fullUrl = `${getBaseUrl()}/forms/${data.form.slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-form-${data.form.slug}`,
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

  const handleExportCSV = async () => {
    if (!data) return;
    setIsExporting(true);

    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("blipzy_token") : null;
      const res = await fetch(formsApi.getExportCsvUrl(formId), {
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      if (!res.ok) {
        throw new Error(
          language === "fr"
            ? "Erreur lors du téléchargement du fichier CSV."
            : "Error downloading CSV file."
        );
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `responses-${data.form.slug}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      alert(
        err.message ||
          (language === "fr"
            ? "Impossible d'exporter les réponses."
            : "Failed to export responses.")
      );
    } finally {
      setIsExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-neon-lime animate-spin mx-auto" />
        <p className="text-xs text-[#94A3B8]">
          {language === "fr"
            ? "Chargement des réponses et statistiques..."
            : "Loading responses and statistics..."}
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
          {language === "fr" ? "Formulaire introuvable" : "Form not found"}
        </h2>
        <p className="text-xs text-[#94A3B8]">
          {error ||
            (language === "fr"
              ? "Ce formulaire n'existe pas ou a été supprimé."
              : "This form does not exist or has been deleted.")}
        </p>
        <Link
          href="/app/forms"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />{" "}
          {language === "fr" ? "Retour aux formulaires" : "Back to forms"}
        </Link>
      </div>
    );
  }

  const { form, stats } = data;
  const fields = form.fieldsConfig || [];

  // Filter submissions by search term
  const filteredSubmissions = stats.recentSubmissions.filter((sub) => {
    if (!search) return true;
    const values = Object.values(sub.data || {}).join(" ").toLowerCase();
    return values.includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Navigation */}
      <Link
        href="/app/forms"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />{" "}
        {language === "fr" ? "Retour aux formulaires" : "Back to forms"}
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? `Réponses : ${form.title}` : `Responses: ${form.title}`}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20 font-mono">
              /forms/{form.slug}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? `${stats.totalSubmissions} réponses collectées • Taux de complétion de ${stats.completionRate}%`
              : `${stats.totalSubmissions} responses collected • Completion rate ${stats.completionRate}%`}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={copyFormLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" />
                <span className="text-neon-lime">{language === "fr" ? "Lien copié !" : "Link copied!"}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                <span>{language === "fr" ? "Copier le lien" : "Copy link"}</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownloadQr}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            title={language === "fr" ? "Télécharger le QR Code" : "Download QR Code"}
          >
            <QrIcon className="w-3.5 h-3.5 text-neon-lime" />
            <span>QR Code</span>
          </button>

          <Link
            href={`/forms/${form.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-signal-cyan transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{language === "fr" ? "Formulaire public" : "Public form"}</span>
          </Link>

          <button
            onClick={handleExportCSV}
            disabled={isExporting || stats.totalSubmissions === 0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4 stroke-[2.5]" />
            )}
            <span>{language === "fr" ? "Exporter en CSV" : "Export to CSV"}</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>{language === "fr" ? "Total Réponses" : "Total Responses"}</span>
            <Users className="w-4 h-4 text-neon-lime" />
          </div>
          <p className="font-heading font-bold text-2xl text-[#F5F7FA]">
            {stats.totalSubmissions.toLocaleString()}
          </p>
          <p className="text-[11px] text-[#64748B]">
            {language === "fr" ? "Soumissions enregistrées" : "Recorded submissions"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>{language === "fr" ? "Vues du formulaire" : "Form views"}</span>
            <Eye className="w-4 h-4 text-signal-cyan" />
          </div>
          <p className="font-heading font-bold text-2xl text-[#F5F7FA]">
            {stats.totalViews.toLocaleString()}
          </p>
          <p className="text-[11px] text-[#64748B]">
            {language === "fr" ? "Visiteurs uniques sur le lien" : "Unique link visitors"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>{language === "fr" ? "Taux de complétion" : "Completion rate"}</span>
            <Percent className="w-4 h-4 text-purple-400" />
          </div>
          <p className="font-heading font-bold text-2xl text-[#F5F7FA]">
            {stats.completionRate}%
          </p>
          <p className="text-[11px] text-[#64748B]">
            {language === "fr" ? "Rapport réponses / vues" : "Responses / views ratio"}
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder={
              language === "fr"
                ? "Filtrer parmi les réponses..."
                : "Filter among responses..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
          />
        </div>

        <div className="text-xs text-[#64748B] font-mono">
          {filteredSubmissions.length}{" "}
          {filteredSubmissions.length > 1
            ? (language === "fr" ? "réponses" : "responses")
            : (language === "fr" ? "réponse" : "response")}
        </div>
      </div>

      {/* Dynamic Submissions Table */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden">
        {filteredSubmissions.length === 0 ? (
          <div className="p-16 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center mx-auto text-neon-lime">
              <FileSpreadsheet className="w-7 h-7 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-base text-[#F5F7FA]">
                {search
                  ? (language === "fr" ? "Aucune réponse correspondante" : "No matching responses")
                  : (language === "fr" ? "Aucune réponse pour le moment" : "No responses yet")}
              </h3>
              <p className="text-xs text-[#64748B] max-w-sm mx-auto mt-1">
                {search
                  ? (language === "fr" ? "Modifiez votre mot-clé de recherche." : "Change your search keyword.")
                  : (language === "fr"
                      ? "Partagez votre lien de formulaire ou votre QR code pour commencer à collecter des réponses en direct."
                      : "Share your form link or QR code to start collecting live responses.")}
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/60">
                  <th className="py-3.5 px-4 whitespace-nowrap">
                    {language === "fr" ? "Date & Heure" : "Date & Time"}
                  </th>
                  {fields.map((f) => (
                    <th key={f.id} className="py-3.5 px-4 whitespace-nowrap">
                      {f.label}
                    </th>
                  ))}
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">
                    {language === "fr" ? "Adresse IP" : "IP Address"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {filteredSubmissions.map((sub) => {
                  const subData = sub.data || {};

                  return (
                    <tr
                      key={sub.id}
                      className="hover:bg-[#111827]/50 transition-colors group"
                    >
                      <td className="py-3.5 px-4 font-mono text-[#F5F7FA] whitespace-nowrap">
                        {new Date(sub.createdAt).toLocaleString(
                          language === "fr" ? "fr-FR" : "en-US",
                          {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </td>

                      {fields.map((f) => {
                        const val = subData[f.id];
                        let displayValue = "-";

                        if (val !== undefined && val !== null) {
                          if (Array.isArray(val)) {
                            displayValue = val.join(", ");
                          } else if (typeof val === "boolean") {
                            displayValue = val
                              ? (language === "fr" ? "Oui" : "Yes")
                              : (language === "fr" ? "Non" : "No");
                          } else {
                            displayValue = String(val);
                          }
                        }

                        return (
                          <td
                            key={f.id}
                            className="py-3.5 px-4 text-[#94A3B8] max-w-xs truncate"
                            title={displayValue}
                          >
                            {displayValue}
                          </td>
                        );
                      })}

                      <td className="py-3.5 px-4 text-right font-mono text-[#64748B] whitespace-nowrap">
                        {sub.ipAddress
                          ? `${sub.ipAddress.slice(0, 7)}***`
                          : (language === "fr" ? "Anonyme" : "Anonymous")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
