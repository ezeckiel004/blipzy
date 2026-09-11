"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { RollingTextButton } from "@/components/ui/RollingTextButton";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
                key={item.label}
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
        <div className="hidden md:flex items-center gap-2 pr-1">
          <RollingTextButton
            href="/login"
            size="sm"
            variant="ghost"
          >
            Log in
          </RollingTextButton>
          <RollingTextButton
            href="/register"
            size="sm"
            variant="primary"
          >
            Sign up
          </RollingTextButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-lg bg-[#0D1320] rounded-3xl border border-[#263247] shadow-2xl p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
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
          <div className="pt-3 border-t border-[#1B2535] flex flex-col gap-2.5">
            <RollingTextButton
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              fullWidth
              size="md"
              variant="secondary"
            >
              Log in
            </RollingTextButton>
            <RollingTextButton
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              fullWidth
              size="md"
              variant="primary"
            >
              Sign up
            </RollingTextButton>
          </div>
        </div>
      )}
    </header>
  );
}
