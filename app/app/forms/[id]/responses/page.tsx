"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  Printer,
  Mail,
  Phone,
  PenTool,
  FileText,
  Code2,
  GraduationCap,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Volume2,
  Mic,
} from "lucide-react";
import { formsApi, FormDetailResponse, FormFieldDefinition, getBaseUrl } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

// Safe helper for parsing submission data (handles object, JSON string, or null)
function getSubData(sub: any): Record<string, any> {
  if (!sub || typeof sub !== "object") return {};
  if (sub.data && typeof sub.data === "object" && !Array.isArray(sub.data)) {
    return sub.data;
  }
  if (typeof sub.data === "string") {
    try {
      const parsed = JSON.parse(sub.data);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      return {};
    }
  }
  return {};
}

// Safe value formatter for table and drawer
function formatFieldValue(val: any, fieldType: string, lang: string): string {
  if (val === undefined || val === null || val === "") return "-";
  if (fieldType === "rating") return `★ ${val}/5`;
  if (fieldType === "opinion_scale") return `${val}/10`;
  if (fieldType === "signature") return lang === "fr" ? "[Signature jointe]" : "[Signature attached]";
  if (fieldType === "audio" || (typeof val === "object" && val?.type === "audio")) {
    return lang === "fr" ? "[Enregistrement vocal / Audio]" : "[Audio recording]";
  }
  if (Array.isArray(val)) return val.map(String).join(", ");
  if (typeof val === "boolean") {
    return val ? (lang === "fr" ? "Oui" : "Yes") : (lang === "fr" ? "Non" : "No");
  }
  if (typeof val === "object") {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

export default function FormResponsesPage() {
  const params = useParams();
  const rawId = params?.id as string | string[] | undefined;
  const formId = (Array.isArray(rawId) ? rawId[0] : (rawId || "")).trim();
  const { language } = useLanguage();

  const [data, setData] = useState<FormDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Selected Submission State for Slide-over Drawer
  const [selectedSubmissionIndex, setSelectedSubmissionIndex] = useState<number | null>(null);
  const [copiedDetail, setCopiedDetail] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!formId) {
      setLoading(false);
      setError(language === "fr" ? "Identifiant de formulaire manquant." : "Missing form identifier.");
      return;
    }

    setLoading(true);
    setError(null);

    formsApi
      .getOne(formId)
      .then((res: any) => {
        const formData = res?.form || res?.data?.form || (res?.id ? res : null);
        const statsData = res?.stats || res?.data?.stats || {
          totalViews: formData?.viewsCount || 0,
          totalSubmissions: formData?.submissionsCount || 0,
          completionRate: 0,
          submissionsOverTime: [],
          recentSubmissions: [],
        };
        setData({ form: formData, stats: statsData });
      })
      .catch((err) => {
        console.error("Failed to load form responses:", err);
        setError(
          err.message ||
            (language === "fr"
              ? "Impossible de charger les réponses de ce formulaire."
              : "Failed to load responses for this form.")
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [formId, language]);

  const form = data?.form || ({} as any);
  const stats = data?.stats || {
    totalViews: 0,
    totalSubmissions: 0,
    completionRate: 0,
    submissionsOverTime: [],
    recentSubmissions: [],
  };

  const copyFormLink = () => {
    if (!form?.slug) return;
    const fullUrl = `${getBaseUrl()}/forms/${form.slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = async () => {
    if (!form?.slug) return;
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
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportCSV = async () => {
    if (!formId || !form?.slug) return;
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
      a.download = `responses-${form.slug}.csv`;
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

  const formatDate = (dateStr?: string | Date | null) => {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "-";
      return d.toLocaleString(language === "fr" ? "fr-FR" : "en-US", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "-";
    }
  };

  const formatDetailedDate = (dateStr?: string | Date | null) => {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "-";
      return d.toLocaleString(language === "fr" ? "fr-FR" : "en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "-";
    }
  };

  const formatIp = (ip?: string | null) => {
    if (!ip || typeof ip !== "string") return language === "fr" ? "Anonyme" : "Anonymous";
    return ip.length > 7 ? `${ip.slice(0, 7)}***` : ip;
  };

  // Safely parse fields config
  const fields: FormFieldDefinition[] = useMemo(() => {
    if (!form) return [];
    let list: any[] = [];
    if (Array.isArray(form.fieldsConfig)) {
      list = form.fieldsConfig;
    } else if (typeof form.fieldsConfig === "string") {
      try {
        const parsed = JSON.parse(form.fieldsConfig);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    }
    return list
      .filter((f) => f && typeof f === "object" && !Array.isArray(f))
      .map((f, i) => ({
        id: String(f.id || `field-${i + 1}`),
        label: String(f.label || f.name || f.title || `Question ${i + 1}`).trim(),
        type: (f.type || "text") as FormFieldDefinition["type"],
        required: Boolean(f.required),
        placeholder: f.placeholder ? String(f.placeholder) : "",
        options: Array.isArray(f.options) ? f.options.map(String) : undefined,
        helpText: f.helpText ? String(f.helpText) : undefined,
        min: typeof f.min === "number" ? f.min : undefined,
        max: typeof f.max === "number" ? f.max : undefined,
        accept: f.accept ? String(f.accept) : undefined,
      }));
  }, [form]);

  // Filter submissions safely
  const recentSubmissions = Array.isArray(stats?.recentSubmissions) ? stats.recentSubmissions : [];

  const filteredSubmissions = useMemo(() => {
    return recentSubmissions.filter((sub) => {
      if (!sub || typeof sub !== "object") return false;
      if (!search.trim()) return true;
      try {
        const subData = getSubData(sub);
        const values = Object.values(subData).map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v))).join(" ").toLowerCase();
        return values.includes(search.toLowerCase());
      } catch {
        return true;
      }
    });
  }, [recentSubmissions, search]);

  const selectedSubmission =
    selectedSubmissionIndex !== null &&
    selectedSubmissionIndex >= 0 &&
    selectedSubmissionIndex < filteredSubmissions.length
      ? filteredSubmissions[selectedSubmissionIndex]
      : null;

  // Keyboard navigation for drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedSubmissionIndex === null) return;

      if (e.key === "Escape") {
        setSelectedSubmissionIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedSubmissionIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (e.key === "ArrowRight") {
        setSelectedSubmissionIndex((prev) =>
          prev !== null && prev < filteredSubmissions.length - 1 ? prev + 1 : prev
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSubmissionIndex, filteredSubmissions.length]);

  const copySubmissionAsText = () => {
    if (!selectedSubmission) return;
    const subData = getSubData(selectedSubmission);
    const lines: string[] = [
      `=== RÉPONSE AU FORMULAIRE : ${form.title || ""} ===`,
      `Date : ${formatDetailedDate(selectedSubmission.createdAt)}`,
      `IP : ${selectedSubmission.ipAddress || "Anonyme"}`,
      `----------------------------------------`,
    ];

    fields.forEach((f, idx) => {
      if (f.type === "section") {
        lines.push(`\n[SECTION] ${f.label}`);
      } else {
        const val = subData[f.id];
        lines.push(`${idx + 1}. ${f.label} : ${formatFieldValue(val, f.type, language)}`);
      }
    });

    navigator.clipboard.writeText(lines.join("\n"));
    setCopiedDetail(true);
    setTimeout(() => setCopiedDetail(false), 2000);
  };

  const copySubmissionAsJson = () => {
    if (!selectedSubmission) return;
    navigator.clipboard.writeText(JSON.stringify(selectedSubmission, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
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
              {language === "fr" ? `Réponses : ${form.title || ""}` : `Responses: ${form.title || ""}`}
            </h1>
            {form.slug && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neon-lime/10 text-neon-lime border border-neon-lime/20 font-mono">
                /forms/{form.slug}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? `${Number(stats?.totalSubmissions || 0)} réponses collectées • Taux de complétion de ${Number(stats?.completionRate || 0)}%`
              : `${Number(stats?.totalSubmissions || 0)} responses collected • Completion rate ${Number(stats?.completionRate || 0)}%`}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={copyFormLink}
            disabled={!form?.slug}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors disabled:opacity-40"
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
            disabled={!form?.slug}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors disabled:opacity-40"
            title={language === "fr" ? "Télécharger le QR Code" : "Download QR Code"}
          >
            <QrIcon className="w-3.5 h-3.5 text-neon-lime" />
            <span>QR Code</span>
          </button>

          {form?.slug && (
            <Link
              href={`/forms/${form.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-signal-cyan transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{language === "fr" ? "Formulaire public" : "Public form"}</span>
            </Link>
          )}

          <button
            onClick={handleExportCSV}
            disabled={isExporting || Number(stats?.totalSubmissions || 0) === 0}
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
            {Number(stats?.totalSubmissions || 0).toLocaleString()}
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
            {Number(stats?.totalViews || 0).toLocaleString()}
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
            {Number(stats?.completionRate || 0)}%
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
                  <th className="py-3.5 px-4 whitespace-nowrap w-12 text-center">#</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">
                    {language === "fr" ? "Date & Heure" : "Date & Time"}
                  </th>
                  {fields.map((f, fIdx) => (
                    <th key={`${f.id}-${fIdx}`} className="py-3.5 px-4 whitespace-nowrap">
                      {f.label}
                    </th>
                  ))}
                  {form?.isExamMode && (
                    <>
                      <th className="py-3.5 px-4 whitespace-nowrap text-signal-cyan">
                        {language === "fr" ? "Surveillance" : "Proctoring"}
                      </th>
                      <th className="py-3.5 px-4 whitespace-nowrap">
                        {language === "fr" ? "Durée" : "Duration"}
                      </th>
                    </>
                  )}
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    {language === "fr" ? "Adresse IP" : "IP Address"}
                  </th>
                  <th className="py-3.5 px-4 text-center whitespace-nowrap w-24">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {filteredSubmissions.map((sub, idx) => {
                  const subData = getSubData(sub);
                  const isSelected = selectedSubmissionIndex === idx;

                  return (
                    <tr
                      key={sub?.id || `sub-${idx}`}
                      onClick={() => setSelectedSubmissionIndex(idx)}
                      className={`cursor-pointer transition-all ${
                        isSelected
                          ? "bg-[#151C2B] border-l-4 border-l-neon-lime"
                          : "hover:bg-[#111827]/80 group"
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono text-[#64748B] text-center whitespace-nowrap">
                        {idx + 1}
                      </td>

                      <td className="py-3.5 px-4 font-mono text-[#F5F7FA] whitespace-nowrap">
                        {formatDate(sub?.createdAt)}
                      </td>

                      {fields.map((f, fIdx) => {
                        const val = subData[f.id];
                        const displayValue = formatFieldValue(val, f.type, language);

                        return (
                          <td
                            key={`${f.id}-${fIdx}`}
                            className="py-3.5 px-4 text-[#94A3B8] max-w-xs truncate"
                            title={displayValue}
                          >
                            {f.type === "rating" && val ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <span>{val}/5</span>
                              </span>
                            ) : f.type === "yes_no" && val !== undefined && val !== null ? (
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                  val === "Oui" || val === true || val === "Yes"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "bg-rose-500/10 text-rose-400"
                                }`}
                              >
                                {displayValue}
                              </span>
                            ) : (
                              displayValue
                            )}
                          </td>
                        );
                      })}

                      {form?.isExamMode && (
                        <>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {(() => {
                              const tabSwitches =
                                sub.tabSwitchCount ??
                                subData?._examMetrics?.tabSwitchCount ??
                                0;
                              const isDisq = Boolean(
                                sub.isDisqualified ??
                                subData?._examMetrics?.isDisqualified
                              );
                              if (isDisq) {
                                return (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                    <AlertTriangle className="w-3 h-3" />
                                    <span>
                                      {language === "fr"
                                        ? `Disqualifié (${tabSwitches} sorties)`
                                        : `Disqualified (${tabSwitches} exits)`}
                                    </span>
                                  </span>
                                );
                              }
                              if (tabSwitches > 0) {
                                return (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                                    <ShieldAlert className="w-3 h-3" />
                                    <span>
                                      {tabSwitches}{" "}
                                      {language === "fr" ? "sortie(s)" : "switch(es)"}
                                    </span>
                                  </span>
                                );
                              }
                              return (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                  <ShieldCheck className="w-3 h-3" />
                                  <span>
                                    {language === "fr" ? "100% Intègre" : "100% Clean"}
                                  </span>
                                </span>
                              );
                            })()}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap text-[#94A3B8] font-mono text-[11px]">
                            {(() => {
                              const dur =
                                sub.durationSeconds ??
                                subData?._examMetrics?.durationSeconds ??
                                0;
                              return dur > 0
                                ? `${Math.floor(dur / 60)}m ${dur % 60}s`
                                : "-";
                            })()}
                          </td>
                        </>
                      )}

                      <td className="py-3.5 px-4 text-right font-mono text-[#64748B] whitespace-nowrap">
                        {formatIp(sub?.ipAddress)}
                      </td>

                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSubmissionIndex(idx);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#151C2B] group-hover:bg-neon-lime group-hover:text-obsidian border border-[#263247] text-[11px] font-semibold text-[#F5F7FA] transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{language === "fr" ? "Détails" : "Details"}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SLIDE-OVER RESPONSE DRAWER */}
      {selectedSubmission && selectedSubmissionIndex !== null && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={() => setSelectedSubmissionIndex(null)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <div className="w-screen max-w-2xl bg-[#0D1320] border-l border-[#263247] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#1B2535] bg-[#0A0E17]/80 backdrop-blur-md flex items-center justify-between gap-4 sticky top-0 z-10">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
                      {language === "fr"
                        ? `Réponse #${selectedSubmissionIndex + 1}`
                        : `Response #${selectedSubmissionIndex + 1}`}
                    </h2>
                    <span className="text-xs text-[#64748B] font-mono">
                      sur {filteredSubmissions.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#94A3B8] mt-1">
                    <Clock className="w-3.5 h-3.5 text-neon-lime" />
                    <span>
                      {formatDetailedDate(selectedSubmission.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Navigation & Close */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      setSelectedSubmissionIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
                    }
                    disabled={selectedSubmissionIndex === 0}
                    className="p-2 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] disabled:opacity-30 transition-colors"
                    title={language === "fr" ? "Réponse précédente (Flèche gauche)" : "Previous response (Left arrow)"}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() =>
                      setSelectedSubmissionIndex((prev) =>
                        prev !== null && prev < filteredSubmissions.length - 1 ? prev + 1 : prev
                      )
                    }
                    disabled={selectedSubmissionIndex === filteredSubmissions.length - 1}
                    className="p-2 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] disabled:opacity-30 transition-colors"
                    title={language === "fr" ? "Réponse suivante (Flèche droite)" : "Next response (Right arrow)"}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setSelectedSubmissionIndex(null)}
                    className="p-2 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] ml-2 transition-colors"
                    title={language === "fr" ? "Fermer (Échap)" : "Close (Esc)"}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Toolbar */}
              <div className="px-6 py-3 border-b border-[#1B2535] bg-[#111827]/50 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={copySubmissionAsText}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#F5F7FA] transition-colors"
                  >
                    {copiedDetail ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" />
                        <span className="text-neon-lime">{language === "fr" ? "Copié !" : "Copied!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                        <span>{language === "fr" ? "Copier le texte" : "Copy text"}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={copySubmissionAsJson}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#F5F7FA] transition-colors"
                  >
                    {copiedJson ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" />
                        <span className="text-neon-lime">JSON {language === "fr" ? "Copié !" : "Copied!"}</span>
                      </>
                    ) : (
                      <>
                        <Code2 className="w-3.5 h-3.5 text-[#94A3B8]" />
                        <span>Copier JSON</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{language === "fr" ? "Imprimer" : "Print"}</span>
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Exam Proctoring Report Card (if Exam Mode) */}
                {form?.isExamMode && selectedSubmission && (() => {
                  const selData = getSubData(selectedSubmission);
                  const selSwitches =
                    selectedSubmission.tabSwitchCount ??
                    selData?._examMetrics?.tabSwitchCount ??
                    0;
                  const selDisq = Boolean(
                    selectedSubmission.isDisqualified ??
                    selData?._examMetrics?.isDisqualified
                  );
                  const selDuration =
                    selectedSubmission.durationSeconds ??
                    selData?._examMetrics?.durationSeconds ??
                    0;
                  const violationsList = Array.isArray(selData?._examMetrics?.violations)
                    ? selData._examMetrics.violations
                    : [];

                  return (
                    <div className="p-5 rounded-2xl bg-[#0B1528] border border-signal-cyan/30 space-y-3.5 shadow-[0_0_25px_rgba(0,212,255,0.05)]">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1E293B]">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-signal-cyan" />
                          <h4 className="text-xs font-heading font-bold text-[#F5F7FA] uppercase tracking-wider">
                            {language === "fr" ? "Rapport d'intégrité de l'épreuve" : "Exam Proctoring Report"}
                          </h4>
                        </div>

                        {selDisq ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/40">
                            <AlertTriangle className="w-3 h-3" />
                            <span>{language === "fr" ? "Disqualifié / Soumis d'office" : "Disqualified"}</span>
                          </span>
                        ) : selSwitches > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                            <ShieldAlert className="w-3 h-3" />
                            <span>{selSwitches} {language === "fr" ? "sortie(s)" : "switch(es)"}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                            <ShieldCheck className="w-3 h-3" />
                            <span>{language === "fr" ? "100% Intègre (0 sortie)" : "100% Clean"}</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                        <div className="p-2.5 rounded-xl bg-[#111827] border border-[#263247] space-y-1">
                          <span className="text-[10px] text-[#64748B] block">
                            {language === "fr" ? "Durée de composition" : "Duration"}
                          </span>
                          <span className="font-mono font-bold text-[#F5F7FA]">
                            {selDuration
                              ? `${Math.floor(selDuration / 60)}m ${selDuration % 60}s`
                              : "-"}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#111827] border border-[#263247] space-y-1">
                          <span className="text-[10px] text-[#64748B] block">
                            {language === "fr" ? "Sorties d'écran détectées" : "Screen exits detected"}
                          </span>
                          <span className={`font-mono font-bold ${selSwitches > 0 ? "text-amber-400" : "text-emerald-400"}`}>
                            {selSwitches} / {form.maxViolations || 3}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#111827] border border-[#263247] space-y-1 col-span-2 sm:col-span-1">
                          <span className="text-[10px] text-[#64748B] block">
                            {language === "fr" ? "Protection Presse-papier" : "Clipboard Lock"}
                          </span>
                          <span className="font-semibold text-signal-cyan text-[11px]">
                            {form.blockCopyPaste ? (language === "fr" ? "Anti-ChatGPT Actif" : "Active") : (language === "fr" ? "Désactivé" : "Disabled")}
                          </span>
                        </div>
                      </div>

                      {/* Detailed Infractions Log if available */}
                      {violationsList.length > 0 && (
                        <div className="pt-2 border-t border-[#1E293B] space-y-2">
                          <span className="text-[10px] uppercase font-bold text-[#64748B] tracking-wider block">
                            {language === "fr" ? "Journal des incidents horodatés :" : "Incident Log:"}
                          </span>
                          <div className="space-y-1.5 max-h-32 overflow-y-auto">
                            {violationsList.map((v: any, vIdx: number) => (
                              <div
                                key={vIdx}
                                className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#111827] text-[11px] border border-[#263247]"
                              >
                                <span className="text-rose-400 font-medium truncate">
                                  {v.message || v.type}
                                </span>
                                <span className="text-[#64748B] font-mono text-[10px] shrink-0">
                                  {v.timestamp ? new Date(v.timestamp).toLocaleTimeString() : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {fields.map((field, idx) => {
                  const subData = getSubData(selectedSubmission);
                  const val = subData[field.id];
                  const hasVal = val !== undefined && val !== null && val !== "" && (!Array.isArray(val) || val.length > 0);

                  // SECTION SEPARATOR
                  if (field.type === "section") {
                    return (
                      <div
                        key={`${field.id}-${idx}`}
                        className="pt-4 pb-2 border-b border-[#263247] space-y-0.5"
                      >
                        <h4 className="text-sm font-heading font-bold text-signal-cyan">
                          {field.label}
                        </h4>
                        {field.placeholder && (
                          <p className="text-xs text-[#64748B]">{field.placeholder}</p>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={`${field.id}-${idx}`}
                      className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2 hover:border-[#334155] transition-colors"
                    >
                      {/* Question Label and Badge */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-5 h-5 rounded-md bg-[#151C2B] text-[10px] font-mono text-[#64748B] flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#F5F7FA] truncate">
                            {field.label}
                          </span>
                        </div>
                        <span className="text-[10px] uppercase font-semibold text-[#64748B] bg-[#0D1320] px-2 py-0.5 rounded border border-[#263247] shrink-0 font-mono">
                          {field.type}
                        </span>
                      </div>

                      {/* Response Rendering by Field Type */}
                      <div className="pt-1">
                        {!hasVal ? (
                          <span className="text-xs text-[#64748B] italic">
                            {language === "fr" ? "Aucune réponse fournie" : "No response provided"}
                          </span>
                        ) : field.type === "rating" ? (
                          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D1320] border border-[#263247]">
                            <div className="flex items-center gap-1 text-amber-400">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-5 h-5 ${
                                    s <= Number(val || 0)
                                      ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]"
                                      : "text-[#334155]"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs font-heading font-bold text-amber-400">
                              {Number(val || 0)} / 5
                            </span>
                          </div>
                        ) : field.type === "opinion_scale" ? (
                          <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-[#F5F7FA]">
                                Score NPS : {val} / 10
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                                  Number(val || 0) >= 9
                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                    : Number(val || 0) >= 7
                                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                }`}
                              >
                                {Number(val || 0) >= 9
                                  ? (language === "fr" ? "Promoteur" : "Promoter")
                                  : Number(val || 0) >= 7
                                  ? (language === "fr" ? "Passif" : "Passive")
                                  : (language === "fr" ? "Détracteur" : "Detractor")}
                              </span>
                            </div>
                            <div className="grid grid-cols-11 gap-1">
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <div
                                  key={num}
                                  className={`h-7 rounded text-[10px] font-mono flex items-center justify-center ${
                                    num === Number(val)
                                      ? "bg-neon-lime text-obsidian font-bold shadow-[0_0_10px_rgba(199,255,0,0.3)]"
                                      : "bg-[#151C2B] text-[#64748B]"
                                  }`}
                                >
                                  {num}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : field.type === "yes_no" ? (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold">
                            {val === "Oui" || val === true || val === "Yes" ? (
                              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                                <Check className="w-4 h-4 stroke-[3]" />
                                <span>{language === "fr" ? "Oui" : "Yes"}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-rose-400">
                                <X className="w-4 h-4 stroke-[3]" />
                                <span>{language === "fr" ? "Non" : "No"}</span>
                              </span>
                            )}
                          </div>
                        ) : field.type === "signature" ? (
                          <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] space-y-2">
                            <div className="bg-[#05080E] rounded-lg p-2 border border-[#1B2535] flex items-center justify-center overflow-hidden">
                              {typeof val === "string" && val.startsWith("data:image") ? (
                                <img
                                  src={val}
                                  alt="Signature"
                                  className="max-h-28 object-contain filter invert dark:invert-0"
                                />
                              ) : (
                                <span className="text-xs text-[#94A3B8] font-mono py-4">
                                  {String(val)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center justify-between text-[10px] text-[#64748B]">
                              <span className="inline-flex items-center gap-1">
                                <PenTool className="w-3 h-3 text-pink-400" />
                                <span>{language === "fr" ? "Signature électronique vérifiée" : "Verified digital signature"}</span>
                              </span>
                            </div>
                          </div>
                        ) : field.type === "checkbox" && Array.isArray(val) ? (
                          <div className="flex flex-wrap gap-1.5">
                            {val.map((item, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-1 rounded-lg bg-[#0D1320] border border-neon-lime/30 text-neon-lime text-xs font-medium"
                              >
                                ✓ {String(item)}
                              </span>
                            ))}
                          </div>
                        ) : field.type === "radio" || field.type === "select" ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] border border-[#263247] text-xs font-semibold text-[#F5F7FA]">
                            <span className="w-2 h-2 rounded-full bg-neon-lime" />
                            <span>{String(val)}</span>
                          </span>
                        ) : field.type === "email" ? (
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247]">
                            <a
                              href={`mailto:${val}`}
                              className="text-xs font-mono text-neon-lime hover:underline truncate"
                            >
                              {String(val)}
                            </a>
                            <a
                              href={`mailto:${val}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#151C2B] hover:bg-[#1B2535] text-[11px] text-[#F5F7FA] transition-colors shrink-0 ml-2"
                            >
                              <Mail className="w-3 h-3" />
                              <span>{language === "fr" ? "Écrire" : "Email"}</span>
                            </a>
                          </div>
                        ) : field.type === "phone" ? (
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247]">
                            <a
                              href={`tel:${val}`}
                              className="text-xs font-mono text-signal-cyan hover:underline truncate"
                            >
                              {String(val)}
                            </a>
                            <div className="flex items-center gap-1.5 shrink-0 ml-2">
                              <a
                                href={`https://wa.me/${String(val).replace(/[^0-9]/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                              >
                                WhatsApp
                              </a>
                              <a
                                href={`tel:${val}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#151C2B] hover:bg-[#1B2535] text-[11px] text-[#F5F7FA] transition-colors"
                              >
                                <Phone className="w-3 h-3" />
                                <span>{language === "fr" ? "Appeler" : "Call"}</span>
                              </a>
                            </div>
                          </div>
                        ) : field.type === "url" ? (
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247]">
                            <a
                              href={String(val).startsWith("http") ? String(val) : `https://${val}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-signal-cyan hover:underline truncate font-mono"
                            >
                              {String(val)}
                            </a>
                            <ExternalLink className="w-3.5 h-3.5 text-signal-cyan shrink-0 ml-2" />
                          </div>
                        ) : field.type === "audio" || (typeof val === "object" && val?.type === "audio") || (typeof val === "string" && (val.includes(".webm") || val.includes(".mp3") || val.includes(".wav") || val.includes(".m4a") || val.includes(".ogg") || val.includes("forms/audio"))) ? (
                          <div className="p-3.5 rounded-xl bg-[#0D1320] border border-rose-500/30 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-rose-400">
                                <Volume2 className="w-4 h-4 animate-pulse" />
                                <span className="text-xs font-semibold text-[#F5F7FA]">
                                  {typeof val === "object" ? val.name || (language === "fr" ? "Enregistrement audio" : "Audio recording") : (language === "fr" ? "Enregistrement audio" : "Audio recording")}
                                </span>
                              </div>
                              {typeof val === "object" && val?.size && (
                                <span className="text-[10px] text-[#64748B] font-mono">
                                  {(val.size / (1024 * 1024)).toFixed(2)} Mo
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <audio
                                controls
                                src={typeof val === "object" ? val.url : String(val)}
                                className="w-full h-9 rounded-lg"
                              />
                              <a
                                href={typeof val === "object" ? val.url : String(val)}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="p-2 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-rose-400 hover:text-rose-300 transition-colors shrink-0"
                                title={language === "fr" ? "Télécharger l'audio" : "Download audio"}
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        ) : field.type === "file" ? (
                          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0D1320] border border-[#263247]">
                            <FileText className="w-4 h-4 text-neon-lime shrink-0" />
                            <span className="text-xs text-[#F5F7FA] font-mono truncate">
                              {String(val)}
                            </span>
                          </div>
                        ) : field.type === "textarea" ? (
                          <div className="p-3.5 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] whitespace-pre-wrap leading-relaxed">
                            {String(val)}
                          </div>
                        ) : (
                          <div className="text-xs text-[#F5F7FA] font-medium py-1">
                            {String(val)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer - Tech Metadata */}
              <div className="p-4 border-t border-[#1B2535] bg-[#0A0E17] text-[11px] text-[#64748B] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span>
                    IP :{" "}
                    <strong className="text-[#94A3B8] font-mono">
                      {formatIp(selectedSubmission.ipAddress)}
                    </strong>
                  </span>
                  <span>•</span>
                  <span className="truncate max-w-[220px]" title={selectedSubmission.userAgent || ""}>
                    {selectedSubmission.userAgent || "Web Client"}
                  </span>
                </div>

                <div className="font-mono text-[10px] text-[#64748B]">
                  ID: {selectedSubmission.id ? `${selectedSubmission.id.slice(0, 8)}...` : "—"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
