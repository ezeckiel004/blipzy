"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Sun,
  Moon,
  Globe,
  ArrowRight,
  Menu,
  X,
  Link2,
  QrCode,
  FileText,
  Layers,
  ShieldCheck,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Building2,
  GraduationCap,
  Users,
  HelpCircle,
  BookOpen,
  Newspaper,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BlipzyLogo } from "./BlipzyLogo";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";
import { dropdownVariants } from "@/lib/motionVariants";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (dropdown: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isFr = language === "fr";

  const isUserLoggedIn =
    mounted &&
    (isAuthenticated ||
      !!user ||
      (typeof window !== "undefined" && !!localStorage.getItem("blipzy_token")));

  const productsItems = [
    {
      label: isFr ? "Tous les produits" : "All Products",
      desc: isFr ? "Vue d'ensemble de la plateforme" : "Complete platform overview",
      href: "/products",
      icon: Sparkles,
      highlight: true,
    },
    {
      label: isFr ? "Liens courts" : "Short Links",
      desc: isFr ? "Liens personnalisés et traçables" : "Clean, custom branded links",
      href: "/products/short-links",
      icon: Link2,
    },
    {
      label: isFr ? "Codes QR dynamiques" : "QR Codes",
      desc: isFr ? "QR vectoriels modifiables à distance" : "Dynamic editable physical QR codes",
      href: "/products/qr-codes",
      icon: QrCode,
    },
    {
      label: isFr ? "Partage de fichiers" : "File Sharing",
      desc: isFr ? "Transfert sans compression jusqu'à 2 Go" : "Fast lossless file delivery",
      href: "/products/file-sharing",
      icon: FileText,
    },
    {
      label: isFr ? "Formulaires en ligne" : "Online Forms",
      desc: isFr ? "Collecte d'informations et réponses" : "Information collection & surveys",
      href: "/products/forms",
      icon: Layers,
    },
    {
      label: isFr ? "Mode Examen" : "Exam Mode",
      desc: isFr ? "Surveillance anti-triche certifiée" : "Anti-cheat certified testing",
      href: "/products/exam-mode",
      icon: ShieldCheck,
      badge: "Pro/Biz",
    },
  ];

  const solutionsItems = [
    {
      label: isFr ? "Petites entreprises" : "Small Businesses",
      desc: isFr ? "Catalogues et ressources client" : "Catalogs & client resources",
      href: "/solutions/small-businesses",
      icon: ShoppingBag,
    },
    {
      label: isFr ? "Commerçants WhatsApp" : "WhatsApp Merchants",
      desc: isFr ? "Vente et commandes simplifiées" : "Streamline chat sales",
      href: "/solutions/whatsapp-merchants",
      icon: MessageCircle,
    },
    {
      label: isFr ? "Indépendants & Créateurs" : "Freelancers & Creators",
      desc: isFr ? "Lien bio et distribution rapide" : "Centralize and share work",
      href: "/solutions/freelancers",
      icon: Sparkles,
    },
    {
      label: isFr ? "Agences digitales" : "Digital Agencies",
      desc: isFr ? "Gestion multi-clients centralisée" : "Client sharing workflows",
      href: "/solutions/agencies",
      icon: Building2,
    },
    {
      label: isFr ? "Écoles & Enseignants" : "Schools & Educators",
      desc: isFr ? "Partage de cours et évaluations" : "Coursework & assessments",
      href: "/solutions/education",
      icon: GraduationCap,
    },
    {
      label: isFr ? "Organisateurs & Communautés" : "Event Organizers & Communities",
      desc: isFr ? "Informations événementielles et fiches" : "Distribute event information",
      href: "/solutions/events-communities",
      icon: Users,
    },
  ];

  const resourcesItems = [
    {
      label: isFr ? "Centre d'aide / FAQ" : "Help Center / FAQ",
      desc: isFr ? "Réponses aux questions fréquentes" : "Answers to common questions",
      href: "/resources/help-center",
      icon: HelpCircle,
    },
    {
      label: isFr ? "Guides & Tutoriels" : "Guides & Tutorials",
      desc: isFr ? "Apprenez à maximiser vos partages" : "Step-by-step practical guides",
      href: "/resources/guides",
      icon: BookOpen,
    },
    {
      label: isFr ? "Blog / Actualités" : "Blog / Insights",
      desc: isFr ? "Tendances QR, marketing et conversion" : "Articles on sharing and growth",
      href: "/resources/blog",
      icon: Newspaper,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 pt-3 pb-2 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-7 py-2.5 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#071426]/90 [html.light_&]:bg-white/95 backdrop-blur-xl border border-white/10 [html.light_&]:border-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.5)] [html.light_&]:shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
            : "bg-[#071426]/40 [html.light_&]:bg-white/70 backdrop-blur-md border border-white/5 [html.light_&]:border-slate-200/60"
        }`}
      >
        {/* LEFT: Logo serves as Home link */}
        <div className="flex items-center">
          <BlipzyLogo size="md" href="/" />
        </div>

        {/* CENTER: Required Navigation Items */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#94A3B8] [html.light_&]:text-[#475569]">
          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("products")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`flex items-center gap-1.5 hover:text-white [html.light_&:hover]:text-[#071426] transition-colors py-1 focus:outline-none cursor-pointer ${
                pathname.startsWith("/products") ? "text-white [html.light_&]:text-[#071426] font-semibold" : ""
              }`}
            >
              <span>{isFr ? "Produits" : "Products"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === "products" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "products" && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-full -left-6 w-80 pt-3 z-50 pointer-events-auto"
                >
                  <div className="bg-[#0B1C33]/98 [html.light_&]:bg-white backdrop-blur-2xl border border-white/10 [html.light_&]:border-slate-200 rounded-2xl p-2.5 shadow-2xl space-y-1">
                    {productsItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.06] [html.light_&:hover]:bg-slate-100 transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 flex items-center justify-center text-[#45B8F5] shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-white [html.light_&]:text-[#071426] group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#2563EB]/20 text-[#45B8F5] font-semibold">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] truncate">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("solutions")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`flex items-center gap-1.5 hover:text-white [html.light_&:hover]:text-[#071426] transition-colors py-1 focus:outline-none cursor-pointer ${
                pathname.startsWith("/solutions") ? "text-white [html.light_&]:text-[#071426] font-semibold" : ""
              }`}
            >
              <span>{isFr ? "Solutions" : "Solutions"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "solutions" && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-full -left-12 w-88 pt-3 z-50 pointer-events-auto"
                >
                  <div className="bg-[#0B1C33]/98 [html.light_&]:bg-white backdrop-blur-2xl border border-white/10 [html.light_&]:border-slate-200 rounded-2xl p-2.5 shadow-2xl space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#64748B] border-b border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                      <span>{isFr ? "Par profil d'usage" : "By Audience"}</span>
                      <Link
                        href="/solutions"
                        onClick={() => setActiveDropdown(null)}
                        className="text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline normal-case font-sans font-medium"
                      >
                        {isFr ? "Vue d'ensemble →" : "Overview →"}
                      </Link>
                    </div>
                    {solutionsItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/[0.06] [html.light_&:hover]:bg-slate-100 transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-white/[0.04] [html.light_&]:bg-slate-100 flex items-center justify-center text-[#45B8F5] [html.light_&]:text-[#2563EB] shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-white [html.light_&]:text-[#071426] block group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                              {item.desc}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("resources")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`flex items-center gap-1.5 hover:text-white [html.light_&:hover]:text-[#071426] transition-colors py-1 focus:outline-none cursor-pointer ${
                pathname.startsWith("/resources") ? "text-white [html.light_&]:text-[#071426] font-semibold" : ""
              }`}
            >
              <span>{isFr ? "Ressources" : "Resources"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "resources" && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-full -left-12 w-80 pt-3 z-50 pointer-events-auto"
                >
                  <div className="bg-[#0B1C33]/98 [html.light_&]:bg-white backdrop-blur-2xl border border-white/10 [html.light_&]:border-slate-200 rounded-2xl p-2.5 shadow-2xl space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#64748B] border-b border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                      <span>{isFr ? "Centre de connaissances" : "Knowledge Base"}</span>
                      <Link
                        href="/resources"
                        onClick={() => setActiveDropdown(null)}
                        className="text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline normal-case font-sans font-medium"
                      >
                        {isFr ? "Hub →" : "Hub →"}
                      </Link>
                    </div>
                    {resourcesItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.06] [html.light_&:hover]:bg-slate-100 transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 flex items-center justify-center text-[#45B8F5] shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-white [html.light_&]:text-[#071426] block group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B]">
                              {item.desc}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pricing Direct Link */}
          <Link
            href="/pricing"
            className={`hover:text-white [html.light_&:hover]:text-[#071426] transition-colors ${
              pathname === "/pricing" ? "text-white [html.light_&]:text-[#071426] font-semibold" : ""
            }`}
          >
            {isFr ? "Tarifs" : "Pricing"}
          </Link>
        </nav>

        {/* RIGHT: Login, Sign Up, Get Started & Utilities */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Subtle Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-white [html.light_&:hover]:text-[#071426] hover:bg-white/10 [html.light_&:hover]:bg-slate-100 transition-colors cursor-pointer"
          >
            {mounted && theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
            aria-label="Toggle language"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-[#94A3B8] hover:text-white [html.light_&:hover]:text-[#071426] hover:bg-white/10 [html.light_&:hover]:bg-slate-100 transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* LOGIN Link */}
          <Link
            href={isUserLoggedIn ? "/app/dashboard" : "/login"}
            className="text-xs sm:text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#071426] transition-colors hidden md:inline-block"
          >
            {isUserLoggedIn ? (isFr ? "Tableau de bord" : "Dashboard") : (isFr ? "Connexion" : "Login")}
          </Link>

          {/* SIGN UP Link */}
          {!isUserLoggedIn && (
            <Link
              href="/register"
              className="text-xs sm:text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#071426] transition-colors hidden sm:inline-block"
            >
              {isFr ? "S'inscrire" : "Sign up"}
            </Link>
          )}

          {/* GET STARTED Primary CTA Button (hidden on mobile, placed inside offcanvas drawer on mobile) */}
          <Link
            href="https://blipzy-ecru.vercel.app/register"
            className="hidden md:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_28px_rgba(37,99,235,0.65)] transition-all duration-200 active:scale-95"
          >
            <span>{isFr ? "Commencer" : "Get Started"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#94A3B8] [html.light_&]:text-[#475569] hover:text-white [html.light_&:hover]:text-[#071426] focus:outline-none"
            aria-label="Open mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-2 p-5 rounded-3xl bg-[#071426]/98 [html.light_&]:bg-white backdrop-blur-2xl border border-white/10 [html.light_&]:border-slate-200 shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {/* Products Group */}
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] block mb-2">
                  {isFr ? "Produits" : "Products"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {productsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs text-white [html.light_&]:text-[#071426] p-2 rounded-xl bg-white/[0.03] [html.light_&]:bg-slate-100 flex items-center gap-2"
                    >
                      <item.icon className="w-3.5 h-3.5 text-[#45B8F5]" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Solutions Group */}
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] block mb-2">
                  {isFr ? "Solutions" : "Solutions"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {solutionsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs text-white [html.light_&]:text-[#071426] p-2 rounded-xl bg-white/[0.03] [html.light_&]:bg-slate-100 flex items-center gap-2"
                    >
                      <item.icon className="w-3.5 h-3.5 text-[#45B8F5]" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Resources Group */}
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] block mb-2">
                  {isFr ? "Ressources" : "Resources"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {resourcesItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs text-white [html.light_&]:text-[#071426] p-2 rounded-xl bg-white/[0.03] [html.light_&]:bg-slate-100 flex items-center gap-2"
                    >
                      <item.icon className="w-3.5 h-3.5 text-[#45B8F5]" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Pricing Link */}
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-white [html.light_&]:text-[#071426] py-2 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between"
              >
                <span>{isFr ? "Tarifs" : "Pricing"}</span>
                <span className="text-xs text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                  {isFr ? "30 jours offerts" : "30-day trial"}
                </span>
              </Link>

              {/* Mobile Auth and Language Controls */}
              <div className="pt-2 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                  className="text-xs font-semibold text-white [html.light_&]:text-[#071426] px-3 py-1.5 rounded-lg bg-white/10 [html.light_&]:bg-slate-100 flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-[#45B8F5]" />
                  <span>{language === "fr" ? "Français" : "English"}</span>
                </button>

                <div className="flex items-center gap-2">
                  <Link
                    href={isUserLoggedIn ? "/app/dashboard" : "/login"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-medium text-[#94A3B8] [html.light_&]:text-[#475569] px-3 py-1.5"
                  >
                    {isUserLoggedIn ? (isFr ? "Tableau de bord" : "Dashboard") : (isFr ? "Connexion" : "Login")}
                  </Link>
                  {!isUserLoggedIn && (
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-semibold text-white px-3.5 py-1.5 rounded-full bg-white/10 [html.light_&]:bg-slate-200 [html.light_&]:text-[#071426]"
                    >
                      {isFr ? "S'inscrire" : "Sign up"}
                    </Link>
                  )}
                </div>
              </div>

              {/* Mobile Offcanvas Get Started Primary CTA Button */}
              <div className="pt-3">
                <Link
                  href="https://blipzy-ecru.vercel.app/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all"
                >
                  <span>{isFr ? "Commencer gratuitement" : "Get Started"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
