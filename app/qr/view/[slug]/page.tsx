"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Wifi,
  FileText,
  Copy,
  CheckCircle2,
  Download,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  Loader2,
  AlertCircle,
  Share2,
  MessageCircle,
  MessageSquare,
  Eye,
  EyeOff,
  UserCheck,
  Sparkles,
  Info,
  Check,
  Lock,
} from "lucide-react";
import { qrCodesApi } from "@/lib/qrCodesApi";

interface PublicQrData {
  id: string;
  title: string;
  slug: string;
  type: "URL" | "TEXT" | "WIFI" | "VCARD" | "EMAIL" | "PHONE" | "SMS" | "WHATSAPP" | string;
  content: string;
  destinationUrl: string | null;
  foreground: string;
  background: string;
  logoUrl?: string | null;
  createdAt?: string;
  hasPassword?: boolean;
  isProtected?: boolean;
  workspace?: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    brandColor: string | null;
    hideBranding: boolean;
    footerText: string | null;
  } | null;
}

export default function QrPublicViewPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [data, setData] = useState<PublicQrData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Password Unlock state
  const [unlockPassword, setUnlockPassword] = useState("");
  const [showUnlockPassword, setShowUnlockPassword] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://blipzy-api.onrender.com/api/v1";
        const res = await fetch(`${apiUrl}/qr-codes/public/${slug}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error("Ce QR Code est introuvable ou a été désactivé.");
        }
        const json = await res.json();
        // Unpack NestJS standard response wrapper: { success: true, statusCode: 200, data: { ... } }
        const qr = json?.data?.qr || json?.data || json?.qr || json;
        if (!qr || (!qr.id && !qr.type && !qr.content)) {
          throw new Error("Impossible de charger les données de ce QR Code.");
        }

        const effectiveLogo = qr?.logoUrl || qr?.workspace?.logoUrl;
        if (effectiveLogo) {
          qr.logoUrl = effectiveLogo;
        }
        if (qr?.workspace?.brandColor && typeof document !== "undefined") {
          document.documentElement.style.setProperty("--workspace-accent", qr.workspace.brandColor);
          document.documentElement.style.setProperty("--color-neon-lime", qr.workspace.brandColor);
          document.documentElement.style.setProperty("--workspace-accent-hover", qr.workspace.brandColor);
        }

        setData(qr);
      } catch (rawError) {
   const err = asCaughtError(rawError);
        setError(err?.message || "Erreur de chargement du QR code.");
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadData();
    }
  }, [slug]);

  const copyToClipboard = (text: string, key = "default") => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleShare = async (title: string, text: string, url: string) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // Fallback to copy URL
      }
    }
    copyToClipboard(url, "share");
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockPassword.trim()) {
      setUnlockError("Veuillez saisir le mot de passe.");
      return;
    }

    try {
      setIsUnlocking(true);
      setUnlockError(null);
      const unlocked = await qrCodesApi.verifyPassword<PublicQrData>(slug, unlockPassword.trim());
      setData(unlocked);
      setCopiedKey("unlocked");
      setTimeout(() => setCopiedKey(null), 2500);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setUnlockError(err?.message || "Mot de passe incorrect.");
    } finally {
      setIsUnlocking(false);
    }
  };

  // --- ROBUST PARSERS ---

  // 1. Wi-Fi
  const parseWifi = (raw: string) => {
    if (!raw) return { ssid: "Réseau Inconnu", password: "", encryption: "WPA", hidden: false };
    const ssidMatch = raw.match(/S:([^;]+)/i);
    const passMatch = raw.match(/P:([^;]*)/i);
    const encMatch = raw.match(/T:([^;]+)/i);
    const hiddenMatch = raw.match(/H:([^;]+)/i);
    return {
      ssid: ssidMatch ? ssidMatch[1] : "Réseau Wi-Fi",
      password: passMatch ? passMatch[1] : "",
      encryption: encMatch ? encMatch[1] : "WPA",
      hidden: hiddenMatch ? hiddenMatch[1].toLowerCase() === "true" : false,
    };
  };

  // 2. vCard
  const parseVcard = (raw: string) => {
    if (!raw) return { fullName: "Contact", org: "", title: "", phone: "", email: "", website: "" };
    const fnMatch = raw.match(/FN:([^\n\r]+)/i);
    const nMatch = raw.match(/N:([^\n\r]+)/i);
    const orgMatch = raw.match(/ORG:([^\n\r]+)/i);
    const titleMatch = raw.match(/TITLE:([^\n\r]+)/i);
    const telMatch = raw.match(/TEL[^:]*:([^\n\r]+)/i);
    const emailMatch = raw.match(/EMAIL[^:]*:([^\n\r]+)/i);
    const urlMatch = raw.match(/URL[^:]*:([^\n\r]+)/i);

    let fullName = fnMatch ? fnMatch[1].trim() : "";
    if (!fullName && nMatch) {
      const parts = nMatch[1].split(";").filter(Boolean);
      fullName = parts.reverse().join(" ").trim();
    }
    if (!fullName) fullName = "Contact";

    return {
      fullName,
      org: orgMatch ? orgMatch[1].trim() : "",
      title: titleMatch ? titleMatch[1].trim() : "",
      phone: telMatch ? telMatch[1].trim() : "",
      email: emailMatch ? emailMatch[1].trim() : "",
      website: urlMatch ? urlMatch[1].trim() : "",
    };
  };

  // 3. WhatsApp
  const parseWhatsApp = (raw: string) => {
    if (!raw) return { phone: "", message: "", waUrl: "https://wa.me" };
    try {
      if (raw.startsWith("http")) {
        const urlObj = new URL(raw);
        const phone = urlObj.pathname.replace(/^\//, "").replace(/[^0-9]/g, "");
        const message = urlObj.searchParams.get("text") || "";
        return {
          phone,
          message,
          waUrl: raw,
        };
      }
    } catch {
      // Fallback
    }
    const clean = raw.replace(/[^0-9]/g, "");
    return {
      phone: clean,
      message: "",
      waUrl: `https://wa.me/${clean}`,
    };
  };

  // 4. Email
  const parseEmail = (raw: string) => {
    let email = "";
    let subject = "";
    let body = "";

    if (!raw) return { email: "", subject: "", body: "", mailtoUrl: "mailto:" };

    if (raw.toLowerCase().startsWith("mailto:")) {
      const parts = raw.substring(7).split("?");
      email = parts[0] || "";
      if (parts[1]) {
        const params = new URLSearchParams(parts[1]);
        subject = params.get("subject") || "";
        body = params.get("body") || "";
      }
    } else {
      email = raw.trim();
    }

    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const query = params.toString();

    return {
      email,
      subject,
      body,
      mailtoUrl: `mailto:${email}${query ? `?${query}` : ""}`,
    };
  };

  // 5. Phone
  const parsePhone = (raw: string) => {
    if (!raw) return { phone: "", telUrl: "tel:" };
    const phone = raw.replace(/^tel:/i, "").trim();
    return {
      phone,
      telUrl: `tel:${phone}`,
    };
  };

  // 6. SMS
  const parseSms = (raw: string) => {
    let phone = "";
    let message = "";

    if (!raw) return { phone: "", message: "", smsUrl: "sms:" };

    if (raw.toLowerCase().startsWith("smsto:")) {
      const parts = raw.substring(6).split(":");
      phone = parts[0] || "";
      message = parts.slice(1).join(":") || "";
    } else if (raw.toLowerCase().startsWith("sms:")) {
      const parts = raw.substring(4).split("?");
      phone = parts[0] || "";
      if (parts[1]) {
        const params = new URLSearchParams(parts[1]);
        message = params.get("body") || "";
      }
    } else {
      phone = raw.trim();
    }

    return {
      phone,
      message,
      smsUrl: `sms:${phone}${message ? `?body=${encodeURIComponent(message)}` : ""}`,
    };
  };

  // 7. URL
  const parseUrl = (dest: string | null, raw: string) => {
    const target = (dest || raw || "").trim();
    const finalUrl = target.startsWith("http") ? target : `https://${target}`;
    let hostname = "";
    try {
      hostname = new URL(finalUrl).hostname;
    } catch {
      hostname = finalUrl;
    }
    return {
      url: finalUrl,
      hostname,
    };
  };

  const handleDownloadVcard = () => {
    if (!data) return;
    const blob = new Blob([data.content], { type: "text/vcard;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.title || "contact").toLowerCase().replace(/[^a-z0-9]/g, "-")}.vcf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080B12] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-neon-lime mx-auto" />
          <p className="text-xs text-[#94A3B8]">Chargement du contenu...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#080B12] flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4 shadow-2xl">
          <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
          <h1 className="text-lg font-heading font-bold text-[#F5F7FA]">Contenu inaccessible</h1>
          <p className="text-xs text-[#94A3B8]">{error || "Ce QR Code n'est plus disponible ou a été désactivé."}</p>
        </div>
      </div>
    );
  }

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const qrType = (data.type || "TEXT").toUpperCase();

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* Toast Feedback */}
      {copiedKey && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#111827] text-neon-lime border border-neon-lime/40 px-4 py-2 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-4 h-4" />
          <span>{copiedKey === "unlocked" ? "Contenu déverrouillé !" : "Copié dans le presse-papiers !"}</span>
        </div>
      )}

      <div className="max-w-md w-full mx-auto my-auto space-y-6 pt-2 pb-6">
        {/* Brand Top Header */}
        <div className="text-center space-y-2">
          {data.logoUrl || data.workspace?.logoUrl ? (
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0D1320] border border-[#263247] p-2 flex items-center justify-center shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.logoUrl || data.workspace?.logoUrl || ""}
                alt={data.workspace?.name || "Logo"}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          ) : !data.workspace?.hideBranding ? (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-lime/10 border border-neon-lime/20 text-neon-lime text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{data.workspace?.name || "Propulsé par Blipzy"}</span>
            </div>
          ) : null}
          <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
            {data.title || data.workspace?.name || "QR Code Blipzy"}
          </h1>
        </div>

        {/* Content Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl space-y-6">

          {/* ==================== 0. PASSWORD PROTECTED SCREEN ==================== */}
          {data.isProtected ? (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto shadow-lg">
                <Lock className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">Contenu protégé</h2>
                <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  Ce QR Code est sécurisé par un mot de passe. Veuillez le saisir pour afficher son contenu.
                </p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4 text-left">
                <div>
                  <label className="block text-[11px] font-semibold text-[#94A3B8] mb-1.5 uppercase tracking-wider">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showUnlockPassword ? "text" : "password"}
                      value={unlockPassword}
                      onChange={(e) => setUnlockPassword(e.target.value)}
                      placeholder="Entrez le mot de passe"
                      autoFocus
                      className="w-full px-4 py-3 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime pr-10 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowUnlockPassword(!showUnlockPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] cursor-pointer"
                    >
                      {showUnlockPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {unlockError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2 animate-in fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{unlockError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isUnlocking}
                  className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isUnlocking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Vérification...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Déverrouiller le contenu</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <>
              {/* ==================== 1. WIFI ==================== */}
              {qrType === "WIFI" && (() => {
                const wifi = parseWifi(data.content);
                return (
                  <div className="space-y-5 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <Wifi className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Nom du réseau Wi-Fi</div>
                      <div className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">{wifi.ssid}</div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mt-2 rounded-full bg-[#111827] border border-[#263247] text-[10px] text-[#64748B] font-mono">
                        <span>Sécurité : {wifi.encryption}</span>
                        {wifi.hidden && <span>• Réseau masqué</span>}
                      </div>
                    </div>

                    {wifi.password ? (
                      <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3 text-left">
                        <div className="flex items-center justify-between text-[10px] uppercase font-semibold text-[#64748B]">
                          <span>Mot de passe</span>
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-xs text-[#94A3B8] hover:text-[#F5F7FA] flex items-center gap-1 cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                            <span>{showPassword ? "Masquer" : "Afficher"}</span>
                          </button>
                        </div>

                        <div className="font-mono text-base text-neon-lime font-bold tracking-wider select-all break-all">
                          {showPassword ? wifi.password : "••••••••••••"}
                        </div>

                        <button
                          onClick={() => copyToClipboard(wifi.password, "wifi-pass")}
                          className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(199,255,0,0.15)] cursor-pointer"
                        >
                          {copiedKey === "wifi-pass" ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          <span>{copiedKey === "wifi-pass" ? "Mot de passe copié !" : "Copier le mot de passe"}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                        Réseau ouvert — aucun mot de passe requis
                      </div>
                    )}

                    {/* Guide instructions */}
                    <div className="p-4 rounded-2xl bg-[#090D16] border border-[#1E293B] text-left text-xs space-y-2">
                      <div className="font-semibold text-[#F5F7FA] flex items-center gap-1.5 text-[11px]">
                        <Info className="w-3.5 h-3.5 text-neon-lime" /> Comment se connecter ?
                      </div>
                      <ol className="list-decimal list-inside text-[11px] text-[#94A3B8] space-y-1">
                        <li>Copiez le mot de passe ci-dessus</li>
                        <li>Ouvrez les réglages Wi-Fi de votre téléphone</li>
                        <li>Sélectionnez le réseau <strong className="text-[#F5F7FA]">{wifi.ssid}</strong> et collez le mot de passe</li>
                      </ol>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 2. VCARD ==================== */}
              {qrType === "VCARD" && (() => {
                const card = parseVcard(data.content);
                return (
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-neon-lime to-blue-500 text-obsidian flex items-center justify-center mx-auto text-2xl font-bold font-heading shadow-xl">
                        {card.fullName.charAt(0) || "C"}
                      </div>
                      <h2 className="text-xl font-heading font-bold text-[#F5F7FA]">{card.fullName}</h2>
                      {(card.title || card.org) && (
                        <p className="text-xs text-[#94A3B8]">
                          {card.title} {card.title && card.org ? "•" : ""} {card.org}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2.5 text-xs">
                      {card.phone && (
                        <a
                          href={`tel:${card.phone}`}
                          className="p-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-[#F5F7FA] flex items-center justify-between transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Phone className="w-4 h-4 text-neon-lime" />
                            <span className="font-mono">{card.phone}</span>
                          </div>
                          <span className="text-[10px] text-neon-lime font-semibold">Appeler</span>
                        </a>
                      )}

                      {card.email && (
                        <a
                          href={`mailto:${card.email}`}
                          className="p-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-[#F5F7FA] flex items-center justify-between transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-blue-400" />
                            <span className="font-mono truncate max-w-[200px]">{card.email}</span>
                          </div>
                          <span className="text-[10px] text-blue-400 font-semibold">Écrire</span>
                        </a>
                      )}

                      {card.website && (
                        <a
                          href={card.website.startsWith("http") ? card.website : `https://${card.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-[#F5F7FA] flex items-center justify-between transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-emerald-400" />
                            <span className="font-mono truncate max-w-[200px]">{card.website}</span>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
                        </a>
                      )}
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        onClick={handleDownloadVcard}
                        className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(199,255,0,0.2)] cursor-pointer"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Ajouter aux contacts (.vcf)</span>
                      </button>

                      <button
                        onClick={() => handleShare(card.fullName, `Fiche contact de ${card.fullName}`, currentUrl)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#111827] border border-[#263247] hover:border-[#384860] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Partager ce contact</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 3. WHATSAPP ==================== */}
              {qrType === "WHATSAPP" && (() => {
                const wa = parseWhatsApp(data.content);
                return (
                  <div className="space-y-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-green-500/15 text-green-400 border border-green-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <MessageCircle className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Discussion WhatsApp</div>
                      <div className="text-xl font-heading font-bold text-[#F5F7FA] mt-1 font-mono">
                        {wa.phone ? `+${wa.phone}` : "Numéro configuré"}
                      </div>
                    </div>

                    {wa.message && (
                  <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-left space-y-1.5">
                    <div className="text-[10px] uppercase font-semibold text-[#64748B]">Message pré-rempli</div>
                    <div className="text-xs text-[#F5F7FA] italic bg-[#090D16] p-3 rounded-xl border border-[#1E293B]">
                      « {wa.message} »
                    </div>
                  </div>
                )}

                    <div className="space-y-2 pt-2">
                      <a
                        href={wa.waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-green-500 hover:bg-green-400 text-obsidian text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Ouvrir dans WhatsApp</span>
                      </a>

                      <div className="grid grid-cols-2 gap-2">
                        {wa.message && (
                          <button
                            onClick={() => copyToClipboard(wa.message, "wa-msg")}
                            className="py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-[11px] font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            {copiedKey === "wa-msg" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedKey === "wa-msg" ? "Copié !" : "Copier le message"}</span>
                          </button>
                        )}
                        <button
                          onClick={() => copyToClipboard(wa.phone, "wa-phone")}
                          className={`py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-[11px] font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${!wa.message ? "col-span-2" : ""}`}
                        >
                          {copiedKey === "wa-phone" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === "wa-phone" ? "Copié !" : "Copier le numéro"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 4. EMAIL ==================== */}
              {qrType === "EMAIL" && (() => {
                const mail = parseEmail(data.content);
                return (
                  <div className="space-y-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/15 text-blue-400 border border-blue-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <Mail className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Adresse E-mail</div>
                      <div className="text-lg font-heading font-bold text-[#F5F7FA] mt-1 font-mono break-all">
                        {mail.email}
                      </div>
                    </div>

                    {(mail.subject || mail.body) && (
                      <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-left space-y-2">
                        {mail.subject && (
                          <div>
                            <div className="text-[10px] uppercase font-semibold text-[#64748B]">Objet</div>
                            <div className="text-xs font-semibold text-[#F5F7FA] mt-0.5">{mail.subject}</div>
                          </div>
                        )}
                        {mail.body && (
                          <div className="pt-2 border-t border-[#1E293B]">
                            <div className="text-[10px] uppercase font-semibold text-[#64748B]">Message</div>
                            <div className="text-xs text-[#94A3B8] mt-0.5 whitespace-pre-wrap">{mail.body}</div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 pt-2">
                      <a
                        href={mail.mailtoUrl}
                        className="w-full py-3 px-4 rounded-xl bg-blue-500 hover:bg-blue-400 text-obsidian text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Ouvrir l&apos;application Mail</span>
                      </a>

                      <button
                        onClick={() => copyToClipboard(mail.email, "email-addr")}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === "email-addr" ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "email-addr" ? "Adresse copiée !" : "Copier l'adresse e-mail"}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 5. PHONE ==================== */}
              {qrType === "PHONE" && (() => {
                const phoneData = parsePhone(data.content);
                return (
                  <div className="space-y-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <Phone className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Numéro de téléphone</div>
                      <div className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1 font-mono">
                        {phoneData.phone}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <a
                        href={phoneData.telUrl}
                        className="w-full py-3 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-obsidian text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                      >
                        <Phone className="w-4 h-4 fill-current" />
                        <span>Lancer l&apos;appel</span>
                      </a>

                      <button
                        onClick={() => copyToClipboard(phoneData.phone, "phone-num")}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === "phone-num" ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "phone-num" ? "Numéro copié !" : "Copier le numéro"}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 6. SMS ==================== */}
              {qrType === "SMS" && (() => {
                const sms = parseSms(data.content);
                return (
                  <div className="space-y-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-purple-500/15 text-purple-400 border border-purple-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <MessageSquare className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Envoyer un SMS à</div>
                      <div className="text-xl font-heading font-bold text-[#F5F7FA] mt-1 font-mono">
                        {sms.phone}
                      </div>
                    </div>

                    {sms.message && (
                      <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-left space-y-1.5">
                        <div className="text-[10px] uppercase font-semibold text-[#64748B]">Texte du SMS</div>
                        <div className="text-xs text-[#F5F7FA] bg-[#090D16] p-3 rounded-xl border border-[#1E293B] whitespace-pre-wrap">
                          {sms.message}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2 pt-2">
                      <a
                        href={sms.smsUrl}
                        className="w-full py-3 px-4 rounded-xl bg-purple-500 hover:bg-purple-400 text-obsidian text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Rédiger le SMS</span>
                      </a>

                      <button
                        onClick={() => copyToClipboard(sms.message || sms.phone, "sms-text")}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === "sms-text" ? <Check className="w-3.5 h-3.5 text-purple-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "sms-text" ? "Copié !" : "Copier le message"}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 7. TEXT ==================== */}
              {qrType === "TEXT" && (() => {
                const textContent = data.content || "";
                const charCount = textContent.length;
                const wordCount = textContent.trim().split(/\s+/).filter(Boolean).length;
                return (
                  <div className="space-y-5">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <FileText className="w-8 h-8" />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                      <span>Note textuelle</span>
                      <span>{wordCount} mots • {charCount} caractères</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] leading-relaxed whitespace-pre-wrap select-all max-h-72 overflow-y-auto">
                      {textContent}
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        onClick={() => copyToClipboard(textContent, "text-content")}
                        className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(199,255,0,0.15)] cursor-pointer"
                      >
                        {copiedKey === "text-content" ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedKey === "text-content" ? "Texte copié !" : "Copier le texte intégral"}</span>
                      </button>

                      <button
                        onClick={() => handleShare(data.title || "Note Blipzy", textContent, currentUrl)}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Partager ce texte</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== 8. URL ==================== */}
              {qrType === "URL" && (() => {
                const parsed = parseUrl(data.destinationUrl, data.content);
                return (
                  <div className="space-y-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/15 text-blue-400 border border-blue-500/20 flex items-center justify-center mx-auto shadow-lg">
                      <Globe className="w-8 h-8" />
                    </div>

                    <div>
                      <div className="text-xs text-[#94A3B8]">Lien de destination</div>
                      <div className="text-lg font-heading font-bold text-[#F5F7FA] mt-1 break-all">
                        {parsed.hostname}
                      </div>
                      <p className="text-[11px] text-[#64748B] font-mono mt-1 break-all">
                        {parsed.url}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <a
                        href={parsed.url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(199,255,0,0.2)]"
                      >
                        <span>Accéder au site web</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <button
                        onClick={() => copyToClipboard(parsed.url, "url-target")}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#111827] border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === "url-target" ? <Check className="w-3.5 h-3.5 text-neon-lime" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "url-target" ? "Lien copié !" : "Copier le lien"}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* ==================== FALLBACK (if any unknown type) ==================== */}
              {!["WIFI", "VCARD", "WHATSAPP", "EMAIL", "PHONE", "SMS", "TEXT", "URL"].includes(qrType) && (
                <div className="space-y-4 text-center">
                  <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] whitespace-pre-wrap select-all">
                    {data.content}
                  </div>
                  <button
                    onClick={() => copyToClipboard(data.content, "generic-content")}
                    className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copier le contenu</span>
                  </button>
                </div>
              )}
            </>
          )}

        </div>

        {/* Global Share button */}
        <div className="text-center">
          <button
            onClick={() => handleShare(data.title || "QR Code Blipzy", `Consultez ce QR code sur Blipzy`, currentUrl)}
            className="inline-flex items-center gap-2 text-xs text-[#64748B] hover:text-[#94A3B8] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Partager cette page</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pt-6 text-[11px] text-[#64748B]">
        {data?.workspace?.hideBranding ? (
          data?.workspace?.footerText || data?.workspace?.name || ""
        ) : (
          <>Blipzy • Plateforme de liens courts et QR codes intelligents</>
        )}
      </footer>
    </div>
  );
}
