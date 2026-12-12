"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  BarChart3,
  Users,
  Settings,
  CreditCard,
  LifeBuoy,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Briefcase,
  Sparkles,
  Lock,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { openBlipzyAiStudio } from "./BlipzyAiTrigger";

export function Sidebar() {
  const pathname = usePathname();
  const {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    activeWorkspace,
    currentWorkspace,
    currentWorkspaceId,
    workspaceLogoUrl,
    workspaceBrandColor,
    activeWorkspaceRole,
    activeWorkspacePlan,
    isWorkspaceOwner,
    userWorkspaces,
    isLoadingWorkspace,
    switchWorkspace,
    showToast,
  } = useDashboard();
  const { user, logout } = useAuth();
  const { t, language } = useLanguage();
  const dn = t.dashboardNav;

  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (workspaceRef.current && !workspaceRef.current.contains(event.target as Node)) {
        setWorkspaceMenuOpen(false);
      }
    }
    if (workspaceMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [workspaceMenuOpen]);

  // Plan effectif de l'espace actif (ou du compte par défaut)
  const effectivePlan = (activeWorkspacePlan || user?.plan || "FREE").toUpperCase();
  const isFreePlan = effectivePlan === "FREE";
  const isStarterPlan = effectivePlan === "STARTER";
  const isProPlan = effectivePlan === "PRO";
  const isBusinessPlan = effectivePlan === "BUSINESS";
  const hasTeamAccess = isProPlan || isBusinessPlan;

  const mainNav = [
    { label: dn.overview, href: "/app/dashboard", icon: LayoutDashboard },
    { label: dn.links, href: "/app/links", icon: Link2 },
    { label: dn.qrCodes, href: "/app/qr-codes", icon: QrCode },
    { label: dn.files, href: "/app/files", icon: Files },
    { label: dn.forms, href: "/app/forms", icon: FileSpreadsheet },
    {
      label: dn.analytics,
      href: "/app/analytics",
      icon: BarChart3,
      planBadge: isFreePlan ? "Starter" : undefined,
    },
  ];

  const workspaceNav = [
    {
      label: dn.team,
      href: "/app/team",
      icon: Users,
      minPlan: "PRO",
      isLocked: !hasTeamAccess,
      planBadge: !hasTeamAccess ? "Pro" : undefined,
    },
    {
      label: dn.workspaceSettings,
      href: "/app/settings/workspace",
      icon: Settings,
      minPlan: "STARTER",
      isLocked: isFreePlan,
      planBadge: isFreePlan ? "Starter" : undefined,
    },
  ];

  const accountNav = [
    { label: dn.billing, href: "/app/billing", icon: CreditCard },
    { label: dn.help, href: "/app/help", icon: LifeBuoy },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#0D1320] border-r border-[#263247] transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? "w-20" : "w-64"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#1B2535]">
          <Link
            href="/"
            className="flex items-center gap-3 overflow-hidden group min-w-0"
            onClick={() => setSidebarOpen(false)}
            title={language === "fr" ? "Retour au site public" : "Back to public site"}
          >
            <div
              className="relative w-9 h-9 shrink-0 flex items-center justify-center rounded-xl overflow-hidden transition-transform duration-200 group-hover:scale-105"
              style={{
                boxShadow: workspaceBrandColor
                  ? `0 0 14px ${workspaceBrandColor}40`
                  : "0 0 12px rgba(199,255,0,0.25)",
              }}
            >
              {workspaceLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={workspaceLogoUrl}
                  alt={activeWorkspace}
                  className="w-full h-full object-contain"
                />
              ) : (
                <Image
                  src="/blipzy-icon.png"
                  alt="Blipzy"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                  priority
                />
              )}
            </div>
            {!sidebarCollapsed && (
              <span className="font-heading font-bold text-lg tracking-tight text-[#F5F7FA] truncate">
                {workspaceLogoUrl ? (
                  <>
                    <span className="truncate">{activeWorkspace}</span>
                    <span
                      className="ml-0.5"
                      style={{ color: workspaceBrandColor || "#C7FF00" }}
                    >
                      .
                    </span>
                  </>
                ) : (
                  <>
                    Blipzy
                    <span
                      className="ml-0.5"
                      style={{ color: workspaceBrandColor || "#C7FF00" }}
                    >
                      .
                    </span>
                  </>
                )}
              </span>
            )}
          </Link>

          {/* Desktop collapse button */}
          <button
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              setWorkspaceMenuOpen(false);
            }}
            className="hidden lg:flex w-7 h-7 rounded-lg bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#2F6FFF]/40 items-center justify-center transition-colors cursor-pointer"
            title={sidebarCollapsed ? dn.expandSidebar : dn.collapseSidebar}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Workspace Switcher Pill & Popover Menu */}
        <div ref={workspaceRef} className="relative">
          {!sidebarCollapsed ? (
            <div className="px-3 py-3 border-b border-[#1B2535]">
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#111827] border transition-all text-left cursor-pointer group ${
                  workspaceMenuOpen
                    ? "border-neon-lime/50 ring-1 ring-neon-lime/30 shadow-[0_0_12px_rgba(199,255,0,0.1)]"
                    : "border-[#263247] hover:border-[#384966]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-7 h-7 rounded-lg bg-[#151C2B] border border-[#263247] flex items-center justify-center font-heading font-bold text-xs shrink-0 group-hover:border-neon-lime/40 transition-colors overflow-hidden">
                    {workspaceLogoUrl ? (
                      <img src={workspaceLogoUrl} alt={activeWorkspace || "Workspace"} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-neon-lime">{(activeWorkspace || "B")[0].toUpperCase()}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                      {activeWorkspace || "Espace principal"}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] text-[#64748B] truncate">
                        {isWorkspaceOwner
                          ? "Propriétaire"
                          : activeWorkspaceRole === "ADMIN"
                          ? "Admin"
                          : activeWorkspaceRole === "EDITOR"
                          ? "Éditeur"
                          : "Lecteur"}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#334155]" />
                      <span
                        className={`text-[9px] font-bold uppercase tracking-wider ${
                          isBusinessPlan
                            ? "text-purple-400"
                            : isProPlan
                            ? "text-neon-lime"
                            : isStarterPlan
                            ? "text-signal-cyan"
                            : "text-[#94A3B8]"
                        }`}
                      >
                        {effectivePlan}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] group-hover:text-[#F5F7FA] transition-transform duration-200 shrink-0 ml-1.5 ${
                    workspaceMenuOpen ? "rotate-180 text-neon-lime" : ""
                  }`}
                />
              </button>
            </div>
          ) : (
            <div className="py-3 flex justify-center border-b border-[#1B2535]">
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className={`w-9 h-9 rounded-xl bg-[#111827] border flex items-center justify-center text-neon-lime font-heading font-bold text-xs cursor-pointer transition-all overflow-hidden ${
                  workspaceMenuOpen
                    ? "border-neon-lime ring-1 ring-neon-lime/40"
                    : "border-[#263247] hover:border-neon-lime/40"
                }`}
                title={`${activeWorkspace} (${dn.planTag(effectivePlan)})`}
              >
                {workspaceLogoUrl ? (
                  <img src={workspaceLogoUrl} alt={activeWorkspace || "Workspace"} className="w-full h-full object-cover" />
                ) : (
                  (activeWorkspace || "B")[0].toUpperCase()
                )}
              </button>
            </div>
          )}

          {/* Popover Menu Dropdown */}
          {workspaceMenuOpen && (
            <div
              className={`absolute z-50 bg-[#111827] border border-[#263247] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
                sidebarCollapsed
                  ? "left-20 top-2 w-72 ml-1"
                  : "left-3 right-3 top-full mt-1"
              }`}
            >
              {/* Header */}
              <div className="px-3.5 py-2.5 border-b border-[#1B2535] flex items-center justify-between bg-[#0D1320]/60">
                <span className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">
                  Vos Espaces
                </span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#1B2535] text-[#CBD5E1] border border-[#263247]">
                  {userWorkspaces.length || 1}
                </span>
              </div>

              {/* Workspaces List */}
              <div className="p-1.5 max-h-56 overflow-y-auto space-y-1 scrollbar-thin">
                {userWorkspaces.map((ws) => {
                  const isCurrent = ws.id === currentWorkspaceId || ws.name === activeWorkspace;
                  const initials = (ws.name || "E")[0].toUpperCase();
                  const wsPlan = (ws.plan || "FREE").toUpperCase();

                  return (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => {
                        switchWorkspace(ws.id);
                        setWorkspaceMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-[#1B2535] text-[#F5F7FA] border border-neon-lime/30"
                          : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden ${
                            isCurrent
                              ? "bg-neon-lime/20 text-neon-lime border border-neon-lime/40"
                              : "bg-[#151C2B] text-[#94A3B8] border border-[#263247]"
                          }`}
                        >
                          {ws.logoUrl ? (
                            <img src={ws.logoUrl} alt={ws.name} className="w-full h-full object-cover" />
                          ) : (
                            initials
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold truncate leading-snug">
                            {ws.name}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span
                              className={`px-1 py-0.2 rounded text-[8px] font-bold ${
                                ws.isOwner
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                  : "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/20 uppercase"
                              }`}
                            >
                              {ws.isOwner ? "Propriétaire" : ws.role}
                            </span>
                            <span className="text-[9px] text-[#64748B] truncate">
                              • Plan {wsPlan}
                            </span>
                          </div>
                        </div>
                      </div>
                      {isCurrent && (
                        <Check className="w-4 h-4 text-neon-lime shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Footer */}
              <div className="p-1.5 border-t border-[#1B2535] bg-[#0D1320]/40 space-y-0.5">
                <Link
                  href="/app/settings/workspace"
                  onClick={() => {
                    setWorkspaceMenuOpen(false);
                    setSidebarOpen(false);
                  }}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#1B2535] transition-colors"
                >
                  <Settings className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>Paramètres de l&apos;espace</span>
                </Link>
                {hasTeamAccess && (
                  <Link
                    href="/app/team"
                    onClick={() => {
                      setWorkspaceMenuOpen(false);
                      setSidebarOpen(false);
                    }}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#1B2535] transition-colors"
                  >
                    <Users className="w-3.5 h-3.5 text-[#64748B]" />
                    <span>Gérer l&apos;équipe</span>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
          {/* Main Section */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                {dn.sectionMain}
              </p>
            )}

            {/* AI Studio Assistant Item */}
            <button
              type="button"
              onClick={() => {
                openBlipzyAiStudio("auto");
                setSidebarOpen(false);
              }}
              className={`group relative flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer bg-gradient-to-r from-[#2563EB]/15 via-[#45B8F5]/10 to-[#2563EB]/15 hover:from-[#2563EB]/25 hover:to-[#45B8F5]/20 border border-[#2563EB]/30 hover:border-[#45B8F5]/60 text-white shadow-[0_0_15px_rgba(37,99,235,0.15)] mb-2.5 ${
                sidebarCollapsed ? "justify-center px-0 py-2.5" : ""
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-5 h-5 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#45B8F5] text-white shadow-[0_0_8px_rgba(69,184,245,0.7)] shrink-0">
                  <Sparkles className="w-3 h-3 animate-spin-slow" />
                </div>
                {!sidebarCollapsed && (
                  <span className="font-heading tracking-tight font-bold text-[#F5F7FA]">
                    {language === "fr" ? "Assistant IA" : "AI Studio"}
                  </span>
                )}
              </div>

              {!sidebarCollapsed && (
                <span className="px-1.5 py-0.2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[9px] font-mono font-bold tracking-wider shadow-[0_0_8px_rgba(37,99,235,0.5)]">
                  PRO
                </span>
              )}
            </button>
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/app/dashboard"
                  ? pathname === "/app/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm"
                      : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
                  } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime shadow-[0_0_8px_#2F6FFF]"
                        style={workspaceBrandColor ? { backgroundColor: workspaceBrandColor, boxShadow: `0 0 8px ${workspaceBrandColor}` } : undefined}
                      />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-neon-lime"
                          : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                      }`}
                      style={isActive && workspaceBrandColor ? { color: workspaceBrandColor } : undefined}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {!sidebarCollapsed && item.planBadge && (
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#151C2B] text-[#94A3B8] border border-[#263247] group-hover:border-neon-lime/30 group-hover:text-neon-lime transition-colors">
                      {item.planBadge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Workspace Section */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                {dn.sectionWorkspace}
              </p>
            )}
            {workspaceNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              const isLocked = item.isLocked;

              if (isLocked) {
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      showToast(dn.lockedAlert(item.label, item.planBadge || "Pro"), "error");
                    }}
                    className={`group relative flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 text-[#64748B] hover:text-[#94A3B8] hover:bg-[#111827]/40 cursor-not-allowed opacity-65 hover:opacity-100 ${
                      sidebarCollapsed ? "justify-center px-0" : ""
                    }`}
                    title={`${item.label} (${item.planBadge})`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="w-4 h-4 shrink-0 text-[#64748B] group-hover:text-[#94A3B8]" />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>

                    {!sidebarCollapsed && item.planBadge && (
                      <span className="flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        <Lock className="w-2.5 h-2.5" />
                        {item.planBadge}
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-[#111827] text-[#F5F7FA] border border-[#263247]"
                      : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
                  } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime"
                        style={workspaceBrandColor ? { backgroundColor: workspaceBrandColor, boxShadow: `0 0 8px ${workspaceBrandColor}` } : undefined}
                      />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-neon-lime"
                          : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                      }`}
                      style={isActive && workspaceBrandColor ? { color: workspaceBrandColor } : undefined}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Account Section */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                {dn.sectionAccount}
              </p>
            )}
            {accountNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-[#111827] text-[#F5F7FA] border border-[#263247]"
                      : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
                  } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime"
                      style={workspaceBrandColor ? { backgroundColor: workspaceBrandColor, boxShadow: `0 0 8px ${workspaceBrandColor}` } : undefined}
                    />
                  )}
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-neon-lime"
                        : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                    }`}
                    style={isActive && workspaceBrandColor ? { color: workspaceBrandColor } : undefined}
                  />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Upgrade Card */}
        {!isBusinessPlan &&
          (!sidebarCollapsed ? (
            <div className="p-3">
              <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] relative overflow-hidden">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-5 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                    <Sparkles className="w-3 h-3" />
                  </span>
                  <span className="text-xs font-heading font-bold text-[#F5F7FA]">
                    {dn.upgradeTitle(effectivePlan)}
                  </span>
                </div>
                <p className="text-[11px] text-[#94A3B8] mb-3 leading-relaxed">
                  {dn.upgradeDesc(effectivePlan)}
                </p>
                <Link
                  href="/app/billing"
                  className="block text-center w-full py-1.5 px-3 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
                >
                  {dn.upgradeBtn}
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-2 flex justify-center">
              <Link
                href="/app/billing"
                className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/30 text-neon-lime flex items-center justify-center hover:bg-neon-lime hover:text-obsidian transition-colors"
                title={dn.upgradeBtn}
              >
                <Sparkles className="w-4 h-4" />
              </Link>
            </div>
          ))}

        {/* Bottom User Profile */}
        <div className="p-3 border-t border-[#1B2535]">
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-[#111827] transition-colors">
            <Link
              href="/app/settings/profile"
              className="flex items-center gap-2.5 min-w-0"
              onClick={() => setSidebarOpen(false)}
            >
              <div className="w-8 h-8 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime shrink-0 uppercase">
                {user?.name ? user.name.substring(0, 2) : user?.email ? user.email.substring(0, 2) : "BZ"}
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                    {user?.name || "Membre Blipzy"}
                  </p>
                  <p className="text-[10px] text-[#64748B] truncate">
                    {user?.email || dn.userGreeting}
                  </p>
                </div>
              )}
            </Link>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={async () => {
                  showToast(dn.logout + "...", "info");
                  await logout();
                }}
                className="w-7 h-7 rounded-lg text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#151C2B] flex items-center justify-center transition-colors cursor-pointer"
                title={dn.logout}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
