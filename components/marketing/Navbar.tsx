"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  ArrowRight,
  Globe,
  Link2,
  QrCode,
  FileText,
  Layers,
  Sparkles,
} from "lucide-react";
import { BlipzyLogo } from "./BlipzyLogo";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isUserLoggedIn =
    mounted &&
    (isAuthenticated ||
      !!user ||
      (typeof window !== "undefined" && !!localStorage.getItem("blipzy_token")));

  const isFr = language === "fr";

  const productsItems = [
    { title: isFr ? "Liens courts" : "Short Links", desc: isFr ? "URLs brandées et métriques" : "Branded URLs & deep metrics", href: "/features#links", icon: Link2 },
    { title: isFr ? "QR Codes dynamiques" : "Dynamic QR Codes", desc: isFr ? "Codes éditables et personnalisés" : "Vector editable & customized", href: "/features#qr", icon: QrCode },
    { title: isFr ? "Partage de fichiers" : "File Sharing", desc: isFr ? "Transfert sécurisé sans limite" : "Secure transfer without compression", href: "/features#files", icon: FileText },
    { title: isFr ? "Formulaires & Examens" : "Forms & Surveys", desc: isFr ? "Collecte et mode anti-triche" : "Online survey with proctoring", href: "/features#forms", icon: Layers },
  ];

  const solutionsItems = [
    { title: isFr ? "Créateurs & Influenceurs" : "Creators & Influencers", href: "/solutions#creators" },
    { title: isFr ? "Restaurants & Commerces" : "Restaurants & Retail", href: "/solutions#retail" },
    { title: isFr ? "Écoles & Formateurs" : "Education & Instructors", href: "/solutions#education" },
    { title: isFr ? "Entreprises & Agences" : "Enterprise & Agencies", href: "/solutions#enterprise" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 pt-4 pb-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-7 py-3 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#030712]/85 [html.light_&]:bg-white/90 backdrop-blur-xl border border-white/10 [html.light_&]:border-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.5)] [html.light_&]:shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Brand Logo matching reference */}
        <div className="flex items-center">
          <BlipzyLogo size="md" />
        </div>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#CBD5E1] [html.light_&]:text-[#475569]">
          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center gap-1.5 hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors py-1 focus:outline-none">
              <span>{isFr ? "Produits" : "Products"}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-transform" />
            </button>
            {openDropdown === "products" && (
              <div className="absolute top-full -left-4 w-72 pt-3 z-50">
                <div className="bg-[#0B1222]/95 [html.light_&]:bg-white backdrop-blur-xl border border-white/10 [html.light_&]:border-slate-200 rounded-2xl p-2.5 shadow-2xl">
                  {productsItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.06] [html.light_&:hover]:bg-slate-100 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#0066FF]/15 flex items-center justify-center text-[#38BDF8] shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white [html.light_&]:text-[#0F172A]">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#94A3B8] [html.light_&]:text-slate-500">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("solutions")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center gap-1.5 hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors py-1 focus:outline-none">
              <span>{isFr ? "Solutions" : "Solutions"}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform" />
            </button>
            {openDropdown === "solutions" && (
              <div className="absolute top-full -left-4 w-60 pt-3 z-50">
                <div className="bg-[#0B1222]/95 [html.light_&]:bg-white backdrop-blur-xl border border-white/10 [html.light_&]:border-slate-200 rounded-2xl p-2 shadow-2xl">
                  {solutionsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#CBD5E1] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#0F172A] hover:bg-white/[0.06] [html.light_&:hover]:bg-slate-100 transition-colors"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Resources link */}
          <Link
            href="/solutions"
            className="hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors"
          >
            {isFr ? "Ressources" : "Resources"}
          </Link>

          {/* Pricing link */}
          <Link
            href="/pricing"
            className={`hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors ${
              pathname === "/pricing" ? "text-white font-semibold [html.light_&]:text-[#0F172A]" : ""
            }`}
          >
            {isFr ? "Tarifs" : "Pricing"}
          </Link>
        </nav>

        {/* Right Action buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Subtle Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white [html.light_&:hover]:text-[#0F172A] hover:bg-white/10 [html.light_&:hover]:bg-slate-100 transition-colors"
          >
            {mounted && theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Subtle Language Toggle */}
          <button
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
            aria-label="Toggle language"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-[#94A3B8] hover:text-white [html.light_&:hover]:text-[#0F172A] hover:bg-white/10 [html.light_&:hover]:bg-slate-100 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Sign In link */}
          {isUserLoggedIn ? (
            <Link
              href="/app/dashboard"
              className="text-sm font-medium text-[#CBD5E1] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors hidden sm:inline-block"
            >
              {isFr ? "Tableau de bord" : "Dashboard"}
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium text-[#CBD5E1] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors hidden sm:inline-block"
            >
              {isFr ? "Connexion" : "Sign in"}
            </Link>
          )}

          {/* Get Started Pill Button matching reference image */}
          <Link
            href={isUserLoggedIn ? "/app/dashboard" : "/register"}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0055DD] hover:to-[#0088EE] text-white text-sm font-semibold shadow-[0_0_20px_rgba(0,102,255,0.4)] hover:shadow-[0_0_28px_rgba(0,102,255,0.65)] transition-all duration-200 active:scale-95"
          >
            <span>{isUserLoggedIn ? (isFr ? "Accéder" : "Enter App") : (isFr ? "Commencer" : "Get Started")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Mobile menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#CBD5E1] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#0F172A]"
            aria-label="Open mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-5 rounded-2xl bg-[#0B1222]/95 [html.light_&]:bg-white backdrop-blur-2xl border border-white/10 [html.light_&]:border-slate-200 shadow-2xl">
          <div className="flex flex-col gap-3">
            <Link
              href="/features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-white [html.light_&]:text-[#0F172A] py-2 border-b border-white/5 [html.light_&]:border-slate-100"
            >
              {isFr ? "Produits & Fonctionnalités" : "Products & Features"}
            </Link>
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-white [html.light_&]:text-[#0F172A] py-2 border-b border-white/5 [html.light_&]:border-slate-100"
            >
              {isFr ? "Solutions" : "Solutions"}
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-white [html.light_&]:text-[#0F172A] py-2 border-b border-white/5 [html.light_&]:border-slate-100"
            >
              {isFr ? "Tarifs" : "Pricing"}
            </Link>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-[#94A3B8] [html.light_&]:text-slate-500">
                {isFr ? "Langue" : "Language"}
              </span>
              <button
                onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                className="text-sm font-semibold text-white [html.light_&]:text-[#0F172A] px-3 py-1 rounded-lg bg-white/10 [html.light_&]:bg-slate-100"
              >
                {language === "fr" ? "Français (FR)" : "English (EN)"}
              </button>
            </div>
            {!isUserLoggedIn && (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 block text-center py-2.5 rounded-xl border border-white/10 [html.light_&]:border-slate-200 text-white [html.light_&]:text-[#0F172A] font-medium"
              >
                {isFr ? "Se connecter" : "Sign in"}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
