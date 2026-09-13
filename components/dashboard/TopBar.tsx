"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  X,
  Loader2,
  Layers,
  ExternalLink,
  CornerDownLeft,
  BarChart3,
  FileText,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { searchApi, GlobalSearchResponse } from "@/lib/searchApi";

interface NavShortcut {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  type: "page" | "action";
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const QUICK_SHORTCUTS: NavShortcut[] = [
  { id: "p-dash", title: "Tableau de bord", subtitle: "Vue d'ensemble et statistiques", url: "/app/dashboard", type: "page", icon: Layers },
  { id: "p-links", title: "Liens courts", subtitle: "Gérer et suivre vos liens", url: "/app/links", type: "page", icon: Link2 },
  { id: "p-qr", title: "QR Codes", subtitle: "Codes QR dynamiques et statiques", url: "/app/qr-codes", type: "page", icon: QrCode },
  { id: "p-files", title: "Fichiers & Albums", subtitle: "Vos fichiers et albums partagés", url: "/app/files", type: "page", icon: Files },
  { id: "p-forms", title: "Formulaires", subtitle: "Collecte de données et réponses", url: "/app/forms", type: "page", icon: FileSpreadsheet },
  { id: "p-analytics", title: "Statistiques & Analytics", subtitle: "Rapports de clics et conversions", url: "/app/analytics", type: "page", icon: BarChart3 },
  { id: "a-new-link", title: "Nouveau lien court", subtitle: "Créer un lien de redirection", url: "/app/links/new", type: "action", icon: Plus, badge: "Créer" },
  { id: "a-new-qr", title: "Nouveau QR Code", subtitle: "Générer un QR code personnalisé", url: "/app/qr-codes/new", type: "action", icon: Plus, badge: "Créer" },
  { id: "a-upload-file", title: "Partager un fichier", subtitle: "Téléverser fichier ou album", url: "/app/files/upload", type: "action", icon: Plus, badge: "Créer" },
  { id: "a-new-form", title: "Créer un formulaire", subtitle: "Nouveau formulaire interactif", url: "/app/forms/new", type: "action", icon: Plus, badge: "Créer" },
  { id: "p-profile", title: "Mon profil", subtitle: "Informations et sécurité du compte", url: "/app/settings/profile", type: "page", icon: User },
  { id: "p-workspace", title: "Paramètres Workspace", subtitle: "Membres et configuration", url: "/app/settings/workspace", type: "page", icon: Settings },
  { id: "p-billing", title: "Facturation & Plans", subtitle: "Gérer votre abonnement", url: "/app/billing", type: "page", icon: CreditCard },
  { id: "p-help", title: "Centre d'aide", subtitle: "Support et documentation", url: "/app/help", type: "page", icon: HelpCircle },
];

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, setSidebarOpen, activeWorkspace, showToast } = useDashboard();
  const { user, logout } = useAuth();

  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<GlobalSearchResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const createRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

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
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Global Keyboard Shortcut ⌘K / Ctrl+K & Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchFocused(true);
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          searchInputRef.current.select();
        }
      }
      if (e.key === "Escape") {
        setIsSearchFocused(false);
        setMobileSearchOpen(false);
        if (searchInputRef.current) searchInputRef.current.blur();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Live Search Effect with Debounce
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timeoutId = setTimeout(async () => {
      try {
        const res = await searchApi.search(q);
        setSearchResults(res);
        setSelectedIndex(0);
      } catch (err) {
        console.error("Search failed:", err);
      } finally {
        setIsSearching(false);
      }
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Compute filtered quick navigation shortcuts
  const filteredShortcuts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return QUICK_SHORTCUTS;
    return QUICK_SHORTCUTS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Flatten currently visible list for keyboard navigation
  const flatNavList = useMemo(() => {
    const list: { id: string; url: string }[] = [];
    if (!searchQuery.trim()) {
      return QUICK_SHORTCUTS.map((s) => ({ id: s.id, url: s.url }));
    }
    if (searchResults?.links?.length) {
      list.push(...searchResults.links.map((l) => ({ id: `link-${l.id}`, url: l.url })));
    }
    if (searchResults?.qrCodes?.length) {
      list.push(...searchResults.qrCodes.map((q) => ({ id: `qr-${q.id}`, url: q.url })));
    }
    if (searchResults?.files?.length) {
      list.push(...searchResults.files.map((f) => ({ id: `file-${f.id}`, url: f.url })));
    }
    if (searchResults?.albums?.length) {
      list.push(...searchResults.albums.map((a) => ({ id: `album-${a.id}`, url: a.url })));
    }
    if (searchResults?.forms?.length) {
      list.push(...searchResults.forms.map((f) => ({ id: `form-${f.id}`, url: f.url })));
    }
    if (filteredShortcuts.length > 0) {
      list.push(...filteredShortcuts.map((s) => ({ id: s.id, url: s.url })));
    }
    return list;
  }, [searchQuery, searchResults, filteredShortcuts]);

  const handleNavigate = (url: string) => {
    setIsSearchFocused(false);
    setMobileSearchOpen(false);
    setSearchQuery("");
    router.push(url);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (flatNavList.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatNavList.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatNavList.length) % flatNavList.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatNavList[selectedIndex] || flatNavList[0];
      if (target) {
        handleNavigate(target.url);
      }
    }
  };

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

  const hasAnyResults =
    searchResults &&
    (searchResults.links.length > 0 ||
      searchResults.qrCodes.length > 0 ||
      searchResults.files.length > 0 ||
      searchResults.albums.length > 0 ||
      searchResults.forms.length > 0);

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
          <span
            className={`hidden sm:inline-block px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${
              (user?.plan || "FREE").toUpperCase() === "PRO"
                ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                : (user?.plan || "FREE").toUpperCase() === "STARTER"
                ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
            }`}
          >
            {(user?.plan || "FREE").toUpperCase()}
          </span>
          <span className="hidden sm:inline-block">/</span>
          <span className="font-heading font-semibold text-sm text-[#F5F7FA]">
            {getPageTitle()}
          </span>
        </div>
      </div>

      {/* Center: Global Functional Search Bar */}
      <div className="hidden md:flex flex-1 max-w-lg mx-4 relative" ref={searchContainerRef}>
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Rechercher des liens, QR codes, fichiers, formulaires..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onKeyDown={handleInputKeyDown}
            className="w-full pl-10 pr-16 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/50 focus:ring-1 focus:ring-neon-lime/20 transition-all shadow-inner"
          />

          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {isSearching ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-neon-lime" />
            ) : searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                className="p-1 rounded-md text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                title="Effacer"
              >
                <X className="w-3 h-3" />
              </button>
            ) : null}

            <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-[#64748B] bg-[#111827] rounded border border-[#263247] select-none pointer-events-none">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Search Results Dropdown Popover */}
        {isSearchFocused && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-[#0D1320] border border-[#263247] shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl z-50 max-h-[75vh] overflow-y-auto divide-y divide-[#1B2535] animate-in fade-in zoom-in-95 duration-150">
            {/* 1. Results Loading State */}
            {isSearching && !searchResults && (
              <div className="p-6 text-center text-xs text-[#94A3B8] flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-neon-lime" />
                <span>Recherche dans votre espace Blipzy...</span>
              </div>
            )}

            {/* 2. Results Found */}
            {searchQuery.trim() && (
              <>
                {/* Liens courts */}
                {searchResults && searchResults.links.length > 0 && (
                  <div className="p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <Link2 className="w-3 h-3 text-neon-lime" />
                      <span>Liens Courts ({searchResults.links.length})</span>
                    </div>
                    {searchResults.links.map((link, idx) => {
                      const itemIndex = idx;
                      const isSelected = flatNavList[selectedIndex]?.id === `link-${link.id}`;
                      return (
                        <button
                          key={link.id}
                          onClick={() => handleNavigate(link.url)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                            isSelected ? "bg-[#151C2B] text-neon-lime" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime shrink-0">
                              <Link2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-neon-lime transition-colors">
                                {link.title}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate font-mono">
                                /r/{link.slug} • {link.subtitle}
                              </p>
                            </div>
                          </div>
                          {link.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-[#94A3B8] shrink-0 ml-2">
                              {link.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* QR Codes */}
                {searchResults && searchResults.qrCodes.length > 0 && (
                  <div className="p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <QrCode className="w-3 h-3 text-signal-cyan" />
                      <span>QR Codes ({searchResults.qrCodes.length})</span>
                    </div>
                    {searchResults.qrCodes.map((qr) => {
                      const isSelected = flatNavList[selectedIndex]?.id === `qr-${qr.id}`;
                      return (
                        <button
                          key={qr.id}
                          onClick={() => handleNavigate(qr.url)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                            isSelected ? "bg-[#151C2B] text-signal-cyan" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-signal-cyan/10 border border-signal-cyan/20 flex items-center justify-center text-signal-cyan shrink-0">
                              <QrCode className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-signal-cyan transition-colors">
                                {qr.title}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate font-mono">
                                Type : {qr.qrType || "URL"} • {qr.subtitle}
                              </p>
                            </div>
                          </div>
                          {qr.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-[#94A3B8] shrink-0 ml-2">
                              {qr.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Fichiers */}
                {searchResults && searchResults.files.length > 0 && (
                  <div className="p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <Files className="w-3 h-3 text-[#8B5CF6]" />
                      <span>Fichiers Partagés ({searchResults.files.length})</span>
                    </div>
                    {searchResults.files.map((file) => {
                      const isSelected = flatNavList[selectedIndex]?.id === `file-${file.id}`;
                      return (
                        <button
                          key={file.id}
                          onClick={() => handleNavigate(file.url)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                            isSelected ? "bg-[#151C2B] text-[#8B5CF6]" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] shrink-0">
                              <Files className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-[#8B5CF6] transition-colors">
                                {file.title}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate font-mono">
                                {file.subtitle} {file.fileSize ? `• ${formatBytes(file.fileSize)}` : ""}
                              </p>
                            </div>
                          </div>
                          {file.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-[#94A3B8] shrink-0 ml-2">
                              {file.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Albums */}
                {searchResults && searchResults.albums.length > 0 && (
                  <div className="p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <Layers className="w-3 h-3 text-amber-400" />
                      <span>Albums ({searchResults.albums.length})</span>
                    </div>
                    {searchResults.albums.map((album) => {
                      const isSelected = flatNavList[selectedIndex]?.id === `album-${album.id}`;
                      return (
                        <button
                          key={album.id}
                          onClick={() => handleNavigate(album.url)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                            isSelected ? "bg-[#151C2B] text-amber-400" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                              <Layers className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-amber-400 transition-colors">
                                {album.title}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate font-mono">
                                {album.subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-amber-400 shrink-0 ml-2">
                            Album
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Formulaires */}
                {searchResults && searchResults.forms.length > 0 && (
                  <div className="p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <FileSpreadsheet className="w-3 h-3 text-[#F59E0B]" />
                      <span>Formulaires ({searchResults.forms.length})</span>
                    </div>
                    {searchResults.forms.map((form) => {
                      const isSelected = flatNavList[selectedIndex]?.id === `form-${form.id}`;
                      return (
                        <button
                          key={form.id}
                          onClick={() => handleNavigate(form.url)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                            isSelected ? "bg-[#151C2B] text-[#F59E0B]" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center text-[#F59E0B] shrink-0">
                              <FileSpreadsheet className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-[#F59E0B] transition-colors">
                                {form.title}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate font-mono">
                                {form.subtitle}
                              </p>
                            </div>
                          </div>
                          {form.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#263247] text-[#94A3B8] shrink-0 ml-2">
                              {form.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Empty State */}
                {!isSearching && !hasAnyResults && filteredShortcuts.length === 0 && (
                  <div className="p-8 text-center space-y-2">
                    <div className="w-10 h-10 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#64748B] mx-auto">
                      <Search className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold text-[#F5F7FA]">
                      Aucun résultat pour « {searchQuery} »
                    </p>
                    <p className="text-[11px] text-[#64748B] max-w-xs mx-auto">
                      Vérifiez l'orthographe ou créez un nouvel élément à l'aide des raccourcis ci-dessous.
                    </p>
                    <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
                      <button
                        onClick={() => handleNavigate("/app/links/new")}
                        className="px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-[11px] text-neon-lime hover:border-neon-lime/40 transition-colors"
                      >
                        + Créer un lien
                      </button>
                      <button
                        onClick={() => handleNavigate("/app/qr-codes/new")}
                        className="px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-[11px] text-signal-cyan hover:border-signal-cyan/40 transition-colors"
                      >
                        + Créer un QR
                      </button>
                      <button
                        onClick={() => handleNavigate("/app/files/upload")}
                        className="px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-[11px] text-[#8B5CF6] hover:border-[#8B5CF6]/40 transition-colors"
                      >
                        + Uploader fichier
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* 3. Navigation Pages & Shortcuts */}
            {filteredShortcuts.length > 0 && (
              <div className="p-2 space-y-1">
                <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                  {searchQuery.trim() ? "Pages & Actions" : "Accès Rapide & Navigation"}
                </div>
                {filteredShortcuts.slice(0, searchQuery.trim() ? 4 : 8).map((item) => {
                  const Icon = item.icon;
                  const isSelected = flatNavList[selectedIndex]?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.url)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group cursor-pointer ${
                        isSelected ? "bg-[#151C2B] text-neon-lime" : "hover:bg-[#151C2B]/80 text-[#F5F7FA]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-[#111827] border border-[#263247] flex items-center justify-center text-[#94A3B8] group-hover:text-neon-lime group-hover:border-neon-lime/30 shrink-0 transition-colors">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate group-hover:text-neon-lime transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#64748B] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {item.badge && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-neon-lime/10 border border-neon-lime/30 text-neon-lime">
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-neon-lime group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Bottom Keyboard Shortcuts Footer */}
            <div className="p-2.5 bg-[#080B12] flex items-center justify-between text-[10px] text-[#64748B] font-mono select-none">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-[#111827] border border-[#263247]">↑</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-[#111827] border border-[#263247]">↓</kbd>
                  <span>naviguer</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-[#111827] border border-[#263247]">↵</kbd>
                  <span>sélectionner</span>
                </span>
              </div>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[#111827] border border-[#263247]">Échap</kbd>
                <span>fermer</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Search Icon Button */}
        <button
          onClick={() => {
            setMobileSearchOpen(true);
            setTimeout(() => mobileSearchInputRef.current?.focus(), 50);
          }}
          className="md:hidden w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] flex items-center justify-center transition-colors"
          title="Rechercher"
          aria-label="Rechercher"
        >
          <Search className="w-4 h-4" />
        </button>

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
                  <span
                    className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${
                      (user?.plan || "FREE").toUpperCase() === "PRO"
                        ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                        : (user?.plan || "FREE").toUpperCase() === "STARTER"
                        ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                        : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
                    }`}
                  >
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

      {/* Mobile Search Overlay Modal */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 z-50 bg-[#080B12]/95 backdrop-blur-xl p-4 flex flex-col md:hidden animate-in fade-in duration-200">
          <div className="flex items-center gap-3 pb-3 border-b border-[#1B2535]">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                ref={mobileSearchInputRef}
                type="text"
                placeholder="Rechercher des liens, QR codes, fichiers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              onClick={() => {
                setMobileSearchOpen(false);
                setSearchQuery("");
              }}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA]"
            >
              Fermer
            </button>
          </div>

          <div className="flex-1 overflow-y-auto mt-3 space-y-4">
            {isSearching && (
              <div className="p-4 text-center text-xs text-[#94A3B8] flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-neon-lime" />
                <span>Recherche...</span>
              </div>
            )}

            {/* Results */}
            {searchResults?.links?.length ? (
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase text-[#64748B] px-1">Liens Courts</p>
                {searchResults.links.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleNavigate(l.url)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-left text-xs"
                  >
                    <span className="font-semibold text-[#F5F7FA] truncate">{l.title}</span>
                    <span className="text-[10px] font-mono text-neon-lime shrink-0">{l.badge}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {searchResults?.qrCodes?.length ? (
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase text-[#64748B] px-1">QR Codes</p>
                {searchResults.qrCodes.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => handleNavigate(q.url)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-left text-xs"
                  >
                    <span className="font-semibold text-[#F5F7FA] truncate">{q.title}</span>
                    <span className="text-[10px] font-mono text-signal-cyan shrink-0">{q.badge}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {searchResults?.files?.length ? (
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase text-[#64748B] px-1">Fichiers</p>
                {searchResults.files.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => handleNavigate(f.url)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-left text-xs"
                  >
                    <span className="font-semibold text-[#F5F7FA] truncate">{f.title}</span>
                    <span className="text-[10px] font-mono text-[#8B5CF6] shrink-0">{f.badge}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {searchResults?.forms?.length ? (
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase text-[#64748B] px-1">Formulaires</p>
                {searchResults.forms.map((fm) => (
                  <button
                    key={fm.id}
                    onClick={() => handleNavigate(fm.url)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-left text-xs"
                  >
                    <span className="font-semibold text-[#F5F7FA] truncate">{fm.title}</span>
                    <span className="text-[10px] font-mono text-[#F59E0B] shrink-0">{fm.badge}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {/* Quick shortcuts */}
            <div className="space-y-1 pt-2">
              <p className="text-[10px] font-mono uppercase text-[#64748B] px-1">Raccourcis</p>
              {filteredShortcuts.slice(0, 6).map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleNavigate(s.url)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0D1320] border border-[#263247] text-left text-xs text-[#F5F7FA]"
                >
                  <span>{s.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
