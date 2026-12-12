"use client";

import React from "react";
import {
  Globe,
  FileText,
  Wifi,
  Contact,
  MessageCircle,
  Mail,
  Phone,
  MessageSquare,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";
import { QrCodeType } from "@/lib/qrCodesApi";
import { ParsedQrFields } from "@/lib/qrParsers";

interface QrTypeFieldsProps {
  type: QrCodeType;
  fields: ParsedQrFields;
  onChange: (fields: ParsedQrFields) => void;
  disabled?: boolean;
}

export function getQrTypeMeta(type: QrCodeType) {
  switch (type) {
    case "URL":
      return {
        label: "Lien Web / URL",
        icon: Globe,
        color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
        description: "Redirection vers un site web ou une page spécifique",
      };
    case "TEXT":
      return {
        label: "Texte brut",
        icon: FileText,
        color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
        description: "Message ou informations affichés en clair lors du scan",
      };
    case "WIFI":
      return {
        label: "Réseau Wi-Fi",
        icon: Wifi,
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        description: "Connexion directe et automatique au réseau sans fil",
      };
    case "VCARD":
      return {
        label: "Fiche Contact (vCard)",
        icon: Contact,
        color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
        description: "Enregistrement rapide dans le carnet d'adresses",
      };
    case "WHATSAPP":
      return {
        label: "WhatsApp Direct",
        icon: MessageCircle,
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        description: "Ouvre une conversation WhatsApp avec un message pré-rempli",
      };
    case "EMAIL":
      return {
        label: "Email Pré-rempli",
        icon: Mail,
        color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
        description: "Prépare un e-mail avec destinataire, objet et contenu",
      };
    case "PHONE":
      return {
        label: "Appel Téléphonique",
        icon: Phone,
        color: "text-lime-400 bg-lime-500/10 border-lime-500/20",
        description: "Lance un appel instantané vers le numéro configuré",
      };
    case "SMS":
      return {
        label: "Message SMS",
        icon: MessageSquare,
        color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
        description: "Prépare un SMS avec destinataire et message prédéfini",
      };
    default:
      return {
        label: "QR Code",
        icon: Globe,
        color: "text-slate-400 bg-slate-500/10 border-slate-500/20",
        description: "Contenu du QR Code",
      };
  }
}

export function QrTypeFields({ type, fields, onChange, disabled }: QrTypeFieldsProps) {
  const [showWifiPass, setShowWifiPass] = React.useState(false);

  const update = (patch: Partial<ParsedQrFields>) => {
    onChange({ ...fields, ...patch });
  };

  switch (type) {
    case "URL":
      return (
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#F5F7FA]">
            URL de destination <span className="text-neon-lime">*</span>
          </label>
          <input
            type="url"
            required
            disabled={disabled}
            placeholder="https://mon-site.com"
            value={fields.url}
            onChange={(e) => update({ url: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
          />
          <p className="text-[11px] text-[#64748B]">
            Le QR code redirigera vers cette adresse web lors du scan.
          </p>
        </div>
      );

    case "TEXT":
      return (
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#F5F7FA]">
            Contenu texte <span className="text-neon-lime">*</span>
          </label>
          <textarea
            rows={4}
            required
            disabled={disabled}
            placeholder="Écrivez le message ou le texte à encoder..."
            value={fields.text}
            onChange={(e) => update({ text: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none disabled:opacity-50"
          />
        </div>
      );

    case "WIFI":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Nom du réseau (SSID) <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                disabled={disabled}
                placeholder="ex: Livebox-VIP"
                value={fields.wifiSsid}
                onChange={(e) => update({ wifiSsid: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Mot de passe du Wi-Fi
              </label>
              <div className="relative">
                <input
                  type={showWifiPass ? "text" : "password"}
                  disabled={disabled || fields.wifiEncryption === "nopass"}
                  placeholder={fields.wifiEncryption === "nopass" ? "Aucun (réseau ouvert)" : "Clé de sécurité Wi-Fi"}
                  value={fields.wifiPassword}
                  onChange={(e) => update({ wifiPassword: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50 pr-10 font-mono"
                />
                {fields.wifiEncryption !== "nopass" && (
                  <button
                    type="button"
                    onClick={() => setShowWifiPass(!showWifiPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                    title={showWifiPass ? "Masquer" : "Afficher"}
                  >
                    {showWifiPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Sécurité / Chiffrement
              </label>
              <select
                disabled={disabled}
                value={fields.wifiEncryption}
                onChange={(e) => update({ wifiEncryption: e.target.value as "WPA" | "WEP" | "nopass" })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              >
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Aucun (Réseau ouvert)</option>
              </select>
            </div>
            <div className="flex items-center gap-2 sm:pt-6">
              <input
                type="checkbox"
                id="editWifiHidden"
                disabled={disabled}
                checked={fields.wifiHidden}
                onChange={(e) => update({ wifiHidden: e.target.checked })}
                className="w-4 h-4 rounded text-neon-lime bg-[#111827] border-[#263247] focus:ring-0 cursor-pointer"
              />
              <label htmlFor="editWifiHidden" className="text-xs text-[#F5F7FA] cursor-pointer">
                Réseau masqué (SSID caché)
              </label>
            </div>
          </div>
        </div>
      );

    case "VCARD":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Prénom <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                disabled={disabled}
                placeholder="Jean"
                value={fields.vcardFirst}
                onChange={(e) => update({ vcardFirst: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Nom</label>
              <input
                type="text"
                disabled={disabled}
                placeholder="Dupont"
                value={fields.vcardLast}
                onChange={(e) => update({ vcardLast: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Téléphone</label>
              <input
                type="tel"
                disabled={disabled}
                placeholder="+229 97 00 00 00"
                value={fields.vcardPhone}
                onChange={(e) => update({ vcardPhone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Email</label>
              <input
                type="email"
                disabled={disabled}
                placeholder="jean.dupont@entreprise.com"
                value={fields.vcardEmail}
                onChange={(e) => update({ vcardEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Entreprise</label>
              <input
                type="text"
                disabled={disabled}
                placeholder="Acme Inc"
                value={fields.vcardCompany}
                onChange={(e) => update({ vcardCompany: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Poste / Fonction</label>
              <input
                type="text"
                disabled={disabled}
                placeholder="Directeur Général"
                value={fields.vcardTitle}
                onChange={(e) => update({ vcardTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">Site Web</label>
              <input
                type="url"
                disabled={disabled}
                placeholder="https://monsite.com"
                value={fields.vcardWeb}
                onChange={(e) => update({ vcardWeb: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
              />
            </div>
          </div>
        </div>
      );

    case "WHATSAPP":
      return (
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Numéro WhatsApp avec indicatif <span className="text-neon-lime">*</span>
            </label>
            <input
              type="tel"
              required
              disabled={disabled}
              placeholder="+22997000000 ou 22997000000"
              value={fields.waPhone}
              onChange={(e) => update({ waPhone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Message pré-rempli (optionnel)
            </label>
            <textarea
              rows={3}
              disabled={disabled}
              placeholder="Bonjour ! J'aimerais avoir plus d'informations..."
              value={fields.waMessage}
              onChange={(e) => update({ waMessage: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none disabled:opacity-50"
            />
          </div>
        </div>
      );

    case "EMAIL":
      return (
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Adresse Email de destination <span className="text-neon-lime">*</span>
            </label>
            <input
              type="email"
              required
              disabled={disabled}
              placeholder="contact@entreprise.com"
              value={fields.mailTo}
              onChange={(e) => update({ mailTo: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Sujet / Objet de l&apos;e-mail
            </label>
            <input
              type="text"
              disabled={disabled}
              placeholder="ex: Demande de devis"
              value={fields.mailSubject}
              onChange={(e) => update({ mailSubject: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Corps du message
            </label>
            <textarea
              rows={3}
              disabled={disabled}
              placeholder="Bonjour, je vous contacte concernant..."
              value={fields.mailBody}
              onChange={(e) => update({ mailBody: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none disabled:opacity-50"
            />
          </div>
        </div>
      );

    case "PHONE":
      return (
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#F5F7FA]">
            Numéro de téléphone à appeler <span className="text-neon-lime">*</span>
          </label>
          <input
            type="tel"
            required
            disabled={disabled}
            placeholder="+229 97 00 00 00"
            value={fields.phoneNumber}
            onChange={(e) => update({ phoneNumber: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
          />
          <p className="text-[11px] text-[#64748B]">
            Le téléphone ouvrira automatiquement l&apos;application d&apos;appel avec ce numéro.
          </p>
        </div>
      );

    case "SMS":
      return (
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Numéro de téléphone destinataire <span className="text-neon-lime">*</span>
            </label>
            <input
              type="tel"
              required
              disabled={disabled}
              placeholder="+229 97 00 00 00"
              value={fields.smsPhone}
              onChange={(e) => update({ smsPhone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Message SMS
            </label>
            <textarea
              rows={3}
              disabled={disabled}
              placeholder="Texte du message SMS..."
              value={fields.smsMessage}
              onChange={(e) => update({ smsMessage: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime resize-none disabled:opacity-50"
            />
          </div>
        </div>
      );

    default:
      return (
        <div>
          <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
            Contenu
          </label>
          <input
            type="text"
            required
            disabled={disabled}
            value={fields.text || fields.url}
            onChange={(e) => update({ text: e.target.value, url: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime disabled:opacity-50"
          />
        </div>
      );
  }
}
