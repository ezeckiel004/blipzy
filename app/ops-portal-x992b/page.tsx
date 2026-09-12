"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { adminApi, AdminUserItem } from "@/lib/adminApi";

export default function AdminPortalPage() {
  const { user, login, logout, isLoading: authLoading } = useAuth();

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

  const isAdmin = user?.role === "ADMIN";

  const showFeedback = (text: string, type: "success" | "error" = "success") => {
    setFeedbackMessage({ text, type });
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 4000);
  };

  // Chargement des utilisateurs quand admin connecté
  const loadUsers = async () => {
    if (!isAdmin) return;
    setIsLoadingUsers(true);
    try {
      const data = await adminApi.getUsers();
      if (data?.users) {
        setUsers(data.users);
      }
    } catch (err: any) {
      showFeedback(err?.message || "Erreur lors du chargement des utilisateurs.", "error");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadUsers();
    }
  }, [isAdmin]);

  // Connexion admin
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      await login(adminEmail.trim(), adminPassword);
    } catch (err: any) {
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
      showFeedback(res?.message || `Plan mis à jour avec succès vers ${newPlan} !`, "success");
    } catch (err: any) {
      showFeedback(err?.message || "Impossible de mettre à jour le plan.", "error");
    }
  };

  // Suppression d'utilisateur
  const handleDeleteUser = async (targetUserId: string, targetEmail: string) => {
    if (!confirm(`Confirmez-vous la suppression définitive du compte de ${targetEmail} et de toutes ses ressources ?`)) {
      return;
    }

    try {
      await adminApi.deleteUser(targetUserId);
      setUsers((prev) => prev.filter((u) => u.id !== targetUserId));
      showFeedback(`Utilisateur ${targetEmail} supprimé avec succès.`, "success");
    } catch (err: any) {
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
  const proCount = users.filter((u) => u.plan === "PRO").length;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#080B12] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-neon-lime border-t-transparent animate-spin" />
        <p className="text-xs font-mono text-[#94A3B8]">Chargement de la console...</p>
      </div>
    );
  }

  // Si non connecté en ADMIN : Écran de connexion sécurisé
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-center items-center p-4 relative">
        <div className="max-w-md w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-8 shadow-2xl space-y-6 relative overflow-hidden">
          {/* Accent Glow */}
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
              Portail sécurisé réservé à l'administrateur principal de la plateforme.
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

  // Dashboard Administrateur
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      {/* Top Navbar Admin */}
      <header className="h-16 px-4 sm:px-8 border-b border-[#263247] bg-[#0D1320] flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-neon-lime font-bold">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-sm text-[#F5F7FA]">
                Blipzy Admin Console
              </span>
              <span className="text-[9px] font-mono px-2 py-0.2 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold uppercase">
                Zone Restreinte
              </span>
            </div>
            <p className="text-[10px] text-[#64748B]">
              Connecté en tant que {user?.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/app/dashboard"
            className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors hidden sm:block"
          >
            Vue utilisateur
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151C2B] border border-[#263247] text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Feedback Alert */}
        {feedbackMessage && (
          <div
            className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 transition-all shadow-lg ${
              feedbackMessage.type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
            }`}
          >
            {feedbackMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedbackMessage.text}</span>
          </div>
        )}

        {/* Header & KPI Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Total Utilisateurs</p>
              <p className="text-2xl font-heading font-bold text-[#F5F7FA] mt-1">{totalCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Free</p>
              <p className="text-2xl font-heading font-bold text-[#94A3B8] mt-1">{freeCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-[#94A3B8]">
              <span className="font-mono text-xs font-bold">0 F</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Starter</p>
              <p className="text-2xl font-heading font-bold text-signal-cyan mt-1">{starterCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-signal-cyan">
              <span className="font-mono text-xs font-bold">2.5k</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Comptes Pro &amp; Business</p>
              <p className="text-2xl font-heading font-bold text-neon-lime mt-1">{proCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Toolbar: Search + Plan Filter */}
        <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par email, nom ou identifiant..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
            >
              <option value="ALL">Tous les forfaits</option>
              <option value="FREE">Plan Free (Gratuit)</option>
              <option value="STARTER">Plan Starter (2 500 FCFA)</option>
              <option value="PRO">Plan Pro (7 000 FCFA)</option>
            </select>

            <button
              onClick={loadUsers}
              disabled={isLoadingUsers}
              className="p-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
              title="Rafraîchir"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingUsers ? "animate-spin text-neon-lime" : ""}`} />
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden shadow-2xl">
          <div className="p-4 sm:p-5 border-b border-[#1B2535] flex items-center justify-between">
            <div>
              <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
                Liste des Utilisateurs ({filteredUsers.length})
              </h2>
              <p className="text-[11px] text-[#64748B]">
                Passez un utilisateur au plan Starter ou Pro en 1 clic dès réception de son paiement.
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
                  <th className="py-3 px-4 text-center">Date d'inscription</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2535]">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#64748B]">
                      Aucun utilisateur trouvé.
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
                                  title="Copier l'identifiant Supabase"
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
                              {u.resourcesCount.links}
                            </span>
                            <span title="QR codes" className="flex items-center gap-1">
                              <QrCode className="w-3 h-3 text-signal-cyan" />
                              {u.resourcesCount.qrCodes}
                            </span>
                            <span title="Fichiers" className="flex items-center gap-1">
                              <Files className="w-3 h-3 text-purple-400" />
                              {u.resourcesCount.files}
                            </span>
                            <span title="Formulaires" className="flex items-center gap-1">
                              <FileSpreadsheet className="w-3 h-3 text-emerald-400" />
                              {u.resourcesCount.forms}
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
      </main>
    </div>
  );
}
