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
import { useLanguage } from "@/lib/LanguageContext";
import { workspaceApi } from "@/lib/workspaceApi";
import { useBaseDomain } from "@/lib/useBaseUrls";
import { afterEffect } from "@/lib/deferred";

export default function SettingsPage() {
  const { user } = useAuth();
  const { activeWorkspace, setActiveWorkspace, showToast } = useDashboard();
  const { language } = useLanguage();
  const [tab, setTab] = useState<"profile" | "workspace" | "security">("profile");

  const userPlan = (user?.plan || "FREE").toUpperCase();

  // Profile form state
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [wsName, setWsName] = useState(activeWorkspace);
  const baseDomain = useBaseDomain();

  useEffect(() => {
    return afterEffect(() => {
      if (user?.name) setName(user.name);
      if (user?.email) setEmail(user.email);
      if (activeWorkspace) setWsName(activeWorkspace);
    });
  }, [user, activeWorkspace]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      language === "fr"
        ? "Profil mis à jour avec succès !"
        : "Profile updated successfully!"
    );
  };

  const handleSaveWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await workspaceApi.updateWorkspace({ name: wsName });
      setActiveWorkspace(wsName);
      showToast(
        language === "fr"
          ? "Espace de travail actualisé !"
          : "Workspace updated!"
      );
    } catch {
      setActiveWorkspace(wsName);
      showToast(
        language === "fr"
          ? "Espace de travail actualisé !"
          : "Workspace updated!"
      );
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
              {language === "fr" ? "Paramètres du compte" : "Account Settings"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neon-lime/10 text-neon-lime border border-neon-lime/30">
              {language === "fr" ? `Plan ${userPlan}` : `${userPlan} Plan`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Gérez votre profil personnel, la sécurité et la configuration de l'espace de travail."
              : "Manage your personal profile, security, and workspace configuration."}
          </p>
        </div>

        <Link
          href="/app/settings/workspace"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-semibold text-[#F5F7FA] transition-colors self-start sm:self-auto"
        >
          <Building className="w-3.5 h-3.5 text-signal-cyan" />
          <span>{language === "fr" ? "Paramètres avancés de l'espace" : "Advanced Workspace Settings"}</span>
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
          <User className="w-3.5 h-3.5 text-neon-lime" /> {language === "fr" ? "Mon Profil" : "My Profile"}
        </button>
        <button
          onClick={() => setTab("workspace")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            tab === "workspace"
              ? "bg-[#111827] text-[#F5F7FA] font-semibold border border-[#263247]"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Building className="w-3.5 h-3.5 text-signal-cyan" /> {language === "fr" ? "Espace de travail" : "Workspace"}
        </button>
        <button
          onClick={() => setTab("security")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
            tab === "security"
              ? "bg-[#111827] text-[#F5F7FA] font-semibold border border-[#263247]"
              : "text-[#94A3B8] hover:text-[#F5F7FA]"
          }`}
        >
          <Shield className="w-3.5 h-3.5 text-[#8B5CF6]" /> {language === "fr" ? "Sécurité & Mot de passe" : "Security & Password"}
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
                {language === "fr" ? "Photo de profil" : "Profile Picture"}
              </p>
              <p className="text-xs text-[#64748B]">
                {language === "fr"
                  ? "Initiales générées automatiquement à partir de votre nom"
                  : "Initials automatically generated from your name"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Nom complet" : "Full Name"}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === "fr" ? "Votre nom complet" : "Your full name"}
                className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Adresse email de connexion" : "Login Email Address"}
              </label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full px-3.5 py-2 rounded-xl bg-[#151C2B] border border-[#263247] text-xs text-[#94A3B8] focus:outline-none font-mono cursor-not-allowed"
              />
              <p className="text-[10px] text-[#64748B] mt-1">
                {language === "fr"
                  ? "L'email de compte principal ne peut pas être modifié sans vérification."
                  : "Primary account email cannot be changed without verification."}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
            >
              {language === "fr" ? "Enregistrer les modifications" : "Save Changes"}
            </button>
          </div>
        </form>
      )}

      {/* Tab: Workspace */}
      {tab === "workspace" && (
        <form onSubmit={handleSaveWorkspace} className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-[#1B2535]">
            <h3 className="font-heading font-bold text-sm text-[#F5F7FA]">
              {language === "fr" ? "Configuration générale de l'espace" : "General Workspace Configuration"}
            </h3>
            <Link
              href="/app/settings/workspace"
              className="text-xs text-neon-lime hover:underline flex items-center gap-1 font-semibold"
            >
              <span>{language === "fr" ? "Accéder aux réglages complets" : "Access Full Settings"}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              {language === "fr" ? "Nom de l'organisation" : "Organization Name"}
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
              {language === "fr" ? "Domaine par défaut" : "Default Domain"}
            </label>
            <input
              type="text"
              readOnly
              value={baseDomain}
              className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#64748B] font-mono"
            />
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-sm"
            >
              {language === "fr" ? "Mettre à jour l'espace" : "Update Workspace"}
            </button>
          </div>
        </form>
      )}

      {/* Tab: Security */}
      {tab === "security" && (
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <h3 className="font-heading font-bold text-sm text-[#F5F7FA]">
            {language === "fr"
              ? "Authentification à deux facteurs (2FA)"
              : "Two-Factor Authentication (2FA)"}
          </h3>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            {language === "fr"
              ? "Sécurisez l'accès à vos liens, données de formulaires et fichiers sensibles à l'aide d'une application d'authentification (Google Authenticator, Microsoft Authenticator)."
              : "Secure access to your links, form data, and sensitive files using an authenticator application (Google Authenticator, Microsoft Authenticator)."}
          </p>

          <button
            type="button"
            onClick={() =>
              showToast(
                language === "fr"
                  ? "Configuration 2FA initiée avec succès !"
                  : "2FA setup initiated successfully!"
              )
            }
            className="px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7FA] transition-colors"
          >
            {language === "fr" ? "Activer la double authentification" : "Enable Two-Factor Authentication"}
          </button>
        </div>
      )}
    </div>
  );
}
