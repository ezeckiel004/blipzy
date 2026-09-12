"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Wifi,
  Contact,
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
} from "lucide-react";

interface PublicQrData {
  id: string;
  title: string;
  slug: string;
  type: "URL" | "TEXT" | "WIFI" | "VCARD" | "EMAIL" | "PHONE" | "SMS" | "WHATSAPP";
  content: string;
  destinationUrl: string | null;
  foreground: string;
  background: string;
}

export default function QrPublicViewPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [data, setData] = useState<PublicQrData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://blipzy-api.onrender.com/api/v1";
        const res = await fetch(`${apiUrl}/qr-codes/public/${slug}`);
        if (!res.ok) {
          throw new Error("Ce QR Code est introuvable ou a été désactivé.");
        }
        const qr = await res.json();
        setData(qr);
      } catch (err: any) {
        setError(err?.message || "Erreur de chargement du QR code.");
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadData();
    }
  }, [slug]);

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadVcard = () => {
    if (!data) return;
    const blob = new Blob([data.content], { type: "text/vcard;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.vcf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  // Parse Wi-Fi content string: WIFI:T:WPA;S:MySSID;P:MyPassword;;
  const parseWifi = (raw: string) => {
    const ssidMatch = raw.match(/S:([^;]+)/);
    const passMatch = raw.match(/P:([^;]*)/);
    const encMatch = raw.match(/T:([^;]+)/);
    return {
      ssid: ssidMatch ? ssidMatch[1] : "Réseau Inconnu",
      password: passMatch ? passMatch[1] : "",
      encryption: encMatch ? encMatch[1] : "WPA",
    };
  };

  // Parse vCard
  const parseVcard = (raw: string) => {
    const fnMatch = raw.match(/FN:([^\n\r]+)/);
    const orgMatch = raw.match(/ORG:([^\n\r]+)/);
    const titleMatch = raw.match(/TITLE:([^\n\r]+)/);
    const telMatch = raw.match(/TEL[^:]*:([^\n\r]+)/);
    const emailMatch = raw.match(/EMAIL[^:]*:([^\n\r]+)/);
    const urlMatch = raw.match(/URL[^:]*:([^\n\r]+)/);

    return {
      fullName: fnMatch ? fnMatch[1].trim() : "Contact",
      org: orgMatch ? orgMatch[1].trim() : "",
      title: titleMatch ? titleMatch[1].trim() : "",
      phone: telMatch ? telMatch[1].trim() : "",
      email: emailMatch ? emailMatch[1].trim() : "",
      website: urlMatch ? urlMatch[1].trim() : "",
    };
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
          <p className="text-xs text-[#94A3B8]">{error || "Ce QR Code n'est plus disponible."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-md w-full mx-auto my-auto space-y-6">
        {/* Brand Top Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-lime/10 border border-neon-lime/20 text-neon-lime text-[11px] font-semibold">
            <span>Propulsé par Blipzy</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-heading font-bold pt-2">{data.title}</h1>
        </div>

        {/* Content Card by Type */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl space-y-6">
          {/* WIFI TYPE */}
          {data.type === "WIFI" && (() => {
            const wifi = parseWifi(data.content);
            return (
              <div className="space-y-5 text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                  <Wifi className="w-8 h-8" />
                </div>

                <div>
                  <div className="text-xs text-[#94A3B8]">Nom du réseau Wi-Fi</div>
                  <div className="text-xl font-heading font-bold text-[#F5F7FA] mt-1">{wifi.ssid}</div>
                  <div className="text-[11px] text-[#64748B] font-mono mt-0.5">Sécurité : {wifi.encryption}</div>
                </div>

                {wifi.password ? (
                  <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
                    <div className="text-[10px] uppercase font-semibold text-[#64748B]">Mot de passe</div>
                    <div className="font-mono text-sm text-neon-lime font-bold tracking-wider select-all">
                      {wifi.password}
                    </div>
                    <button
                      onClick={() => handleCopyText(wifi.password)}
                      className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(199,255,0,0.15)]"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? "Mot de passe copié !" : "Copier le mot de passe"}</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                    Réseau ouvert sans mot de passe
                  </div>
                )}
              </div>
            );
          })()}

          {/* VCARD TYPE */}
          {data.type === "VCARD" && (() => {
            const card = parseVcard(data.content);
            return (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-neon-lime to-blue-500 text-obsidian flex items-center justify-center mx-auto text-2xl font-bold font-heading shadow-xl">
                    {card.fullName.charAt(0)}
                  </div>
                  <h2 className="text-xl font-heading font-bold">{card.fullName}</h2>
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

                <button
                  onClick={handleDownloadVcard}
                  className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
                >
                  <Download className="w-4 h-4" />
                  <span>Enregistrer dans mes contacts</span>
                </button>
              </div>
            );
          })()}

          {/* TEXT TYPE */}
          {data.type === "TEXT" && (
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>

              <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] leading-relaxed whitespace-pre-wrap select-all">
                {data.content}
              </div>

              <button
                onClick={() => handleCopyText(data.content)}
                className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2"
              >
                {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Texte copié !" : "Copier le texte"}</span>
              </button>
            </div>
          )}

          {/* URL / Fallback */}
          {data.destinationUrl && data.type !== "VCARD" && data.type !== "WIFI" && (
            <div className="space-y-4 text-center">
              <a
                href={data.destinationUrl}
                className="w-full py-3 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-semibold hover:bg-lime-hover transition-colors flex items-center justify-center gap-2"
              >
                <span>Accéder au site web</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pt-8 text-[11px] text-[#64748B]">
        Blipzy • La plateforme de liens courts et QR codes intelligents
      </footer>
    </div>
  );
}
