"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { BlipzyLogo } from "./BlipzyLogo";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { language, setLanguage } = useLanguage();
  const isFr = language === "fr";

  return (
    <footer className="w-full bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] text-[#CBD3E1] [html.light_&]:text-[#2B3350] pt-16 pb-12 border-t border-[#26304A] [html.light_&]:border-[#C8D0DE] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-14 border-b border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <BlipzyLogo size="md" href="/" />

            <p className="text-sm font-heading font-medium text-white [html.light_&]:text-[#0B0E1A]">
              {isFr ? "Chaque clic est un signal." : "Every click is a signal."}
            </p>

            <p className="text-xs text-[#CBD3E1]/80 [html.light_&]:text-[#5A6580] max-w-sm leading-relaxed font-sans">
              {isFr
                ? "Plateforme unifiée pour créer des liens courts, générer des QR codes dynamiques, partager des fichiers sécurisés et collecter des données via des formulaires intelligents."
                : "The unified platform to create short links, dynamic QR codes, secure files and smart forms for businesses and creators."}
            </p>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 pt-2">
              <Globe className="w-4 h-4 text-[#0070F3]" />
              <div className="inline-flex items-center rounded-xl bg-[#0F1424] [html.light_&]:bg-white p-1 border border-[#26304A] [html.light_&]:border-[#C8D0DE] text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setLanguage("fr")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "fr"
                      ? "bg-[#0070F3] text-white font-bold"
                      : "text-[#CBD3E1] [html.light_&]:text-[#5A6580] hover:text-white [html.light_&:hover]:text-[#0B0E1A]"
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    language === "en"
                      ? "bg-[#0070F3] text-white font-bold"
                      : "text-[#CBD3E1] [html.light_&]:text-[#5A6580] hover:text-white [html.light_&:hover]:text-[#0B0E1A]"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* Col 1: Produits */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0B0E1A]">
              {isFr ? "PRODUITS" : "PRODUCTS"}
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <Link href="/products/short-links" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Liens courts" : "Short Links"}
                </Link>
              </li>
              <li>
                <Link href="/products/qr-codes" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Codes QR dynamiques" : "Dynamic QR Codes"}
                </Link>
              </li>
              <li>
                <Link href="/products/file-sharing" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Partage de fichiers" : "File Sharing"}
                </Link>
              </li>
              <li>
                <Link href="/products/forms" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Formulaires en ligne" : "Online Forms"}
                </Link>
              </li>
              <li>
                <Link href="/products/exam-mode" className="text-[#0070F3] font-semibold hover:underline">
                  {isFr ? "Mode Examen certifié" : "Certified Exam Mode"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0B0E1A]">
              {isFr ? "SOLUTIONS" : "SOLUTIONS"}
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <Link href="/solutions/small-businesses" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Petites entreprises" : "Small Businesses"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/whatsapp-merchants" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Commerçants WhatsApp" : "WhatsApp Merchants"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/freelancers" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Indépendants & Créateurs" : "Freelancers & Creators"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/agencies" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Agences digitales" : "Digital Agencies"}
                </Link>
              </li>
              <li>
                <Link href="/solutions/education" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Écoles & Enseignants" : "Schools & Educators"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Ressources et Tarifs */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white [html.light_&]:text-[#0B0E1A]">
              {isFr ? "RESSOURCES & TARIFS" : "RESOURCES & PRICING"}
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <Link href="/pricing" className="text-[#0070F3] hover:underline font-semibold transition-colors">
                  {isFr ? "Tarifs (30j d'essai)" : "Pricing (30-day trial)"}
                </Link>
              </li>
              <li>
                <Link href="/resources/help-center" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Centre d'aide / FAQ" : "Help Center / FAQ"}
                </Link>
              </li>
              <li>
                <Link href="/resources/guides" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Guides & Tutoriels" : "Guides & Tutorials"}
                </Link>
              </li>
              <li className="pt-2 border-t border-[#26304A]/60 [html.light_&]:border-[#C8D0DE]">
                <Link href="/login" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "Connexion" : "Login"}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#0070F3] transition-colors">
                  {isFr ? "S'inscrire" : "Sign up"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Payment Methods, Terms & Privacy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#CBD3E1]/70 [html.light_&]:text-[#5A6580]">
          <p>© {new Date().getFullYear()} BLIPZY. {isFr ? "Tous droits réservés." : "All rights reserved."}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span>
              Mobile Money (MTN, Moov, Wave, Orange, Celtiis) · Cartes Bancaires
            </span>
            <span>·</span>
            <Link
              href="/app/dashboard"
              className="text-[#0070F3] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{isFr ? "Tableau de bord" : "Dashboard"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
