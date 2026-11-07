"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, MessageCircle, Mail, ShieldCheck } from "lucide-react";
import { BlipzyLogo } from "./BlipzyLogo";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { language, setLanguage } = useLanguage();
  const isFr = language === "fr";

  return (
    <footer className="w-full bg-[#050E1B] [html.light_&]:bg-slate-100 text-[#94A3B8] [html.light_&]:text-[#64748B] pt-16 pb-12 border-t border-white/5 [html.light_&]:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-14 border-b border-white/5 [html.light_&]:border-slate-200">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <BlipzyLogo size="md" href="/" />

            <p className="text-sm font-medium text-white [html.light_&]:text-[#071426]">
              {isFr ? "Un seul lien. Plus de possibilités." : "One link. More possibilities."}
            </p>

            <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] max-w-sm leading-relaxed">
              {isFr
                ? "Plateforme unifiée pour créer des liens courts, générer des QR codes dynamiques, partager des fichiers sécurisés et collecter des données via des formulaires intelligents."
                : "The unified platform to create short links, dynamic QR codes, secure files and smart forms for growing businesses, creators and educators."}
            </p>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 pt-2">
              <Globe className="w-4 h-4 text-[#2563EB]" />
              <div className="inline-flex items-center rounded-xl bg-white/[0.04] [html.light_&]:bg-white p-1 border border-white/10 [html.light_&]:border-slate-200 text-xs">
                <button
                  type="button"
                  onClick={() => setLanguage("fr")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "fr"
                      ? "bg-[#2563EB] text-white font-bold"
                      : "text-[#94A3B8] [html.light_&]:text-slate-600 hover:text-white [html.light_&:hover]:text-[#071426]"
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "en"
                      ? "bg-[#2563EB] text-white font-bold"
                      : "text-[#94A3B8] [html.light_&]:text-slate-600 hover:text-white [html.light_&:hover]:text-[#071426]"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* Col 1: Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#071426]">
              {isFr ? "Produits" : "Products"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/products" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors font-medium">
                  {isFr ? "Tous les produits" : "All Products"}
                </Link>
              </li>
              <li>
                <Link href="/products/short-links" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Liens courts" : "Short Links"}
                </Link>
              </li>
              <li>
                <Link href="/products/qr-codes" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Codes QR dynamiques" : "Dynamic QR Codes"}
                </Link>
              </li>
              <li>
                <Link href="/products/file-sharing" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Partage de fichiers" : "File Sharing"}
                </Link>
              </li>
              <li>
                <Link href="/products/forms" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Formulaires en ligne" : "Online Forms"}
                </Link>
              </li>
              <li>
                <Link href="/products/exam-mode" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                  {isFr ? "Mode Examen certifié" : "Certified Exam Mode"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#071426]">
              {isFr ? "Solutions" : "Solutions"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/solutions" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors font-medium">
                  {isFr ? "Vue d'ensemble" : "Overview"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/small-businesses" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Petites entreprises" : "Small Businesses"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/whatsapp-merchants" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Commerçants WhatsApp" : "WhatsApp Merchants"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/freelancers" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Indépendants & Créateurs" : "Freelancers & Creators"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/agencies" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Agences digitales" : "Digital Agencies"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/education" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Écoles & Enseignants" : "Schools & Educators"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/events-communities" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Événements & Communautés" : "Events & Communities"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Pricing */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#071426]">
              {isFr ? "Ressources & Tarifs" : "Resources & Pricing"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/pricing" className="text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline font-semibold transition-colors">
                  {isFr ? "Tarifs (30j d'essai)" : "Pricing (30-day trial)"}
                </Link>
              </li>
              <li>
                <Link href="/resources/help-center" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Centre d'aide / FAQ" : "Help Center / FAQ"}
                </Link>
              </li>
              <li>
                <Link href="/resources/guides" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Guides & Tutoriels" : "Guides & Tutorials"}
                </Link>
              </li>
              <li>
                <Link href="/resources/blog" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Blog / Insights" : "Blog / Insights"}
                </Link>
              </li>
              <li className="pt-2 border-t border-white/5 [html.light_&]:border-slate-200">
                <Link href="/login" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "Connexion" : "Login"}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white [html.light_&:hover]:text-[#071426] transition-colors">
                  {isFr ? "S'inscrire" : "Sign up"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Payment Methods, Terms & Privacy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} BLIPZY. {isFr ? "Tous droits réservés." : "All rights reserved."}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-mono text-[11px] text-[#94A3B8] [html.light_&]:text-[#64748B]">
              Mobile Money (MTN, Moov, Wave, Orange) • Carte Bancaire
            </span>
            <span>•</span>
            <Link
              href="/app/dashboard"
              className="text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{isFr ? "Accéder à l'application" : "Go to App"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
