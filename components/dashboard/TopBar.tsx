"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Search,
  Plus,
  Bell,
  HelpCircle,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  User,
  Settings,
  CreditCard,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";

export function TopBar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, activeWorkspace, showToast } = useDashboard();
  const { user, logout } = useAuth();

  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const createRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close popups on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (createRef.current && !createRef.current.contains(event.target as Node)) {
        setCreateMenuOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute breadcrumb title based on pathname
  const getPageTitle = () => {
    if (pathname === "/app/dashboard") return "Overview";
    if (pathname.startsWith("/app/links")) return "Links";
    if (pathname.startsWith("/app/qr-codes")) return "QR Codes";
    if (pathname.startsWith("/app/files")) return "Files";
    if (pathname.startsWith("/app/forms")) return "Forms";
    if (pathname.startsWith("/app/analytics")) return "Analytics";
    if (pathname.startsWith("/app/team")) return "Team";
    if (pathname.startsWith("/app/settings")) return "Settings";
    if (pathname.startsWith("/app/billing")) return "Billing";
    return "Dashboard";
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#080B12]/95 backdrop-blur-md border-b border-[#263247] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile Hamburger & Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
          aria-label="Toggle menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-[#64748B] truncate">
          <span className="hidden sm:inline-block font-medium text-[#94A3B8]">
            {user?.name ? `Espace ${user.name.split(" ")[0]}` : activeWorkspace}
          </span>
          <span className={`hidden sm:inline-block px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${
            (user?.plan || "FREE").toUpperCase() === "PRO"
              ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
              : (user?.plan || "FREE").toUpperCase() === "STARTER"
              ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
              : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
          }`}>
            {(user?.plan || "FREE").toUpperCase()}
          </span>
          <span className="hidden sm:inline-block">/</span>
          <span className="font-heading font-semibold text-sm text-[#F5F7FA]">
            {getPageTitle()}
          </span>
        </div>
      </div>

      {/* Center: Global Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Search links, files, forms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-[#2F6FFF]/50 transition-colors"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-[#64748B] bg-[#111827] rounded border border-[#263247]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Help Center Link */}
        <Link
          href="/app/help"
          className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center transition-colors hidden sm:flex"
          title="Centre d'aide"
        >
          <HelpCircle className="w-4 h-4" />
        </Link>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifMenuOpen(!notifMenuOpen)}
            className="relative w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neon-lime ring-2 ring-[#080B12]" />
          </button>

          {notifMenuOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#111827] border border-[#263247] shadow-2xl p-3 z-50 text-xs animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 border-b border-[#1B2535] mb-2">
                <span className="font-heading font-semibold text-[#F5F7FA]">
                  Notifications
                </span>
                <span className="text-[10px] text-neon-lime cursor-pointer hover:underline">
                  Tout marquer comme lu
                </span>
              </div>
              <div className="space-y-2">
                <div className="p-2 rounded-lg bg-[#0D1320] border border-[#263247]">
                  <p className="font-medium text-[#F5F7FA]">Nouveau palier atteint !</p>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5">
                    Votre lien « Promo Été 2026 » a dépassé 10 000 clics.
                  </p>
                  <span className="text-[9px] text-[#64748B] mt-1 block">Il y a 35 min</span>
                </div>
                <div className="p-2 rounded-lg bg-[#0D1320] border border-[#263247]">
                  <p className="font-medium text-[#F5F7FA]">Nouvelle réponse formulaire</p>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5">
                    1 candidat a soumis le formulaire « Beta Testeur ».
                  </p>
                  <span className="text-[9px] text-[#64748B] mt-1 block">Il y a 2h</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Create Button Menu */}
        <div className="relative" ref={createRef}>
          <button
            onClick={() => setCreateMenuOpen(!createMenuOpen)}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl bg-neon-lime text-obsidian font-heading font-semibold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_15px_rgba(199,255,0,0.2)]"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">Créer</span>
            <ChevronDown className="w-3 h-3 ml-0.5" />
          </button>

          {createMenuOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#111827] border border-[#263247] shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95">
              <Link
                href="/app/links/new"
                onClick={() => setCreateMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <Link2 className="w-4 h-4 text-neon-lime" />
                <span>Nouveau lien court</span>
              </Link>
              <Link
                href="/app/qr-codes/new"
                onClick={() => setCreateMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <QrCode className="w-4 h-4 text-signal-cyan" />
                <span>Nouveau QR code</span>
              </Link>
              <Link
                href="/app/files/upload"
                onClick={() => setCreateMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <Files className="w-4 h-4 text-[#8B5CF6]" />
                <span>Partager un fichier</span>
              </Link>
              <Link
                href="/app/forms/new"
                onClick={() => setCreateMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#F59E0B]" />
                <span>Créer un formulaire</span>
              </Link>
            </div>
          )}
        </div>

        {/* User Menu Dropdown */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="w-8 h-8 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime hover:border-neon-lime/40 transition-colors uppercase"
            aria-label="Menu utilisateur"
          >
            {user?.name ? user.name.substring(0, 2) : user?.email ? user.email.substring(0, 2) : "BZ"}
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#111827] border border-[#263247] shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-[#1B2535] mb-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                    {user?.name || "Membre Blipzy"}
                  </p>
                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${
                    (user?.plan || "FREE").toUpperCase() === "PRO"
                      ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                      : (user?.plan || "FREE").toUpperCase() === "STARTER"
                      ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                      : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
                  }`}>
                    {(user?.plan || "FREE").toUpperCase()}
                  </span>
                </div>
                <p className="text-[10px] text-[#64748B] truncate mt-0.5">
                  {user?.email || "Connecté"}
                </p>
              </div>

              <Link
                href="/app/settings/profile"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <User className="w-3.5 h-3.5 text-neon-lime" />
                Mon profil
              </Link>
              <Link
                href="/app/settings/workspace"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <Settings className="w-3.5 h-3.5 text-signal-cyan" />
                Paramètres workspace
              </Link>
              <Link
                href="/app/billing"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#8B5CF6]" />
                Facturation &amp; Plans
              </Link>

              <div className="my-1 border-t border-[#1B2535]" />

              <button
                type="button"
                onClick={async () => {
                  setUserMenuOpen(false);
                  showToast("Déconnexion en cours...", "info");
                  await logout();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors text-left cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
