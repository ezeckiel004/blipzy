"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Mail,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
} from "lucide-react";

export default function HelpCenterPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Comment fonctionne la modification de destination d'un QR code dynamique ?",
      a: "Un QR code dynamique pointe vers un lien court intermédiaire Blipzy. Lorsque vous mettez à jour l'URL de destination dans votre tableau de bord, la redirection s'adapte instantanément sans nécessiter de réimprimer votre support physique.",
    },
    {
      q: "Quelles sont les limites du plan Gratuit ?",
      a: "Le plan Gratuit vous permet de créer jusqu'à 25 liens courts et 10 QR codes dynamiques avec 1 000 clics/scans mensuels et 7 jours d'historique de statistiques.",
    },
    {
      q: "Comment connecter mon nom de domaine personnalisé ?",
      a: "Rendez-vous dans Paramètres > Espaces de travail > Domaines personnalisés. Ajoutez un enregistrement CNAME pointant vers cname.blipzy.co dans votre zone DNS (Cloudflare, Namecheap, OVH, etc.).",
    },
    {
      q: "Les données de mes fichiers partagés sont-elles chiffrées ?",
      a: "Oui, tous vos fichiers téléversés bénéficient d'un stockage sécurisé chiffré AES-256 avec la possibilité d'ajouter un mot de passe et une date d'expiration.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
          Centre d&apos;Aide & Support
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Guides, foire aux questions et assistance technique pour tirer le meilleur de Blipzy.
        </p>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Liens Courts", desc: "Redirections et tags UTM", icon: Link2, href: "/app/links" },
          { title: "QR Codes", desc: "Styles, vCard et Wi-Fi", icon: QrCode, href: "/app/qr-codes" },
          { title: "Fichiers", desc: "Partages sécurisés", icon: Files, href: "/app/files" },
          { title: "Formulaires", desc: "Collecte de données", icon: FileSpreadsheet, href: "/app/forms" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] hover:border-neon-lime/40 transition-all group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime mb-2 group-hover:scale-105 transition-transform">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-xs text-[#F5F7FA]">{item.title}</h3>
              <p className="text-[10px] text-[#64748B] mt-0.5">{item.desc}</p>
            </Link>
          );
        })}
      </div>

      {/* FAQs Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <h2 className="text-base font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-neon-lime" /> Questions Fréquentes
        </h2>

        <div className="divide-y divide-[#1B2535]">
          {faqs.map((faq, idx) => (
            <div key={faq.q} className="py-3.5">
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left flex items-center justify-between text-xs font-semibold text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${activeFaq === idx ? "rotate-90 text-neon-lime" : "text-[#64748B]"}`}
                />
              </button>
              {activeFaq === idx && (
                <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed pr-4">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support Box */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0D1320] to-[#111827] border border-[#263247] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
            Besoin d&apos;une assistance personnalisée ?
          </h3>
          <p className="text-xs text-[#94A3B8]">
            Notre équipe de support répond sous 24h par email ou messagerie directe.
          </p>
        </div>

        <a
          href="mailto:support@blipzy.co"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shrink-0 shadow-[0_0_15px_rgba(199,255,0,0.15)]"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Contacter le support</span>
        </a>
      </div>
    </div>
  );
}
