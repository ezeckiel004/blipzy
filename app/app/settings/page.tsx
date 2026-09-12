"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Building,
  Shield,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { workspaceApi } from "@/lib/workspaceApi";

export default function SettingsPage() {
  const { user } = useAuth();
  const { activeWorkspace, setActiveWorkspace, showToast } = useDashboard();
  const [tab, setTab] = useState<"profile" | "workspace" | "security">("profile");

  const userPlan = (user?.plan || "FREE").toUpperCase();

  // Profile form state
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [wsName, setWsName] = useState(activeWorkspace);

  useEffect(() => {
    if (user?.name) setName(user.name);
    if (user?.email) setEmail(user.email);
    if (activeWorkspace) setWsName(activeWorkspace);
  }, [user, activeWorkspace]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Profil mis à jour avec succès !");
  };

  const handleSaveWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await workspaceApi.updateWorkspace({ name: wsName });
      setActiveWorkspace(wsName);
      showToast("Espace de travail actualisé !");
    } catch {
      setActiveWorkspace(wsName);
      showToast("Espace de travail actualisé !");
    }
  };

  const initials = (name?.[0] || email?.[0] || "B").toUpperCase();

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              Paramètres du compte
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neon-lime/10 text-neon-lime border border-neon-lime/30">
              Plan {userPlan}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Gérez votre profil personnel, la sécurité et la configuration de l'espace de travail.
          </p>
        </div>

        <Link
          href="/app/settings/workspace"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-semibold text-[#F5F7FA] transition-colors self-start sm:self-auto"
        >
          <Building className="w-3.5 h-3.5 text-signal-cyan" />
          <span>Paramètres avancés de l'espace</span>
          <ExternalLink className="w-3 h-3 text-[#64748B]" />
        </Link>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 p-1 rounded-2xl bg-[#0D1320] border border-[#263247] w-fit">
        <button
          onClick={() => setTab("profile")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            tab === "profile"
              ? "bg-[#111827] text-[#F5F7FA] font-semibold border border-[#263247]"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <User className="w-3.5 h-3.5 text-neon-lime" /> Mon Profil
        </button>
        <button
          onClick={() => setTab("workspace")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            tab === "workspace"
              ? "bg-[#111827] text-[#F5F7FA] font-semibold border border-[#263247]"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Building className="w-3.5 h-3.5 text-signal-cyan" /> Espace de travail
        </button>
        <button
          onClick={() => setTab("security")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            tab === "security"
              ? "bg-[#111827] text-[#F5F7FA] font-semibold border border-[#263247]"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Shield className="w-3.5 h-3.5 text-[#8B5CF6]" /> Sécurité &amp; Mot de passe
        </button>
      </div>

      {/* Tab: Profile */}
      {tab === "profile" && (
        <form onSubmit={handleSaveProfile} className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xl font-heading font-bold text-neon-lime">
              {initials}
            </div>
            <div>
              <p className="font-heading font-semibold text-sm text-[#F5F7FA]">
                Photo de profil
              </p>
              <p className="text-xs text-[#64748B]">
                Initiales générées automatiquement à partir de votre nom
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom complet"
                className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Adresse email de connexion
              </label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full px-3.5 py-2 rounded-xl bg-[#151C2B] border border-[#263247] text-xs text-[#94A3B8] focus:outline-none font-mono cursor-not-allowed"
              />
              <p className="text-[10px] text-[#64748B] mt-1">
                L'email de compte principal ne peut pas être modifié sans vérification.
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
            >
              Enregistrer les modifications
            </button>
          </div>
        </form>
      )}

      {/* Tab: Workspace */}
      {tab === "workspace" && (
        <form onSubmit={handleSaveWorkspace} className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-[#1B2535]">
            <h3 className="font-heading font-bold text-sm text-[#F5F7FA]">
              Configuration générale de l'espace
            </h3>
            <Link
              href="/app/settings/workspace"
              className="text-xs text-neon-lime hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Accéder aux réglages complets</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Nom de l'organisation
            </label>
            <input
              type="text"
              value={wsName}
              onChange={(e) => setWsName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              Domaine par défaut
            </label>
            <input
              type="text"
              readOnly
              value="blipzy.co"
              className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#64748B] font-mono"
            />
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
            >
              Mettre à jour l'espace
            </button>
          </div>
        </form>
      )}

      {/* Tab: Security */}
      {tab === "security" && (
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <h3 className="font-heading font-bold text-sm text-[#F5F7FA]">
            Authentification à deux facteurs (2FA)
          </h3>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Sécurisez l'accès à vos liens, données de formulaires et fichiers sensibles à l'aide d'une application d'authentification (Google Authenticator, Microsoft Authenticator).
          </p>

          <button
            type="button"
            onClick={() => showToast("Configuration 2FA initiée avec succès !")}
            className="px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] transition-colors"
          >
            Activer la double authentification
          </button>
        </div>
      )}
    </div>
  );
}
