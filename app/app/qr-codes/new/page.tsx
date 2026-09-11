"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, QrCode, Sparkles, Download, Check } from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function NewQRCodePage() {
  const router = useRouter();
  const { addQRCode } = useDashboard();

  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [qrType, setQrType] = useState<"url" | "vcard" | "wifi">("url");
  const [foreground, setForeground] = useState("#C7FF00");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addQRCode({
        name: name.trim() || "Nouveau QR Code",
        destination: destination.startsWith("http") ? destination : `https://${destination}`,
        qrType,
        foreground,
        background: "#080B12",
        status: "active",
      });
      setIsSubmitting(false);
      router.push("/app/qr-codes");
    }, 400);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/app/qr-codes"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour aux QR Codes
      </Link>

      <div>
        <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
          Créer un QR Code dynamique
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Générez un QR code modifiable à distance même après impression.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-5">
          <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Nom du QR code <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="ex: Menu Restaurant Automne"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                URL de redirection <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="https://votre-site.com/cible"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Couleur d'accent du QR Code
              </label>
              <div className="flex items-center gap-3">
                {["#C7FF00", "#38BDF8", "#F5F7FA", "#8B5CF6"].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setForeground(color)}
                    style={{ backgroundColor: color }}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      foreground === color
                        ? "scale-110 border-white shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/app/qr-codes"
              className="px-4 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || !destination}
              className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
            >
              {isSubmitting ? "Génération..." : "Créer le QR Code"}
            </button>
          </div>
        </form>

        {/* Live QR Preview */}
        <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] flex flex-col items-center justify-center text-center">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-4 font-mono">
            Aperçu instantané
          </p>
          <div className="w-40 h-40 p-4 bg-white rounded-2xl shadow-xl flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect x="5" y="5" width="30" height="30" rx="4" fill="#080B12" />
              <rect x="11" y="11" width="18" height="18" rx="2" fill="#FFFFFF" />
              <rect x="15" y="15" width="10" height="10" rx="1" fill={foreground} />

              <rect x="65" y="5" width="30" height="30" rx="4" fill="#080B12" />
              <rect x="71" y="11" width="18" height="18" rx="2" fill="#FFFFFF" />
              <rect x="75" y="15" width="10" height="10" rx="1" fill={foreground} />

              <rect x="5" y="65" width="30" height="30" rx="4" fill="#080B12" />
              <rect x="11" y="71" width="18" height="18" rx="2" fill="#FFFFFF" />
              <rect x="15" y="75" width="10" height="10" rx="1" fill={foreground} />

              <rect x="45" y="10" width="8" height="8" rx="1" fill={foreground} />
              <rect x="45" y="25" width="8" height="8" rx="1" fill="#080B12" />
              <rect x="10" y="45" width="8" height="8" rx="1" fill="#080B12" />
              <rect x="25" y="45" width="8" height="8" rx="1" fill={foreground} />
              <rect x="40" y="45" width="20" height="12" rx="1" fill="#080B12" />
              <rect x="68" y="45" width="12" height="12" rx="1" fill={foreground} />
              <rect x="45" y="65" width="12" height="8" rx="1" fill="#080B12" />
              <rect x="65" y="65" width="8" height="20" rx="1" fill={foreground} />
            </svg>
          </div>
          <p className="font-heading font-semibold text-xs text-[#F5F7FA] mt-3 truncate max-w-[180px]">
            {name.trim() || "Nom du QR Code"}
          </p>
          <span className="mt-1 text-[10px] text-emerald-400 font-mono">
            Redirection instantanée
          </span>
        </div>
      </div>
    </div>
  );
}
