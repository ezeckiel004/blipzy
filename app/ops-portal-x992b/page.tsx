"use client";

import { asCaughtError } from "@/lib/errors";
import { afterEffect } from "@/lib/deferred";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  Users,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Trash2,
  Lock,
  LogOut,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  CreditCard,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  AlertTriangle,
  ArrowRight,
  UserCheck,
  Menu,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Database,
  Activity,
  Server,
  Settings,
  Bell,
  HardDrive,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { adminApi, AdminUserItem } from "@/lib/adminApi";

export default function AdminPortalPage() {
  const { user, login, logout, isLoading: authLoading } = useAuth();

  // Navigation interne Admin
  const [currentView, setCurrentView] = useState<"users" | "plans" | "resources" | "system">("users");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // État de connexion admin
  const [adminEmail, setAdminEmail] = useState("kantchiezeckiel@gmail.com");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // État des utilisateurs admin
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // Menu utilisateur TopBar
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  const isAdmin = user?.role === "ADMIN";

  const showFeedback = (text: string, type: "success" | "error" = "success") => {
    setFeedbackMessage({ text, type });
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 4500);
  };

  // Fermer les dropdowns sur clic extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Chargement des utilisateurs quand admin connecté
  const loadUsers = async () => {
    if (!isAdmin) return;
    try {
      const data = await adminApi.getUsers();
      if (data?.users) {
        setUsers(data.users);
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showFeedback(err?.message || "Erreur lors du chargement des utilisateurs.", "error");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    return afterEffect(loadUsers);
  }, [isAdmin]);

  // Connexion admin
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    setIsLoadingUsers(true);

    try {
      await login(adminEmail.trim(), adminPassword);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setLoginError(err?.message || "Identifiants administrateur incorrects.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Changement de plan
  const handlePlanChange = async (targetUserId: string, newPlan: "FREE" | "STARTER" | "PRO") => {
    try {
      const res = await adminApi.updateUserPlan(targetUserId, newPlan);
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUserId ? { ...u, plan: newPlan } : u))
      );
      showFeedback(res?.message || `Plan de l'utilisateur mis à jour vers ${newPlan} !`, "success");
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showFeedback(err?.message || "Impossible de mettre à jour le plan.", "error");
    }
  };

  // Suppression d'utilisateur
  const handleDeleteUser = async (targetUserId: string, targetEmail: string) => {
    if (!confirm(`Confirmez-vous la suppression définitive du compte de ${targetEmail} et de toutes ses données ?`)) {
      return;
    }

    try {
      await adminApi.deleteUser(targetUserId);
      setUsers((prev) => prev.filter((u) => u.id !== targetUserId));
      showFeedback(`Utilisateur ${targetEmail} supprimé avec succès.`, "success");
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showFeedback(err?.message || "Erreur lors de la suppression.", "error");
    }
  };

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtrage des utilisateurs
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.name && u.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      u.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPlan = planFilter === "ALL" || u.plan === planFilter;

    return matchesSearch && matchesPlan;
  });

  // Métriques
  const totalCount = users.length;
  const freeCount = users.filter((u) => u.plan === "FREE").length;
  const starterCount = users.filter((u) => u.plan === "STARTER").length;
  const proCount = users.filter((u) => u.plan === "PRO" || u.plan === "BUSINESS").length;

  // Calcul du MRR estimé en FCFA
  const estimatedMrrFcfa = starterCount * 2500 + proCount * 7000;

  // Calcul du total des ressources
  const totalLinks = users.reduce((acc, u) => acc + (u.resourcesCount?.links || 0), 0);
  const totalQrs = users.reduce((acc, u) => acc + (u.resourcesCount?.qrCodes || 0), 0);
  const totalFiles = users.reduce((acc, u) => acc + (u.resourcesCount?.files || 0), 0);
  const totalForms = users.reduce((acc, u) => acc + (u.resourcesCount?.forms || 0), 0);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#080B12] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-neon-lime border-t-transparent animate-spin" />
        <p className="text-xs font-mono text-[#94A3B8]">Vérification de la session administrateur...</p>
      </div>
    );
  }

  // ==========================================
  // SI NON CONNECTÉ EN ADMIN : ÉCRAN DE LOGIN
  // ==========================================
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-center items-center p-4 relative">
        <div className="max-w-md w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-lime/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-neon-lime shadow-[0_0_20px_rgba(199,255,0,0.15)] mb-2">
              <Shield className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-neon-lime uppercase px-2.5 py-0.5 rounded-full bg-neon-lime/10 border border-neon-lime/20">
              Blipzy Operations
            </span>
            <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              Console Administrateur
            </h1>
            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-xs">
              Portail sécurisé réservé à l&apos;administrateur principal de la plateforme.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Identifiant Administrateur
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="kantchiezeckiel@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Mot de passe sécurisé
              </label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoggingIn ? (
                "Vérification des accès..."
              ) : (
                <>
                  <span>Ouvrir la console admin</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-2 text-center border-t border-[#1B2535]">
            <Link
              href="/app/dashboard"
              className="text-[11px] text-[#64748B] hover:text-[#94A3B8] transition-colors"
            >
              ← Retour au tableau de bord utilisateur
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // DASHBOARD ADMIN AVEC SIDEBAR & TOPBAR
  // ==========================================
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ===================================== */}
      {/* 1. SIDEBAR ADMINISTRATEUR */}
      {/* ===================================== */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#0D1320] border-r border-[#263247] transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? "w-20" : "w-64"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#1B2535]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="relative w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-neon-lime shrink-0 shadow-[0_0_12px_rgba(199,255,0,0.2)]">
              <Shield className="w-4 h-4" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <span className="font-heading font-bold text-sm tracking-tight text-[#F5F7FA] flex items-center gap-1.5">
                  Blipzy <span className="text-neon-lime font-mono text-xs">HQ</span>
                </span>
                <span className="text-[9px] font-mono text-[#64748B] block">
                  Console Admin
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex w-7 h-7 rounded-lg bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] items-center justify-center transition-colors"
            title={sidebarCollapsed ? "Agrandir" : "Réduire"}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Badge statut console */}
        {!sidebarCollapsed ? (
          <div className="px-3 py-2.5 border-b border-[#1B2535]">
            <div className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#94A3B8] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Mode Admin Actif
              </span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                PROD
              </span>
            </div>
          </div>
        ) : (
          <div className="py-2.5 flex justify-center border-b border-[#1B2535]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Admin Actif" />
          </div>
        )}

        {/* Navigation Admin */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
          {/* Section Gestion */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                Gestion Plateforme
              </p>
            )}

            {/* Utilisateurs */}
            <button
              onClick={() => {
                setCurrentView("users");
                setSidebarOpen(false);
              }}
              className={`w-full group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                currentView === "users"
                  ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
              } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
              title={sidebarCollapsed ? "Utilisateurs" : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                {currentView === "users" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime shadow-[0_0_8px_#C7FF00]" />
                )}
                <Users
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    currentView === "users" ? "text-neon-lime" : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                  }`}
                />
                {!sidebarCollapsed && <span className="truncate">Utilisateurs</span>}
              </div>

              {!sidebarCollapsed && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#151C2B] text-neon-lime border border-[#263247]">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Plans & Revenus */}
            <button
              onClick={() => {
                setCurrentView("plans");
                setSidebarOpen(false);
              }}
              className={`w-full group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                currentView === "plans"
                  ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
              } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
              title={sidebarCollapsed ? "Plans & Revenus" : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                {currentView === "plans" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime" />
                )}
                <CreditCard
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    currentView === "plans" ? "text-neon-lime" : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                  }`}
                />
                {!sidebarCollapsed && <span className="truncate">Plans &amp; Revenus</span>}
              </div>
            </button>

            {/* Ressources Globales */}
            <button
              onClick={() => {
                setCurrentView("resources");
                setSidebarOpen(false);
              }}
              className={`w-full group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                currentView === "resources"
                  ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
              } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
              title={sidebarCollapsed ? "Ressources" : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                {currentView === "resources" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime" />
                )}
                <Layers
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    currentView === "resources" ? "text-neon-lime" : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                  }`}
                />
                {!sidebarCollapsed && <span className="truncate">Ressources Globales</span>}
              </div>
            </button>
          </div>

          {/* Section Système */}
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                Infrastructure
              </p>
            )}

            {/* État Serveur */}
            <button
              onClick={() => {
                setCurrentView("system");
                setSidebarOpen(false);
              }}
              className={`w-full group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                currentView === "system"
                  ? "bg-[#111827] text-[#F5F7FA] border border-[#263247] shadow-sm font-semibold"
                  : "text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60"
              } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
              title={sidebarCollapsed ? "État Système" : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                {currentView === "system" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-neon-lime" />
                )}
                <Server
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    currentView === "system" ? "text-neon-lime" : "text-[#94A3B8] group-hover:text-[#F5F7FA]"
                  }`}
                />
                {!sidebarCollapsed && <span className="truncate">État Système</span>}
              </div>
            </button>
          </div>

          {/* Section Raccourcis */}
          <div className="space-y-1 pt-2 border-t border-[#1B2535]">
            {!sidebarCollapsed && (
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2 font-mono">
                Raccourci
              </p>
            )}
            <Link
              href="/app/dashboard"
              className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/60 transition-colors ${
                sidebarCollapsed ? "justify-center px-0" : ""
              }`}
              title={sidebarCollapsed ? "Tableau de bord utilisateur" : undefined}
            >
              <ExternalLink className="w-4 h-4 text-signal-cyan shrink-0" />
              {!sidebarCollapsed && <span className="truncate">Dashboard Client</span>}
            </Link>
          </div>
        </div>

        {/* Profil Administrateur en bas */}
        <div className="p-3 border-t border-[#1B2535]">
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#111827] border border-[#263247]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#151C2B] border border-neon-lime/40 flex items-center justify-center text-xs font-bold text-neon-lime shrink-0">
                EK
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                    Ezeckiel K.
                  </p>
                  <p className="text-[10px] font-mono text-neon-lime truncate">
                    Super Administrateur
                  </p>
                </div>
              )}
            </div>

            {!sidebarCollapsed && (
              <button
                onClick={logout}
                className="w-7 h-7 rounded-lg text-[#94A3B8] hover:text-rose-400 hover:bg-[#151C2B] flex items-center justify-center transition-colors cursor-pointer"
                title="Déconnexion admin"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* ===================================== */}
      {/* 2. ZONE PRINCIPALE (AVEC TOPBAR) */}
      {/* ===================================== */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* ===================================== */}
        {/* TOPBAR ADMIN */}
        {/* ===================================== */}
        <header className="sticky top-0 z-30 h-16 bg-[#080B12]/95 backdrop-blur-md border-b border-[#263247] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle & Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA]"
              aria-label="Menu admin"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#64748B] truncate">
              <span className="font-heading font-semibold text-xs text-neon-lime">
                Blipzy HQ
              </span>
              <span>/</span>
              <span className="font-heading font-semibold text-sm text-[#F5F7FA] capitalize">
                {currentView === "users"
                  ? "Utilisateurs & Forfaits"
                  : currentView === "plans"
                  ? "Modèle Économique & Revenus"
                  : currentView === "resources"
                  ? "Ressources Globales"
                  : "Infrastructure & Serveurs"}
              </span>
            </div>
          </div>

          {/* Center: Live Server Pulse Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1320] border border-[#263247] text-[11px] font-mono text-[#94A3B8]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>API Render : En ligne</span>
            <span className="text-[#64748B]">|</span>
            <span className="text-neon-lime">DB Supabase : Connectée</span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Refresh Button */}
            <button
              onClick={loadUsers}
              disabled={isLoadingUsers}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
              title="Rafraîchir les données"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingUsers ? "animate-spin text-neon-lime" : ""}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            {/* User Avatar Menu Dropdown */}
            <div className="relative" ref={userDropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#151C2B] border border-neon-lime/40 flex items-center justify-center text-xs font-bold text-neon-lime">
                  EK
                </div>
                <span className="text-xs font-semibold text-[#F5F7FA] hidden sm:inline">
                  Admin
                </span>
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#111827] border border-[#263247] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 text-xs space-y-1">
                  <div className="px-3 py-2 border-b border-[#1B2535]">
                    <p className="font-heading font-semibold text-[#F5F7FA]">Ezeckiel Kantchie</p>
                    <p className="text-[10px] font-mono text-[#64748B] truncate">{user?.email}</p>
                  </div>
                  <Link
                    href="/app/dashboard"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-signal-cyan" />
                    <span>Vue dashboard utilisateur</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Déconnexion admin</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ===================================== */}
        {/* CONTENU PRINCIPAL */}
        {/* ===================================== */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Feedback Banner */}
          {feedbackMessage && (
            <div
              className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 transition-all shadow-lg ${
                feedbackMessage.type === "success"
                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                  : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
              }`}
            >
              {feedbackMessage.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              )}
              <span>{feedbackMessage.text}</span>
            </div>
          )}

          {/* VUE 1 : UTILISATEURS */}
          {currentView === "users" && (
            <div className="space-y-6">
              {/* Header Title & Subtitle */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                  Gestion des Utilisateurs &amp; Forfaits
                </h1>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Attribuez manuellement les forfaits payants en 1 clic dès réception des paiements Mobile Money ou virement.
                </p>
              </div>

              {/* KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-[#64748B]">Total Inscrits</p>
                    <p className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">{totalCount}</p>
                    <p className="text-[10px] text-neon-lime mt-0.5">Comptes enregistrés</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Free</p>
                    <p className="text-2xl font-heading font-bold text-[#94A3B8] mt-1">{freeCount}</p>
                    <p className="text-[10px] text-[#64748B] mt-0.5">0 FCFA / mois</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#94A3B8]">
                    <span className="font-mono text-xs font-bold">0 F</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Starter</p>
                    <p className="text-2xl font-heading font-bold text-signal-cyan mt-1">{starterCount}</p>
                    <p className="text-[10px] text-signal-cyan mt-0.5">2 500 FCFA / mois</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-signal-cyan">
                    <CreditCard className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Pro</p>
                    <p className="text-2xl font-heading font-bold text-neon-lime mt-1">{proCount}</p>
                    <p className="text-[10px] text-neon-lime mt-0.5">7 000 FCFA / mois</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Toolbar : Recherche et Filtre par plan */}
              <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher par email, nom complet ou identifiant..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-medium"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={planFilter}
                    onChange={(e) => setPlanFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-medium cursor-pointer"
                  >
                    <option value="ALL">Tous les forfaits ({totalCount})</option>
                    <option value="FREE">Plan Free ({freeCount})</option>
                    <option value="STARTER">Plan Starter ({starterCount})</option>
                    <option value="PRO">Plan Pro ({proCount})</option>
                  </select>
                </div>
              </div>

              {/* Table des Utilisateurs */}
              <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden shadow-2xl">
                <div className="p-4 sm:p-5 border-b border-[#1B2535] flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
                      Répertoire des Utilisateurs ({filteredUsers.length})
                    </h2>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      Changer la valeur du menu déroulant applique immédiatement le forfait dans la base Supabase.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                        <th className="py-3 px-4 sm:px-6">Utilisateur</th>
                        <th className="py-3 px-4">Plan Actuel (Modifiable)</th>
                        <th className="py-3 px-4 text-center">Ressources Créées</th>
                        <th className="py-3 px-4 text-center">Rôle</th>
                        <th className="py-3 px-4 text-center">Date d&apos;inscription</th>
                        <th className="py-3 px-4 sm:px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1B2535]">
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-[#64748B]">
                            Aucun utilisateur ne correspond à votre recherche.
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((u) => {
                          const isSuperAdmin = u.role === "ADMIN";
                          return (
                            <tr key={u.id} className="hover:bg-[#111827]/50 transition-colors">
                              {/* Utilisateur */}
                              <td className="py-4 px-4 sm:px-6">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime shrink-0">
                                    {(u.name?.[0] || u.email[0]).toUpperCase()}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <p className="font-heading font-semibold text-sm text-[#F5F7FA] truncate">
                                        {u.name || "Sans nom"}
                                      </p>
                                      {u.isEmailVerified ? (
                                        <span title="Email vérifié">
                                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                        </span>
                                      ) : (
                                        <span title="Email non validé">
                                          <XCircle className="w-3.5 h-3.5 text-amber-400" />
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-[#64748B] font-mono truncate">
                                      {u.email}
                                    </p>
                                    <div className="flex items-center gap-1 mt-0.5">
                                      <span className="text-[9px] font-mono text-[#475569]">
                                        ID: {u.id.substring(0, 8)}...
                                      </span>
                                      <button
                                        onClick={() => handleCopy(u.id)}
                                        className="text-[#64748B] hover:text-[#94A3B8]"
                                        title="Copier l'identifiant"
                                      >
                                        {copiedId === u.id ? (
                                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                                        ) : (
                                          <Copy className="w-2.5 h-2.5" />
                                        )}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </td>

                              {/* Plan avec sélecteur interactif immédiat */}
                              <td className="py-4 px-4">
                                <select
                                  value={u.plan}
                                  onChange={(e) =>
                                    handlePlanChange(u.id, e.target.value as "FREE" | "STARTER" | "PRO")
                                  }
                                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono focus:outline-none cursor-pointer border ${
                                    u.plan === "PRO"
                                      ? "bg-neon-lime/10 text-neon-lime border-neon-lime/30"
                                      : u.plan === "STARTER"
                                      ? "bg-signal-cyan/10 text-signal-cyan border-signal-cyan/30"
                                      : "bg-[#111827] text-[#94A3B8] border-[#263247]"
                                  }`}
                                >
                                  <option value="FREE">Plan FREE (0 F)</option>
                                  <option value="STARTER">Plan STARTER (2 500 F)</option>
                                  <option value="PRO">Plan PRO (7 000 F)</option>
                                </select>
                              </td>

                              {/* Compteurs de ressources */}
                              <td className="py-4 px-4 text-center">
                                <div className="inline-flex items-center gap-3 font-mono text-[11px] text-[#94A3B8]">
                                  <span title="Liens courts" className="flex items-center gap-1">
                                    <Link2 className="w-3 h-3 text-neon-lime" />
                                    {u.resourcesCount?.links || 0}
                                  </span>
                                  <span title="QR codes" className="flex items-center gap-1">
                                    <QrCode className="w-3 h-3 text-signal-cyan" />
                                    {u.resourcesCount?.qrCodes || 0}
                                  </span>
                                  <span title="Fichiers" className="flex items-center gap-1">
                                    <Files className="w-3 h-3 text-purple-400" />
                                    {u.resourcesCount?.files || 0}
                                  </span>
                                  <span title="Formulaires" className="flex items-center gap-1">
                                    <FileSpreadsheet className="w-3 h-3 text-emerald-400" />
                                    {u.resourcesCount?.forms || 0}
                                  </span>
                                </div>
                              </td>

                              {/* Rôle */}
                              <td className="py-4 px-4 text-center">
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    isSuperAdmin
                                      ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                      : "bg-[#111827] text-[#94A3B8] border border-[#263247]"
                                  }`}
                                >
                                  {isSuperAdmin ? "ADMIN" : "USER"}
                                </span>
                              </td>

                              {/* Date */}
                              <td className="py-4 px-4 text-center text-[#94A3B8] font-mono text-[11px]">
                                {new Date(u.createdAt).toLocaleDateString("fr-FR", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </td>

                              {/* Actions */}
                              <td className="py-4 px-4 sm:px-6 text-right">
                                {!isSuperAdmin ? (
                                  <button
                                    onClick={() => handleDeleteUser(u.id, u.email)}
                                    className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                                    title="Supprimer ce compte"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-[#64748B] italic">Protégé</span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VUE 2 : PLANS & REVENUS */}
          {currentView === "plans" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                  Modèle Économique &amp; Revenus Blipzy
                </h1>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Suivi des souscriptions actives et du revenu mensuel récurrent (MRR).
                </p>
              </div>

              {/* MRR Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0D1320] via-[#111827] to-[#151C2B] border border-[#263247] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
                <div>
                  <p className="text-xs font-mono uppercase text-neon-lime font-bold">
                    Revenu Mensuel Récurrent Estimé (MRR)
                  </p>
                  <p className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FA] mt-1">
                    {estimatedMrrFcfa.toLocaleString("fr-FR")} <span className="text-lg text-neon-lime">FCFA / mois</span>
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Calculé sur la base de {starterCount} compte(s) Starter et {proCount} compte(s) Pro.
                  </p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>

              {/* Grille des Plans */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Free */}
                <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#94A3B8]">PLAN FREE</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1B2535] text-[#94A3B8]">
                      {freeCount} client(s)
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-[#F5F7FA]">0 FCFA</p>
                    <p className="text-xs text-[#64748B]">Gratuit à vie</p>
                  </div>
                  <ul className="text-xs text-[#94A3B8] space-y-2 border-t border-[#1B2535] pt-4">
                    <li>• 10 liens courts &amp; QR / mois</li>
                    <li>• 1 formulaire actif</li>
                    <li>• 5 fichiers (max 25 Mo / fichier)</li>
                    <li>• Rétention 7 jours</li>
                  </ul>
                </div>

                {/* Starter */}
                <div className="p-6 rounded-3xl bg-[#0D1320] border border-signal-cyan/40 space-y-4 shadow-[0_0_25px_rgba(0,229,255,0.08)]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-signal-cyan">PLAN STARTER</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/20">
                      {starterCount} client(s)
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-[#F5F7FA]">2 500 FCFA</p>
                    <p className="text-xs text-signal-cyan">par mois (~4 €)</p>
                  </div>
                  <ul className="text-xs text-[#94A3B8] space-y-2 border-t border-[#1B2535] pt-4">
                    <li>• 100 liens courts &amp; QR / mois</li>
                    <li>• 5 formulaires actifs</li>
                    <li>• 50 fichiers (max 100 Mo / fichier)</li>
                    <li>• Rétention 30 jours</li>
                  </ul>
                </div>

                {/* Pro */}
                <div className="p-6 rounded-3xl bg-[#0D1320] border border-neon-lime/40 space-y-4 shadow-[0_0_25px_rgba(199,255,0,0.1)]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-neon-lime">PLAN PRO</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
                      {proCount} client(s)
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-[#F5F7FA]">7 000 FCFA</p>
                    <p className="text-xs text-neon-lime">par mois (~11 €)</p>
                  </div>
                  <ul className="text-xs text-[#94A3B8] space-y-2 border-t border-[#1B2535] pt-4">
                    <li>• Liens, QR &amp; Formulaires ILLIMITÉS</li>
                    <li>• 200 fichiers (max 500 Mo / fichier)</li>
                    <li>• Rétention 90 jours</li>
                    <li>• 2 sièges d&apos;équipe inclus</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* VUE 3 : RESSOURCES GLOBALES */}
          {currentView === "resources" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                  Ressources Globales Créées
                </h1>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Volume total des données créées par les utilisateurs sur les 4 piliers de Blipzy.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime mb-2">
                    <Link2 className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono uppercase text-[#64748B]">Liens Courts Créés</p>
                  <p className="text-3xl font-heading font-bold text-[#F5F7FA]">{totalLinks}</p>
                </div>

                <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-signal-cyan/10 border border-signal-cyan/20 flex items-center justify-center text-signal-cyan mb-2">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono uppercase text-[#64748B]">QR Codes Dynamiques</p>
                  <p className="text-3xl font-heading font-bold text-[#F5F7FA]">{totalQrs}</p>
                </div>

                <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-2">
                    <Files className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono uppercase text-[#64748B]">Fichiers Hébergés</p>
                  <p className="text-3xl font-heading font-bold text-[#F5F7FA]">{totalFiles}</p>
                </div>

                <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono uppercase text-[#64748B]">Formulaires Publiés</p>
                  <p className="text-3xl font-heading font-bold text-[#F5F7FA]">{totalForms}</p>
                </div>
              </div>
            </div>
          )}

          {/* VUE 4 : ÉTAT SYSTÈME */}
          {currentView === "system" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                  Infrastructure &amp; Santé du Système
                </h1>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Surveillance en temps réel des briques techniques de la plateforme.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-[#F5F7FA]">Serveur API Backend</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> En ligne
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">Hébergement Render • Node.js / NestJS • HTTPS 443</p>
                  <p className="text-[11px] font-mono text-[#64748B]">https://blipzy-api.onrender.com/api/v1</p>
                </div>

                <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-[#F5F7FA]">Base de Données PostgreSQL</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Connectée
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">Cluster Supabase PostgreSQL • Prisma ORM v6</p>
                  <p className="text-[11px] font-mono text-[#64748B]">Port 6543 / 5432 • Transaction Pooler</p>
                </div>

                <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-[#F5F7FA]">Frontend Web Next.js</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Opérationnel
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">Vercel Edge Network • Next.js 16 (Turbopack)</p>
                  <p className="text-[11px] font-mono text-[#64748B]">https://blipzy-ecru.vercel.app</p>
                </div>

                <div className="p-5 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-[#F5F7FA]">Service Transactionnel Emails</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Prêt
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">Brevo SMTP / Nodemailer • IPv4 Resolver</p>
                  <p className="text-[11px] font-mono text-[#64748B]">Notifications envoyées à kantchiezeckiel@gmail.com</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
