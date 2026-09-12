"use client";

import React from "react";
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
  Sparkles,
  Layers,
  Lock,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";

export function Sidebar() {
  const pathname = usePathname();
  const {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    activeWorkspace,
    showToast,
  } = useDashboard();
  const { user, logout } = useAuth();

  const userPlan = (user?.plan || "FREE").toUpperCase(); // FREE, STARTER, PRO, BUSINESS
  const isFreePlan = userPlan === "FREE";
  const isStarterPlan = userPlan === "STARTER";
  const isProPlan = userPlan === "PRO";
  const isBusinessPlan = userPlan === "BUSINESS";
  const hasTeamAccess = isProPlan || isBusinessPlan;

  const mainNav = [
    { label: "Overview", href: "/app/dashboard", icon: LayoutDashboard },
    { label: "Links", href: "/app/links", icon: Link2 },
    { label: "QR Codes", href: "/app/qr-codes", icon: QrCode },
    { label: "Files", href: "/app/files", icon: Files },
    { label: "Forms", href: "/app/forms", icon: FileSpreadsheet },
    {
      label: "Analytics",
      href: "/app/analytics",
      icon: BarChart3,
      planBadge: isFreePlan ? "Starter" : undefined,
    },
  ];

  // La gestion des membres d'équipe requiert Pro/Business, et les réglages de workspace avancés requièrent au moins Starter
  const workspaceNav = [
    {
      label: "Team members",
      href: "/app/team",
      icon: Users,
      minPlan: "PRO",
      isLocked: !hasTeamAccess,
      planBadge: !hasTeamAccess ? "Pro" : undefined,
    },
    {
      label: "Workspace settings",
      href: "/app/settings/workspace",
      icon: Settings,
      minPlan: "STARTER",
      isLocked: isFreePlan,
      planBadge: isFreePlan ? "Starter" : undefined,
    },
  ];

  const accountNav = [
    { label: "Billing & Plans", href: "/app/billing", icon: CreditCard },
    { label: "Help center", href: "/app/help", icon: LifeBuoy },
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
            href="/app/dashboard"
            className="flex items-center gap-3 overflow-hidden group"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="relative w-9 h-9 shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(199,255,0,0.25)]">
              <Image
                src="/blipzy-icon.png"
                alt="Blipzy"
                width={36}
                height={36}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            {!sidebarCollapsed && (
              <span className="font-heading font-bold text-xl tracking-tight text-[#F5F7FA] truncate">
                Blipzy<span className="text-neon-lime">.</span>
              </span>
            )}
          </Link>

          {/* Desktop collapse button */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex w-7 h-7 rounded-lg bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#2F6FFF]/40 items-center justify-center transition-colors"
            title={sidebarCollapsed ? "Agrandir" : "Réduire"}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Workspace Switcher Pill */}
        {!sidebarCollapsed ? (
          <div className="px-3 py-3 border-b border-[#1B2535]">
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-[#2A364A] transition-colors cursor-pointer group">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-md bg-[#151C2B] border border-[#263247] flex items-center justify-center text-neon-lime font-heading font-bold text-xs shrink-0">
                  {user?.name ? user.name[0].toUpperCase() : activeWorkspace[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                    {user?.name ? `Espace ${user.name.split(" ")[0]}` : activeWorkspace}
                  </p>
                  <p className="text-[10px] text-[#64748B] truncate">
                    Plan {userPlan} • {isBusinessPlan ? "Équipe (3 sièges)" : isProPlan ? "Duo Pro (2 sièges)" : isStarterPlan ? "Starter Solo" : "Solo Gratuit"}
                  </p>
                </div>
              </div>
              <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                isBusinessPlan
                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/30"
                  : isProPlan
                  ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                  : isStarterPlan
                  ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                  : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
              }`}>
                {userPlan}
              </span>
            </div>
          </div>
        ) : (
          <div className="py-3 flex justify-center border-b border-[#1B2535]">
            <div
              className="w-9 h-9 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime font-heading font-bold text-xs cursor-pointer hover:border-neon-lime/40"
              title={`${activeWorkspace} (Plan ${userPlan})`}
            >
              {user?.name ? user.name[0].toUpperCase() : activeWorkspace[0]}
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
          {/* Main Section */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                Principal
              </p>
            )}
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
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime shadow-[0_0_8px_#2F6FFF]" />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-neon-lime"
                          : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                      }`}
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
                Espace de travail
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
                      showToast(
                        `Le module "${item.label}" est verrouillé. Passez au forfait ${item.planBadge} pour le débloquer.`,
                        "error"
                      );
                    }}
                    className={`group relative flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 text-[#64748B] hover:text-[#94A3B8] hover:bg-[#111827]/40 cursor-not-allowed opacity-65 hover:opacity-100 ${
                      sidebarCollapsed ? "justify-center px-0" : ""
                    }`}
                    title={`${item.label} (Verrouillé - Forfait ${item.planBadge} requis)`}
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
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime" />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-neon-lime"
                          : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                      }`}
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
                Compte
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
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime" />
                  )}
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-neon-lime"
                        : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                    }`}
                  />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Upgrade Card (inspiration style) */}
        {!isBusinessPlan && (
          !sidebarCollapsed ? (
            <div className="p-3">
              <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] relative overflow-hidden">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-5 rounded-lg bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
                    <Sparkles className="w-3 h-3" />
                  </span>
                  <span className="text-xs font-heading font-bold text-[#F5F7FA]">
                    {isProPlan
                      ? "Passez à Business"
                      : isStarterPlan
                      ? "Passez à Pro"
                      : "Passez à Starter ou Pro"}
                  </span>
                </div>
                <p className="text-[11px] text-[#94A3B8] mb-3 leading-relaxed">
                  {isProPlan
                    ? "Débloquez le nom de domaine personnalisé et 3 sièges d'équipe."
                    : isStarterPlan
                    ? "Accédez aux membres d'équipe, analytics illimités et QR sans branding."
                    : "Débloquez plus de liens, QR dynamiques et la collaboration d'équipe."}
                </p>
                <Link
                  href="/app/billing"
                  className="block text-center w-full py-1.5 px-3 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
                >
                  Mettre à niveau
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-2 flex justify-center">
              <Link
                href="/app/billing"
                className="w-9 h-9 rounded-xl bg-neon-lime/10 border border-neon-lime/30 text-neon-lime flex items-center justify-center hover:bg-neon-lime hover:text-obsidian transition-colors"
                title="Mettre à niveau"
              >
                <Sparkles className="w-4 h-4" />
              </Link>
            </div>
          )
        )}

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
                    {user?.email || "Connecté"}
                  </p>
                </div>
              )}
            </Link>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={async () => {
                  showToast("Déconnexion...", "info");
                  await logout();
                }}
                className="w-7 h-7 rounded-lg text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#151C2B] flex items-center justify-center transition-colors cursor-pointer"
                title="Déconnexion"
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
