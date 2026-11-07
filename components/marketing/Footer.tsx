"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, MessageCircle } from "lucide-react";
import { BlipzyLogo } from "./BlipzyLogo";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { language, setLanguage } = useLanguage();
  const isFr = language === "fr";

  return (
    <footer className="w-full bg-[#030611] [html.light_&]:bg-slate-100 text-[#94A3B8] [html.light_&]:text-[#64748B] pt-16 pb-12 border-t border-white/5 [html.light_&]:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-14 border-b border-white/5 [html.light_&]:border-slate-200">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <BlipzyLogo size="md" />

            <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] max-w-sm leading-relaxed">
              {isFr
                ? "L'infrastructure moderne de partage pour les commerçants, créateurs et entreprises. Liens courts, QR codes dynamiques, fichiers et formulaires sans code."
                : "The modern sharing and collection platform for merchants, creators and businesses. Short links, dynamic QR codes, secure files and forms."}
            </p>

            {/* Operational Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 [html.light_&]:text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{isFr ? "Tous les systèmes opérationnels (99.98%)" : "All systems operational (99.98%)"}</span>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 pt-2">
              <Globe className="w-4 h-4 text-[#0066FF]" />
              <div className="inline-flex items-center rounded-xl bg-white/[0.04] [html.light_&]:bg-white p-1 border border-white/10 [html.light_&]:border-slate-200 text-xs">
                <button
                  type="button"
                  onClick={() => setLanguage("fr")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "fr"
                      ? "bg-[#0066FF] text-white font-bold"
                      : "text-[#94A3B8] [html.light_&]:text-slate-600 hover:text-white [html.light_&:hover]:text-[#0F172A]"
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "en"
                      ? "bg-[#0066FF] text-white font-bold"
                      : "text-[#94A3B8] [html.light_&]:text-slate-600 hover:text-white [html.light_&:hover]:text-[#0F172A]"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* Col 1: Produit */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0F172A]">
              {isFr ? "Produit" : "Product"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/features" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Raccourcisseur d'URL" : "URL Shortener"}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "QR Codes Dynamiques" : "Dynamic QR Codes"}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Partage de Fichiers & PDF" : "File & PDF Sharing"}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Formulaires & Mode Examen" : "Forms & Exam Mode"}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline font-medium transition-colors">
                  {isFr ? "Tarifs & Essai 30j" : "Pricing & 30d Trial"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0F172A]">
              {isFr ? "Solutions" : "Solutions"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/solutions" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Boutiques & Vente WhatsApp" : "WhatsApp Commerce"}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Restaurants & Menus QR" : "Restaurants & QR Menus"}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Créateurs & Bio Instagram" : "Creators & Bio Links"}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Écoles, Tests & Formations" : "Schools & Assessment"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Support & Légal */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0F172A]">
              {isFr ? "Assistance & Légal" : "Support & Legal"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="https://wa.me/22900000000?text=Bonjour%20Blipzy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors inline-flex items-center gap-1.5 text-emerald-400 [html.light_&]:text-emerald-600 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{isFr ? "Support WhatsApp direct" : "WhatsApp Support"}</span>
                </a>
              </li>
              <li>
                <Link href="/app/dashboard" className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors">
                  {isFr ? "Espace Client Dashboard" : "Customer Dashboard"}
                </Link>
              </li>
              <li>
                <span className="text-[#64748B] cursor-default">
                  {isFr ? "Paiements sécurisés SebPay" : "Secure SebPay Payments"}
                </span>
              </li>
              <li>
                <span className="text-[#64748B] cursor-default">
                  {isFr ? "Protection des données" : "Data Protection"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} blipzy. {isFr ? "Tous droits réservés." : "All rights reserved."}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span>MTN Moov Wave Orange</span>
            <span>•</span>
            <Link
              href="/app/dashboard"
              className="text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{isFr ? "Accéder à l'application" : "Go to Web App"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
