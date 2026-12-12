"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Link2,
  ExternalLink,
  Copy,
  CheckCircle2,
  BarChart3,
  Calendar,
  MousePointerClick,
  Smartphone,
  Globe2,
  Compass,
  Trash2,
  Loader2,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  Lock,
  Eye,
  EyeOff,
  Edit3,
  X,
} from "lucide-react";
import { linksApi, LinkDetailResponse } from "@/lib/linksApi";
import { useDashboard } from "@/lib/DashboardContext";
import { useLanguage } from "@/lib/LanguageContext";

export default function LinkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const linkId = params.id as string;
  const { showToast } = useDashboard();
  const { dt, language } = useLanguage();

  const [data, setData] = useState<LinkDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editOriginalUrl, setEditOriginalUrl] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [editIsActive, setEditIsActive] = useState(true);
  const [editExpiresAt, setEditExpiresAt] = useState("");
  const [editMaxClicks, setEditMaxClicks] = useState("");
  const [enablePasswordProtection, setEnablePasswordProtection] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleOpenEdit = () => {
    if (!data) return;
    setEditTitle(data.link.title || "");
    setEditOriginalUrl(data.link.originalUrl);
    setEditSlug(data.link.slug);
    setEditIsActive(data.link.isActive);
    setEditExpiresAt(data.link.expiresAt ? new Date(data.link.expiresAt).toISOString().split("T")[0] : "");
    setEditMaxClicks(data.link.maxClicks ? String(data.link.maxClicks) : "");
    setEnablePasswordProtection(Boolean(data.link.hasPassword));
    setNewPassword("");
    setShowPasswordInput(false);
    setIsEditing(true);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;

    let passwordPayload: string | undefined = undefined;
    if (!enablePasswordProtection && data.link.hasPassword) {
      passwordPayload = "";
    } else if (enablePasswordProtection && newPassword.trim()) {
      passwordPayload = newPassword.trim();
    }

    setIsSavingEdit(true);
    try {
      const updated = await linksApi.update(linkId, {
        title: editTitle.trim(),
        originalUrl: editOriginalUrl.trim(),
        slug: editSlug.trim(),
        isActive: editIsActive,
        expiresAt: editExpiresAt ? new Date(editExpiresAt).toISOString() : null,
        maxClicks: editMaxClicks ? parseInt(editMaxClicks, 10) : null,
        password: passwordPayload,
      });

      const updatedHasPassword = enablePasswordProtection
        ? (newPassword.trim() ? true : data.link.hasPassword)
        : false;

      setData((prev) =>
        prev
          ? {
              ...prev,
              link: {
                ...prev.link,
                ...updated,
                title: editTitle.trim(),
                originalUrl: editOriginalUrl.trim(),
                slug: editSlug.trim(),
                isActive: editIsActive,
                hasPassword: updatedHasPassword,
              },
            }
          : null
      );
      showToast(dt.links.saveSuccess, "success");
      setIsEditing(false);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(err.message || dt.common.error, "error");
    } finally {
      setIsSavingEdit(false);
    }
  };

  useEffect(() => {
    async function loadLink() {
      try {
        setLoading(true);
        const res = await linksApi.getOne(linkId);
        setData(res);
      } catch (rawError) {
   const err = asCaughtError(rawError);
        setError(err?.message || (language === "fr" ? "Impossible de charger les statistiques du lien." : "Unable to load link analytics."));
      } finally {
        setLoading(false);
      }
    }
    if (linkId) {
      loadLink();
    }
  }, [linkId, language]);

  const handleCopy = () => {
    if (!data) return;
    navigator.clipboard.writeText(data.link.shortUrl);
    setCopied(true);
    showToast(dt.common.copied, "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!confirm(dt.common.deleteConfirm)) return;
    try {
      await linksApi.delete(linkId);
      showToast(dt.links.deleteSuccess, "success");
      router.push("/app/links");
    } catch {
      showToast(dt.common.error, "error");
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime mb-3" />
        <p className="text-xs text-[#94A3B8]">{dt.common.loading}</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
          {language === "fr" ? "Lien introuvable" : "Link not found"}
        </h2>
        <p className="text-xs text-[#94A3B8]">{error || (language === "fr" ? "Ce lien n'existe pas ou a été supprimé." : "This link does not exist or has been deleted.")}</p>
        <Link
          href="/app/links"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {language === "fr" ? "Retour aux liens" : "Back to links"}
        </Link>
      </div>
    );
  }

  const { link, stats } = data;
  const maxClickDay = Math.max(...stats.clicksOverTime.map((d) => d.clicks), 1);

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div className="flex items-center gap-3">
          <Link
            href="/app/links"
            className="p-2 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
              {link.title || (language === "fr" ? "Lien sans titre" : "Untitled link")}
            </h1>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {dt.common.created} {new Date(link.createdAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenEdit}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{dt.common.edit}</span>
          </button>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:border-neon-lime/40 transition-colors cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{dt.common.copy}</span>
          </button>
          <button
            onClick={handleDelete}
            className="p-2 rounded-xl bg-[#111827] border border-[#263247] text-[#64748B] hover:text-red-400 hover:border-red-500/30 transition-colors cursor-pointer"
            title={dt.common.delete}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Link Details Card */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
              {language === "fr" ? "Lien Court Actif" : "Active Short Link"}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-mono text-base font-bold text-neon-lime">
                {link.shortUrl}
              </span>
              <a
                href={link.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
              {dt.links.detailDestination}
            </span>
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:underline flex items-center gap-1.5 mt-1.5 truncate"
            >
              <span className="truncate">{link.originalUrl}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1B2535] flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[#94A3B8]">{dt.common.status} :</span>
            <span className="font-semibold text-[#F5F7FA]">
              {link.isActive ? (language === "fr" ? "Actif & Redirection < 200ms" : "Active & Redirect < 200ms") : dt.common.paused}
            </span>
          </div>

          {link.expiresAt && (
            <div className="flex items-center gap-1.5 text-[#64748B]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{dt.links.expiresOn(new Date(link.expiresAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US"))}</span>
            </div>
          )}

          {link.maxClicks && (
            <div className="flex items-center gap-1.5 text-[#64748B]">
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>{language === "fr" ? `Limite : ${link.clicks} / ${link.maxClicks} clics` : `Limit: ${link.clicks} / ${link.maxClicks} clicks`}</span>
            </div>
          )}

          {link.hasPassword && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-medium text-[11px]">
              <Lock className="w-3.5 h-3.5" />
              <span>{dt.links.passwordProtection}</span>
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8] font-medium">{dt.links.detailClicksTotal}</span>
            <div className="w-8 h-8 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-heading font-extrabold text-[#F5F7FA]">
            {stats.totalClicks.toLocaleString()}
          </p>
          <span className="inline-flex items-center gap-1 mt-1 text-[11px] text-emerald-400">
            <TrendingUp className="w-3 h-3" /> {language === "fr" ? "Suivi en direct" : "Live tracking"}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8] font-medium">{language === "fr" ? "Top Source" : "Top Referrer"}</span>
            <div className="w-8 h-8 rounded-lg bg-signal-cyan/10 border border-signal-cyan/20 flex items-center justify-center text-signal-cyan">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-xl font-heading font-bold text-[#F5F7FA] truncate">
            {stats.topReferrers[0]?.name || (language === "fr" ? "Direct / Aucun" : "Direct / None")}
          </p>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {stats.topReferrers[0]?.percentage || 0}% {language === "fr" ? "du trafic total" : "of total traffic"}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8] font-medium">{language === "fr" ? "Appareil Majeur" : "Top Device"}</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Smartphone className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-xl font-heading font-bold text-[#F5F7FA]">
            {stats.devices[0]?.name || "Mobile"}
          </p>
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {stats.devices[0]?.percentage || 0}% {language === "fr" ? "des utilisateurs" : "of users"}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1320] border border-[#263247]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8] font-medium">{language === "fr" ? "Zone Principale" : "Top Location"}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Globe2 className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-xl font-heading font-bold text-[#F5F7FA]">
            {stats.countries[0]?.name || (language === "fr" ? "Bénin" : "Benin")}
          </p>
          <span className="text-[11px] text-[#64748B] mt-1 block">{language === "fr" ? "Trafic majoritaire" : "Majority traffic"}</span>
        </div>
      </div>

      {/* Interactive Activity Chart (7 Days) */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              {language === "fr" ? "Évolution des clics (7 derniers jours)" : "Clicks Overview (Last 7 days)"}
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">{language === "fr" ? "Activité quotidienne enregistrée" : "Daily recorded activity"}</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#111827] text-neon-lime border border-[#263247]">
            {stats.totalClicks} {dt.links.clicks}
          </span>
        </div>

        {/* Bar Chart Visualization */}
        <div className="h-44 pt-6 flex items-end justify-between gap-2 sm:gap-4 border-b border-[#1B2535] pb-2">
          {stats.clicksOverTime.map((d, index) => {
            const heightPercent = Math.max(Math.round((d.clicks / maxClickDay) * 100), 8);
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div className="text-[10px] text-neon-lime opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                  {d.clicks}
                </div>
                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full max-w-[42px] rounded-t-lg bg-gradient-to-t from-[#2F6FFF] to-signal-cyan group-hover:brightness-125 transition-all shadow-[0_0_12px_rgba(47,111,255,0.3)]"
                />
                <span className="text-[10px] font-mono text-[#64748B] truncate max-w-full">
                  {d.date.slice(5)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Distribution Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Top Referrers */}
        <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-3">
          <h4 className="font-heading font-semibold text-xs text-[#F5F7FA] uppercase tracking-wider flex items-center gap-2">
            <Compass className="w-4 h-4 text-neon-lime" /> {dt.analytics.referrersTitle}
          </h4>
          <div className="space-y-2.5 pt-1">
            {stats.topReferrers.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "Aucune source enregistrée pour le moment." : "No referrers recorded yet."}</p>
            ) : (
              stats.topReferrers.slice(0, 5).map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F5F7FA] truncate font-medium">{item.name}</span>
                    <span className="text-[#94A3B8] font-mono">{item.count} {dt.links.clicks} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                    <div
                      style={{ width: `${item.percentage}%` }}
                      className="h-full bg-neon-lime rounded-full"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Devices Breakdown */}
        <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-3">
          <h4 className="font-heading font-semibold text-xs text-[#F5F7FA] uppercase tracking-wider flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-signal-cyan" /> {dt.links.devices}
          </h4>
          <div className="space-y-2.5 pt-1">
            {stats.devices.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "En attente de visites..." : "Awaiting visits..."}</p>
            ) : (
              stats.devices.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F5F7FA] font-medium">{item.name}</span>
                    <span className="text-[#94A3B8] font-mono">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                    <div
                      style={{ width: `${item.percentage}%` }}
                      className="h-full bg-signal-cyan rounded-full"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Browsers Breakdown */}
        <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-3">
          <h4 className="font-heading font-semibold text-xs text-[#F5F7FA] uppercase tracking-wider flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-[#8B5CF6]" /> {dt.links.browsers}
          </h4>
          <div className="space-y-2.5 pt-1">
            {stats.browsers.length === 0 ? (
              <p className="text-xs text-[#64748B]">{language === "fr" ? "En attente de visites..." : "Awaiting visits..."}</p>
            ) : (
              stats.browsers.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F5F7FA] font-medium">{item.name}</span>
                    <span className="text-[#94A3B8] font-mono">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#111827] overflow-hidden">
                    <div
                      style={{ width: `${item.percentage}%` }}
                      className="h-full bg-[#8B5CF6] rounded-full"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Detailed Clicks Log Table */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden space-y-3 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h4 className="font-heading font-bold text-sm sm:text-base text-[#F5F7FA] flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 text-neon-lime" />
              {language === "fr" ? "Journal détaillé des clics" : "Detailed Clicks Log"}
            </h4>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {language === "fr" ? "Historique individuel des visites enregistrées avec horodatage, appareil et source." : "Individual visitor history recorded with timestamp, device, and referrer."}
            </p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#111827] border border-[#263247] text-[#94A3B8] self-start sm:self-auto">
            {stats.recentActivity.length} {language === "fr" ? "dernier(s) clic(s)" : "recent click(s)"}
          </span>
        </div>

        {stats.recentActivity.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#1B2535] rounded-2xl">
            <p className="text-xs text-[#64748B]">{language === "fr" ? "Aucun clic enregistré pour le moment." : "No clicks recorded yet."}</p>
            <p className="text-[11px] text-[#94A3B8] mt-1">{language === "fr" ? "Partagez votre lien pour voir les visites apparaître en direct." : "Share your link to see visits appear live."}</p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 sm:mx-0">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2535] bg-[#111827]/40 text-[#64748B] font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">{language === "fr" ? "Date & Heure" : "Date & Time"}</th>
                  <th className="py-3 px-4 font-semibold">{language === "fr" ? "Source (Référent)" : "Referrer Source"}</th>
                  <th className="py-3 px-4 font-semibold">{language === "fr" ? "Appareil & OS" : "Device & OS"}</th>
                  <th className="py-3 px-4 font-semibold">{dt.links.browsers}</th>
                  <th className="py-3 px-4 font-semibold">{dt.links.locations}</th>
                  <th className="py-3 px-4 font-semibold font-mono text-right">{language === "fr" ? "Adresse IP" : "IP Address"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {stats.recentActivity.map((click) => {
                  const dateObj = new Date(click.createdAt);
                  const formattedDate = dateObj.toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });
                  const formattedTime = dateObj.toLocaleTimeString(language === "fr" ? "fr-FR" : "en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  });

                  return (
                    <tr
                      key={click.id}
                      className="hover:bg-[#111827]/60 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono text-[#F5F7FA]">
                        <span>{formattedDate}</span>
                        <span className="text-[10px] text-[#64748B] ml-1.5">{formattedTime}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#111827] border border-[#263247] font-medium text-[#F5F7FA]">
                          <Compass className="w-3 h-3 text-neon-lime" />
                          {click.referrer || (language === "fr" ? "Direct / Aucun" : "Direct / None")}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-[#94A3B8]">
                        <span className="font-medium text-[#F5F7FA]">{click.device || "Mobile"}</span>
                        <span className="text-[10px] text-[#64748B] ml-1.5">({click.os || (language === "fr" ? "Autre" : "Other")})</span>
                      </td>

                      <td className="py-3.5 px-4 text-[#94A3B8]">
                        {click.browser || "Chrome"}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {click.country || (language === "fr" ? "Bénin" : "Benin")}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <span className="font-mono text-xs text-signal-cyan bg-[#111827] px-2.5 py-1 rounded-md border border-[#263247]">
                          {click.ipAddress || "127.0.0.1"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Link Modal */}
      {isEditing && (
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
                onClick={() => setIsEditing(false)}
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
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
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
                  value={editOriginalUrl}
                  onChange={(e) => setEditOriginalUrl(e.target.value)}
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
                    value={editSlug}
                    onChange={(e) => setEditSlug(e.target.value)}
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
                    value={editExpiresAt}
                    onChange={(e) => setEditExpiresAt(e.target.value)}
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
                    value={editMaxClicks}
                    onChange={(e) => setEditMaxClicks(e.target.value)}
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
                        {data.link.hasPassword && (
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
                      {data.link.hasPassword
                        ? dt.links.passwordHint
                        : (language === "fr" ? "Définir le mot de passe secret *" : "Set secret password *")}
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswordInput ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder={
                          data.link.hasPassword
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
                    {data.link.hasPassword && (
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
                    checked={editIsActive}
                    onChange={(e) => setEditIsActive(e.target.checked)}
                    className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
                  />
                  <span>{language === "fr" ? "Lien actif (décocher pour mettre en pause la redirection)" : "Active link (uncheck to pause redirection)"}</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#1B2535]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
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
