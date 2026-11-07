"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme, setTheme } = useTheme();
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

  const navItems = [
    { label: language === "fr" ? "Fonctionnalités" : "Features", href: "/features" },
    { label: language === "fr" ? "Solutions" : "Solutions", href: "/solutions" },
    { label: language === "fr" ? "Tarifs" : "Pricing", href: "/pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0D16]/95 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
            : "bg-[#0D121F]/80 backdrop-blur-md border border-white/5 shadow-lg shadow-black/20"
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 p-1.5 transition-transform duration-200 group-hover:scale-105 shadow-sm">
              <Image
                src="/blipzy-icon.png"
                alt="Blipzy Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-[#F8FAFC]">
                Blipzy
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime mb-0.5 inline-block" />
            </div>
          </Link>

          {/* Discreet Status Pill */}
          <div className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{language === "fr" ? "Opérationnel" : "Systems Operational"}</span>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-150 ${
                  isActive
                    ? "bg-white/10 text-[#F8FAFC] font-semibold shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language Selector */}
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 text-xs font-semibold text-[#94A3B8] hover:text-[#F8FAFC] transition-all cursor-pointer"
            title={t.nav.switchLanguage}
            aria-label={t.nav.switchLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-neon-lime" />
            <span className="uppercase text-[11px] font-mono tracking-wider">{language}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            type="button"
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-all cursor-pointer"
            title={
              theme === "dark"
                ? (language === "fr" ? "Mode clair" : "Light mode")
                : (language === "fr" ? "Mode sombre" : "Dark mode")
            }
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-400" />
            )}
          </button>

          <div className="h-4 w-px bg-white/10 mx-1" />

          {isUserLoggedIn ? (
            <Link
              href="/app/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-all shadow-md shadow-neon-lime/10 active:scale-[0.98]"
            >
              <span>{t.nav.myAccount}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-all shadow-md shadow-neon-lime/10 active:scale-[0.98]"
              >
                <span>{language === "fr" ? "Essai gratuit 30j" : "Start free trial"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] font-bold text-neon-lime"
            aria-label={t.nav.switchLanguage}
          >
            <Globe className="w-3 h-3" />
            <span className="uppercase">{language}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05] transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-lg bg-[#0A0D16] rounded-2xl border border-white/10 shadow-2xl p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                pathname === "/"
                  ? "bg-white/10 text-[#F8FAFC] font-semibold"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.03]"
              }`}
            >
              {language === "fr" ? "Accueil" : "Home"}
            </Link>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white/10 text-[#F8FAFC] font-semibold"
                      : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.03]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/5 flex flex-col gap-2">
            {isUserLoggedIn ? (
              <Link
                href="/app/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-sm font-bold text-center hover:bg-lime-hover transition-colors shadow-md"
              >
                {t.nav.myAccount}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.05] border border-white/10 text-[#F8FAFC] text-sm font-semibold text-center hover:bg-white/[0.1] transition-colors"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-sm font-bold text-center hover:bg-lime-hover transition-colors shadow-md"
                >
                  {language === "fr" ? "Démarrer l'essai gratuit 30j" : "Start 30-day free trial"}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
