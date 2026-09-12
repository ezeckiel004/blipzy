"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  QrCode,
  Sparkles,
  Download,
  Check,
  Globe,
  FileText,
  Wifi,
  Contact,
  MessageCircle,
  Mail,
  Phone,
  MessageSquare,
  Palette,
  Sliders,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Copy,
  Image as ImageIcon,
  Upload,
  X,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import {
  qrCodesApi,
  qrContentBuilders,
  QrCodeType,
  CreateQrCodePayload,
} from "@/lib/qrCodesApi";
import { QrCodeCanvas, QrCodeCanvasHandle } from "@/components/dashboard/QrCodeCanvas";
import { downloadStyledQr } from "@/lib/styledQrDownload";

interface ColorPreset {
  name: string;
  fg: string;
  bg: string;
}

const COLOR_PRESETS: ColorPreset[] = [
  { name: "Obsidian & Lime", fg: "#080B12", bg: "#FFFFFF" },
  { name: "Néon Cyber", fg: "#080B12", bg: "#C7FF00" },
  { name: "Bleu Électrique", fg: "#2F6FFF", bg: "#FFFFFF" },
  { name: "Violet Royal", fg: "#8B5CF6", bg: "#FFFFFF" },
  { name: "Émeraude", fg: "#10B981", bg: "#FFFFFF" },
  { name: "Dark Mode Inversé", fg: "#F5F7FA", bg: "#0D1320" },
];

export default function NewQRCodePage() {
  const router = useRouter();
  const { showToast } = useDashboard();
  const qrRef = useRef<QrCodeCanvasHandle>(null);

  const [title, setTitle] = useState("");
  const [selectedType, setSelectedType] = useState<QrCodeType>("URL");
  const [isDynamic, setIsDynamic] = useState(true);

  // Form Fields per type
  const [url, setUrl] = useState("https://");
  const [text, setText] = useState("");
  
  // Wi-Fi
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiEncryption, setWifiEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [wifiHidden, setWifiHidden] = useState(false);

  // vCard
  const [vcardFirst, setVcardFirst] = useState("");
  const [vcardLast, setVcardLast] = useState("");
  const [vcardPhone, setVcardPhone] = useState("");
  const [vcardEmail, setVcardEmail] = useState("");
  const [vcardCompany, setVcardCompany] = useState("");
  const [vcardTitle, setVcardTitle] = useState("");
  const [vcardWeb, setVcardWeb] = useState("");

  // WhatsApp
  const [waPhone, setWaPhone] = useState("");
  const [waMessage, setWaMessage] = useState("");

  // Email
  const [mailTo, setMailTo] = useState("");
  const [mailSubject, setMailSubject] = useState("");
  const [mailBody, setMailBody] = useState("");

  // Phone
  const [phoneNumber, setPhoneNumber] = useState("");

  // SMS
  const [smsPhone, setSmsPhone] = useState("");
  const [smsMessage, setSmsMessage] = useState("");

  // Styling
  const [foreground, setForeground] = useState("#080B12");
  const [background, setBackground] = useState("#FFFFFF");
  const [dotStyle, setDotStyle] = useState("square");
  const [cornerStyle, setCornerStyle] = useState("square");
  const [errorCorrection, setErrorCorrection] = useState<"L" | "M" | "Q" | "H">("M");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [hasPassword, setHasPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [showPasswordField, setShowPasswordField] = useState(false);

  const PRESET_LOGOS = [
    { name: "Blipzy", url: "/blipzy-icon.png" },
    { name: "WhatsApp", url: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
    { name: "Instagram", url: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" },
    { name: "LinkedIn", url: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" },
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("L'image ne doit pas dépasser 2 Mo.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const res = event.target?.result as string;
      setLogoUrl(res);
      setErrorCorrection("H"); // Upgrade error correction for readability
      showToast("Logo ajouté ! Tolérance réglée sur Haute (30%)", "success");
    };
    reader.readAsDataURL(file);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Compute live raw payload
  const rawPayload = useMemo(() => {
    switch (selectedType) {
      case "URL":
        return url.trim() || "https://blipzy-ecru.vercel.app";
      case "TEXT":
        return text.trim() || "Scanné avec Blipzy !";
      case "WIFI":
        return qrContentBuilders.wifi({
          ssid: wifiSsid.trim() || "MonWiFi",
          password: wifiPassword,
          encryption: wifiEncryption,
          hidden: wifiHidden,
        });
      case "VCARD":
        return qrContentBuilders.vcard({
          firstName: vcardFirst.trim() || "Jean",
          lastName: vcardLast.trim(),
          phone: vcardPhone.trim(),
          email: vcardEmail.trim(),
          company: vcardCompany.trim(),
          jobTitle: vcardTitle.trim(),
          website: vcardWeb.trim(),
        });
      case "WHATSAPP":
        return qrContentBuilders.whatsapp({
          phone: waPhone.trim() || "+22900000000",
          message: waMessage,
        });
      case "EMAIL":
        return qrContentBuilders.email({
          email: mailTo.trim() || "contact@exemple.com",
          subject: mailSubject,
          body: mailBody,
        });
      case "PHONE":
        return qrContentBuilders.phone(phoneNumber.trim() || "+22900000000");
      case "SMS":
        return qrContentBuilders.sms({
          phone: smsPhone.trim() || "+22900000000",
          message: smsMessage,
        });
      default:
        return "https://blipzy-ecru.vercel.app";
    }
  }, [
    selectedType,
    url,
    text,
    wifiSsid,
    wifiPassword,
    wifiEncryption,
    wifiHidden,
    vcardFirst,
    vcardLast,
    vcardPhone,
    vcardEmail,
    vcardCompany,
    vcardTitle,
    vcardWeb,
    waPhone,
    waMessage,
    mailTo,
    mailSubject,
    mailBody,
    phoneNumber,
    smsPhone,
    smsMessage,
  ]);

  const handleDownloadPreview = async (format: "png" | "svg") => {
    try {
      const name = title.trim() || `blipzy-${selectedType.toLowerCase()}`;
      await downloadStyledQr({
        title: name,
        data: rawPayload || "https://blipzy-ecru.vercel.app",
        foreground,
        background,
        dotStyle,
        cornerStyle,
        logoUrl,
        errorCorrection,
        format,
        size: 1024,
      });
      showToast(`Téléchargement ${format.toUpperCase()} (HD 1024px) démarré !`, "success");
    } catch {
      showToast("Erreur lors du téléchargement.", "error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanTitle = title.trim() || `QR Code ${selectedType}`;

    let destinationUrl: string | undefined = undefined;
    if (selectedType === "URL") {
      destinationUrl = url.trim().startsWith("http") ? url.trim() : `https://${url.trim()}`;
    }

    const mappedDotStyle = (() => {
      const s = (dotStyle || 'square').toLowerCase().replace(/-/g, '_');
      if (s === 'dots') return 'DOTS';
      if (s === 'rounded') return 'ROUNDED';
      if (s === 'classy') return 'CLASSY';
      if (s === 'extra_rounded') return 'EXTRA_ROUNDED';
      return 'SQUARE';
    })();

    const mappedCornerStyle = (() => {
      const s = (cornerStyle || 'square').toLowerCase().replace(/-/g, '_');
      if (s === 'dot') return 'DOT';
      if (s === 'extra_rounded') return 'EXTRA_ROUNDED';
      if (s === 'rounded') return 'ROUNDED';
      return 'SQUARE';
    })();

    const payload: CreateQrCodePayload = {
      title: cleanTitle,
      type: selectedType,
      content: rawPayload,
      destinationUrl,
      isDynamic,
      foreground,
      background,
      dotStyle: mappedDotStyle,
      cornerStyle: mappedCornerStyle,
      logoUrl: logoUrl || undefined,
      errorCorrection,
      password: selectedType !== "URL" && hasPassword && password.trim() ? password.trim() : undefined,
    };

    try {
      setIsSubmitting(true);
      const created = await qrCodesApi.create(payload);
      const createdId = created?.id || (created as any)?.qr?.id;
      showToast("QR Code créé avec succès !", "success");
      if (createdId) {
        router.push(`/app/qr-codes/${createdId}`);
      } else {
        router.push("/app/qr-codes");
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "Impossible de générer le QR Code.");
      showToast(err?.message || "Erreur de création.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Back button */}
      <Link
        href="/app/qr-codes"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour aux QR Codes
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
          Créer un QR Code Ultra-Personnalisé
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Sélectionnez le type de contenu, appliquez votre style de marque et générez des QR codes scannables haute performance.
        </p>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Grid: Builder Left / Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Configuration Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          {/* Section 1: Types */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center text-xs font-bold">1</span>
              Type de contenu
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: "URL", label: "Lien Web", icon: Globe, desc: "Site web, court" },
                { id: "TEXT", label: "Texte", icon: FileText, desc: "Message simple" },
                { id: "WIFI", label: "Wi-Fi", icon: Wifi, desc: "Connexion directe" },
                { id: "VCARD", label: "vCard", icon: Contact, desc: "Carte de visite" },
                { id: "WHATSAPP", label: "WhatsApp", icon: MessageCircle, desc: "Message direct" },
                { id: "EMAIL", label: "Email", icon: Mail, desc: "Envoi pré-rempli" },
                { id: "PHONE", label: "Téléphone", icon: Phone, desc: "Appel direct" },
                { id: "SMS", label: "SMS", icon: MessageSquare, desc: "Texte par SMS" },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = selectedType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedType(item.id as QrCodeType)}
                    className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                      isSelected
                        ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA] shadow-[0_0_15px_rgba(199,255,0,0.15)]"
                        : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:border-[#374763] hover:text-[#F5F7FA]"
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${isSelected ? "text-neon-lime" : "text-[#64748B]"}`} />
                    <div>
                      <div className="text-xs font-semibold">{item.label}</div>
                      <div className="text-[10px] text-[#64748B] truncate">{item.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Input Details */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center text-xs font-bold">2</span>
              Informations du QR Code
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Nom du QR Code <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="ex: Carte de visite PDG, Wi-Fi Salle de Réunion, Promo Instagram"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            {/* Dynamic vs Static Toggle */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#F5F7FA]">QR Code Dynamique</span>
                  <span className="px-2 py-0.5 rounded-full bg-neon-lime/20 text-neon-lime text-[10px] font-bold">Recommandé</span>
                </div>
                <p className="text-[11px] text-[#94A3B8] mt-0.5">
                  Permet de modifier le lien après impression et d'enregistrer chaque scan (statistiques complètes).
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDynamic}
                  onChange={(e) => setIsDynamic(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#263247] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-lime peer-checked:after:bg-obsidian"></div>
              </label>
            </div>

            {/* Content inputs based on Type */}
            {selectedType === "URL" && (
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  URL cible <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://votre-site.com/ma-page"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                />
              </div>
            )}

            {selectedType === "TEXT" && (
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Texte à afficher <span className="text-neon-lime">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Entrez votre message ou vos instructions ici..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none"
                />
              </div>
            )}

            {selectedType === "WIFI" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                      Nom du réseau (SSID) <span className="text-neon-lime">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ex: Livebox-VIP"
                      value={wifiSsid}
                      onChange={(e) => setWifiSsid(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                      Mot de passe
                    </label>
                    <input
                      type="text"
                      placeholder="Mot de passe du Wi-Fi"
                      value={wifiPassword}
                      onChange={(e) => setWifiPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                      Type de chiffrement
                    </label>
                    <select
                      value={wifiEncryption}
                      onChange={(e) => setWifiEncryption(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    >
                      <option value="WPA">WPA / WPA2 / WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">Aucun (Réseau ouvert)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="wifiHidden"
                      checked={wifiHidden}
                      onChange={(e) => setWifiHidden(e.target.checked)}
                      className="w-4 h-4 rounded text-neon-lime bg-[#111827] border-[#263247] focus:ring-0"
                    />
                    <label htmlFor="wifiHidden" className="text-xs text-[#F5F7FA] cursor-pointer">
                      Réseau masqué (SSID caché)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {selectedType === "VCARD" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                      Prénom <span className="text-neon-lime">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jean"
                      value={vcardFirst}
                      onChange={(e) => setVcardFirst(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Nom</label>
                    <input
                      type="text"
                      placeholder="Dupont"
                      value={vcardLast}
                      onChange={(e) => setVcardLast(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Téléphone</label>
                    <input
                      type="tel"
                      placeholder="+229 97 00 00 00"
                      value={vcardPhone}
                      onChange={(e) => setVcardPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Email</label>
                    <input
                      type="email"
                      placeholder="jean.dupont@entreprise.com"
                      value={vcardEmail}
                      onChange={(e) => setVcardEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Entreprise</label>
                    <input
                      type="text"
                      placeholder="Acme Corp"
                      value={vcardCompany}
                      onChange={(e) => setVcardCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Poste / Fonction</label>
                    <input
                      type="text"
                      placeholder="Directeur Général"
                      value={vcardTitle}
                      onChange={(e) => setVcardTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Site Web</label>
                    <input
                      type="url"
                      placeholder="https://monsite.com"
                      value={vcardWeb}
                      onChange={(e) => setVcardWeb(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedType === "WHATSAPP" && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    Numéro WhatsApp avec indicatif <span className="text-neon-lime">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+22997000000 ou 22997000000"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    Message pré-rempli (optionnel)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Bonjour, je souhaite des informations sur vos services..."
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none"
                  />
                </div>
              </div>
            )}

            {selectedType === "EMAIL" && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    Adresse email destinataire <span className="text-neon-lime">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contact@exemple.com"
                    value={mailTo}
                    onChange={(e) => setMailTo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Objet de l'email</label>
                  <input
                    type="text"
                    placeholder="Demande de devis"
                    value={mailSubject}
                    onChange={(e) => setMailSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Corps du message</label>
                  <textarea
                    rows={3}
                    placeholder="Bonjour, je souhaite..."
                    value={mailBody}
                    onChange={(e) => setMailBody(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none"
                  />
                </div>
              </div>
            )}

            {selectedType === "PHONE" && (
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Numéro à appeler <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+229 97 00 00 00"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                />
              </div>
            )}

            {selectedType === "SMS" && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    Numéro destinataire <span className="text-neon-lime">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+229 97 00 00 00"
                    value={smsPhone}
                    onChange={(e) => setSmsPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Message SMS</label>
                  <textarea
                    rows={3}
                    placeholder="Votre message SMS..."
                    value={smsMessage}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Design & Styling */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center text-xs font-bold">3</span>
              Personnalisation visuelle
            </h2>

            {/* Presets */}
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-2">Thèmes rapides</label>
              <div className="flex flex-wrap gap-2">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setForeground(preset.fg);
                      setBackground(preset.bg);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-[11px] text-[#F5F7FA] flex items-center gap-2 transition-colors"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: preset.fg }}
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Couleur du QR Code (Avant-plan)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={foreground}
                    onChange={(e) => setForeground(e.target.value)}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={foreground}
                    onChange={(e) => setForeground(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] font-mono focus:outline-none focus:border-neon-lime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Couleur de Fond (Arrière-plan)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] font-mono focus:outline-none focus:border-neon-lime"
                  />
                </div>
              </div>
            </div>

            {/* Dot Style */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-2">Style des Motifs (Points)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "square", label: "Carré Classique" },
                  { id: "rounded", label: "Arrondi Moderne" },
                  { id: "dots", label: "Points Circulaires" },
                  { id: "classy", label: "Élégant (Classy)" },
                  { id: "extra-rounded", label: "Ultra Courbé" },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setDotStyle(st.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      dotStyle === st.id
                        ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA]"
                        : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Corner Style */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-2">Style des Coins (Yeux)</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "square", label: "Carrés" },
                  { id: "extra-rounded", label: "Adoucis" },
                  { id: "dot", label: "Cercles" },
                ].map((co) => (
                  <button
                    key={co.id}
                    type="button"
                    onClick={() => setCornerStyle(co.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      cornerStyle === co.id
                        ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA]"
                        : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {co.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Correction Level */}
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Tolérance aux erreurs (Niveau de redondance)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: "L", label: "L (7%)", desc: "Plus simple" },
                  { id: "M", label: "M (15%)", desc: "Standard" },
                  { id: "Q", label: "Q (25%)", desc: "Robuste" },
                  { id: "H", label: "H (30%)", desc: "Maxi" },
                ].map((ec) => (
                  <button
                    key={ec.id}
                    type="button"
                    onClick={() => setErrorCorrection(ec.id as any)}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      errorCorrection === ec.id
                        ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA]"
                        : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
                    }`}
                  >
                    <div className="text-xs font-bold">{ec.label}</div>
                    <div className="text-[10px] text-[#64748B]">{ec.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4: Logo central & Branding */}
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center text-xs font-bold">4</span>
                Logo central & Branding (Optionnel)
              </h2>
              {logoUrl && (
                <button
                  type="button"
                  onClick={() => setLogoUrl(null)}
                  className="text-xs text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Retirer le logo
                </button>
              )}
            </div>

            <p className="text-xs text-[#94A3B8]">
              Insérez le logo de votre entreprise ou une icône reconnaissable au cœur du QR Code.
            </p>

            {/* Custom file upload */}
            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-[#111827] border border-[#263247]">
              {logoUrl ? (
                <div className="relative w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center shadow-lg border border-white/20 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-xl bg-[#0D1320] border border-dashed border-[#374763] flex items-center justify-center text-[#64748B] shrink-0">
                  <ImageIcon className="w-6 h-6" />
                </div>
              )}

              <div className="flex-1 space-y-2 text-center sm:text-left">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1320] border border-[#263247] hover:border-neon-lime/40 text-xs font-semibold text-[#F5F7FA] cursor-pointer transition-colors shadow-sm">
                  <Upload className="w-3.5 h-3.5 text-neon-lime" />
                  <span>{logoUrl ? "Changer le logo" : "Importer une image (PNG, SVG, JPG)"}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml,image/webp"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-[10px] text-[#64748B]">Taille recommandée : format carré, max 2 Mo.</p>
              </div>
            </div>

            {/* Preset logos */}
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-2">Icônes rapides</label>
              <div className="flex flex-wrap gap-2">
                {PRESET_LOGOS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setLogoUrl(p.url);
                      setErrorCorrection("H");
                      showToast(`Logo ${p.name} sélectionné !`, "success");
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      logoUrl === p.url
                        ? "bg-neon-lime/15 border-neon-lime text-[#F5F7FA]"
                        : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.url} alt={p.name} className="w-4 h-4 object-contain" />
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Sécurité & Mot de passe (Uniquement pour les QR codes non-URL) */}
          {selectedType !== "URL" && (
            <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-neon-lime/10 text-neon-lime flex items-center justify-center text-xs font-bold">5</span>
                  <div>
                    <h2 className="text-sm font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
                      <Lock className="w-4 h-4 text-neon-lime" /> Protection par mot de passe (Optionnel)
                    </h2>
                    <p className="text-[11px] text-[#94A3B8]">
                      Restreignez l&apos;accès au contenu aux seules personnes possédant le mot de passe secret.
                    </p>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={hasPassword}
                    onChange={(e) => {
                      setHasPassword(e.target.checked);
                      if (!e.target.checked) setPassword("");
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-[#1B2535] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-lime"></div>
                </label>
              </div>

              {hasPassword && (
                <div className="pt-3 border-t border-[#1E293B] space-y-2 animate-in fade-in duration-200">
                  <label className="block text-xs font-semibold text-[#94A3B8]">
                    Définir le mot de passe secret
                  </label>
                  <div className="relative">
                    <input
                      type={showPasswordField ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Ex: Secret2026@"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime pr-10 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordField(!showPasswordField)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] cursor-pointer"
                    >
                      {showPasswordField ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-[10px] text-[#64748B]">
                    Au scan du QR Code, les visiteurs devront impérativement saisir ce mot de passe pour afficher les données.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link
              href="/app/qr-codes"
              className="px-5 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_25px_rgba(199,255,0,0.25)] flex items-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Création en cours...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Enregistrer & Générer</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right: Live Interactive Preview Card */}
        <div className="lg:col-span-5 sticky top-6 space-y-5">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
            <div className="w-full flex items-center justify-between mb-4">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] font-mono">
                Aperçu Haute Définition
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isDynamic
                    ? "bg-neon-lime/20 text-neon-lime border border-neon-lime/30"
                    : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                }`}
              >
                {isDynamic ? "Dynamique" : "Statique"}
              </span>
            </div>

            {/* QR Canvas Render Container */}
            <div
              className="p-5 rounded-2xl shadow-xl flex items-center justify-center transition-all"
              style={{ backgroundColor: background }}
            >
              <QrCodeCanvas
                ref={qrRef}
                data={rawPayload}
                size={220}
                foreground={foreground}
                background={background}
                dotStyle={dotStyle}
                cornerSquareStyle={cornerStyle}
                cornerDotStyle={cornerStyle === "dot" ? "dot" : "square"}
                logoUrl={logoUrl || undefined}
                errorCorrection={errorCorrection}
              />
            </div>

            {/* Title & Type Description */}
            <div className="mt-4 w-full">
              <h3 className="font-heading font-bold text-base text-[#F5F7FA] truncate">
                {title.trim() || `QR Code ${selectedType}`}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono truncate max-w-full">
                {rawPayload}
              </p>
            </div>

            {/* Live download buttons from preview */}
            <div className="w-full pt-4 mt-4 border-t border-[#1B2535] grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDownloadPreview("png")}
                className="py-2 px-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-neon-lime" /> Télécharger PNG
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPreview("svg")}
                className="py-2 px-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-neon-lime" /> Télécharger SVG
              </button>
            </div>
          </div>

          {/* Value proposition info */}
          <div className="p-5 rounded-3xl bg-[#0D1320]/60 border border-[#1B2535] text-xs text-[#94A3B8] space-y-2">
            <div className="font-semibold text-[#F5F7FA] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-lime" /> Scannabilité Garantie
            </div>
            <p className="text-[11px] leading-relaxed">
              Ce QR Code est optimisé pour les appareils photo iOS et Android, ainsi que les douchettes de scan professionnelles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
