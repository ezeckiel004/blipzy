"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <footer className="w-full bg-[#080B12] text-[#94A3B8] pt-16 pb-12 border-t border-[#1B2535]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-16 border-b border-[#1B2535]">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]">
                <Image
                  src="/blipzy-icon.png"
                  alt="Blipzy"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-[#F5F7FA]">
                Blipzy<span className="text-neon-lime">.</span>
              </span>
            </Link>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              {t.footer.brandDesc}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-xs text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime" />
              {t.footer.tagline}
            </div>

            {/* Language Selector in Footer */}
            <div className="flex items-center gap-2 pt-2">
              <Globe className="w-4 h-4 text-neon-lime" />
              <div className="inline-flex items-center rounded-lg bg-[#0D1320] p-1 border border-[#263247] text-xs">
                <button
                  type="button"
                  onClick={() => setLanguage("fr")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    language === "fr"
                      ? "bg-neon-lime text-obsidian font-bold"
                      : "text-[#94A3B8] hover:text-[#F5F7FA]"
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    language === "en"
                      ? "bg-neon-lime text-obsidian font-bold"
                      : "text-[#94A3B8] hover:text-[#F5F7FA]"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* Col 1: Produit */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              {t.footer.colProduct}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.shortLinks}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.qrCodes}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.fileSharing}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.onlineForms}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.pricingPlans}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              {t.footer.colSolutions}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.localBusiness}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.eventsCommunities}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.agenciesCreators}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.schoolsNGOs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Entreprise & Légal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              {t.footer.colCompany}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.contactSupport}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F5F7FA] transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} {t.footer.allRightsReserved}</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              {t.footer.designedFor}
            </span>
            <Link
              href="/app/dashboard"
              className="text-neon-lime hover:underline font-semibold inline-flex items-center gap-1"
            >
              {t.footer.goToApp}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
