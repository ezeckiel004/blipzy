"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Sun, Moon } from "lucide-react";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme, setTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isUserLoggedIn =
    mounted &&
    (isAuthenticated ||
      !!user ||
      (typeof window !== "undefined" && !!localStorage.getItem("blipzy_token")));

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.features, href: "/features" },
    { label: t.nav.solutions, href: "/solutions" },
    { label: t.nav.pricing, href: "/pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full pt-4 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-[#0D1320]/90 backdrop-blur-md px-4 py-2.5 sm:py-3 rounded-full border border-[#263247] shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 pl-1 group">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]">
            <Image
              src="/blipzy-icon.png"
              alt="Blipzy"
              width={44}
              height={44}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <span className="font-heading font-bold text-2xl tracking-tight text-[#F5F7FA]">
            Blipzy<span className="text-neon-lime">.</span>
          </span>
        </Link>

        {/* Center Pill Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#111827]/80 p-1 rounded-full border border-[#1B2535]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? "bg-neon-lime text-obsidian font-semibold shadow-sm scale-[1.02]"
                    : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#172033]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2.5 pr-1">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            type="button"
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#111827]/80 hover:bg-[#172033] border border-[#1B2535] text-xs font-semibold text-[#F5F7FA] transition-all hover:border-[#344158] cursor-pointer"
            title={
              theme === "dark"
                ? (language === "fr" ? "Passer en mode clair" : "Switch to light mode")
                : (language === "fr" ? "Passer en mode sombre" : "Switch to dark mode")
            }
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-400" />
            )}
          </button>

          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827]/80 hover:bg-[#172033] border border-[#1B2535] text-xs font-semibold text-[#F5F7FA] transition-all hover:border-[#344158] cursor-pointer"
            title={t.nav.switchLanguage}
            aria-label={t.nav.switchLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-neon-lime" />
            <span className="uppercase tracking-wider">{language}</span>
          </button>

          {isUserLoggedIn ? (
            <RollingTextButton
              href="/app/dashboard"
              size="sm"
              variant="primary"
            >
              {t.nav.myAccount}
            </RollingTextButton>
          ) : (
            <>
              <RollingTextButton
                href="/login"
                size="sm"
                variant="ghost"
              >
                {t.nav.login}
              </RollingTextButton>
              <RollingTextButton
                href="/register"
                size="sm"
                variant="primary"
              >
                {t.nav.signup}
              </RollingTextButton>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center gap-2">
          {/* Theme Toggle Mobile Quick Button */}
          <button
            onClick={toggleTheme}
            type="button"
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#111827] border border-[#263247] text-xs"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-400" />
            )}
          </button>

          {/* Language Toggle Mobile Quick Button */}
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#111827] border border-[#263247] text-xs font-bold text-neon-lime"
            aria-label={t.nav.switchLanguage}
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="uppercase">{language}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-lg bg-[#0D1320] rounded-3xl border border-[#263247] shadow-2xl p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-neon-lime text-obsidian font-bold"
                      : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between px-2 pt-3 border-t border-[#1B2535]">
            <span className="text-xs text-[#94A3B8] flex items-center gap-1.5 font-medium">
              <Globe className="w-3.5 h-3.5 text-neon-lime" />
              {t.nav.language}
            </span>
            <div className="flex items-center gap-1 bg-[#111827] p-1 rounded-full border border-[#263247]">
              <button
                type="button"
                onClick={() => setLanguage("fr")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === "fr"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === "en"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Theme Switcher */}
          <div className="flex items-center justify-between px-2 pt-3 border-t border-[#1B2535]">
            <span className="text-xs text-[#94A3B8] flex items-center gap-1.5 font-medium">
              {theme === "dark" ? (
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              )}
              {language === "fr" ? "Thème" : "Theme"}
            </span>
            <div className="flex items-center gap-1 bg-[#111827] p-1 rounded-full border border-[#263247]">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  theme === "light"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                <Sun className="w-3 h-3 text-amber-400" />
                <span>{language === "fr" ? "Clair" : "Light"}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  theme === "dark"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                <Moon className="w-3 h-3 text-indigo-400" />
                <span>{language === "fr" ? "Sombre" : "Dark"}</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-[#1B2535] flex flex-col gap-2.5">
            {isUserLoggedIn ? (
              <RollingTextButton
                href="/app/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                fullWidth
                size="md"
                variant="primary"
              >
                {t.nav.myAccount}
              </RollingTextButton>
            ) : (
              <>
                <RollingTextButton
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  fullWidth
                  size="md"
                  variant="secondary"
                >
                  {t.nav.login}
                </RollingTextButton>
                <RollingTextButton
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  fullWidth
                  size="md"
                  variant="primary"
                >
                  {t.nav.signup}
                </RollingTextButton>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
