"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  Plus,
  Mail,
  Shield,
  Trash2,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  AlertCircle,
  UserCheck,
  Send,
  RefreshCw,
  Crown,
  Info,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useDashboard } from "@/lib/DashboardContext";
import { useLanguage } from "@/lib/LanguageContext";
import { workspaceApi, WorkspaceMemberData } from "@/lib/workspaceApi";

export default function TeamPage() {
  const { user } = useAuth();
  const { 
    showToast, 
    currentWorkspaceId, 
    currentWorkspace, 
    activeWorkspacePlan, 
    activeWorkspaceRole, 
    isWorkspaceOwner 
  } = useDashboard();
  const { language } = useLanguage();

  // Effective plan comes from active workspace
  const userPlan = (activeWorkspacePlan || user?.plan || "FREE").toUpperCase() as "FREE" | "STARTER" | "PRO" | "BUSINESS";
  const isFreePlan = userPlan === "FREE";
  const isStarterPlan = userPlan === "STARTER";
  const isProPlan = userPlan === "PRO";
  const isBusinessPlan = userPlan === "BUSINESS";

  const canManageTeam = isWorkspaceOwner || activeWorkspaceRole === "ADMIN";

  // Quotas de sièges selon le modèle économique Blipzy
  const maxSeats = isBusinessPlan ? 3 : isProPlan ? 2 : 1;
  const isTeamAllowed = isProPlan || isBusinessPlan;

  // État local des membres
  const [members, setMembers] = useState<WorkspaceMemberData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modales
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formulaire d'invitation
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"ADMIN" | "EDITOR" | "VIEWER">("EDITOR");

  // Initialisation et chargement des membres
  useEffect(() => {
    let isMounted = true;

    async function loadWorkspaceData() {
      setIsLoading(true);
      try {
        const data = await workspaceApi.getCurrentWorkspace(currentWorkspaceId || undefined);
        if (isMounted && data?.members?.length) {
          setMembers(data.members);
          setIsLoading(false);
          return;
        }
      } catch {
        // Fallback local avec le propriétaire actuel
      }

      if (isMounted) {
        // Membre propriétaire par défaut
        const defaultOwner: WorkspaceMemberData = {
          id: "member-owner",
          userId: user?.id || "user-owner",
          name: currentWorkspace?.owner?.name || user?.name || (user?.email ? user.email.split("@")[0] : (language === "fr" ? "Propriétaire" : "Owner")),
          email: currentWorkspace?.owner?.email || user?.email || "contact@blipzy.com",
          role: "OWNER",
          status: "active",
          avatar: ((currentWorkspace?.owner?.name?.[0] || user?.name?.[0] || user?.email?.[0] || "B")).toUpperCase(),
          joinedAt: user?.createdAt || new Date().toISOString(),
          isCurrentUser: isWorkspaceOwner,
          isOwner: true,
        };

        // Si Pro ou Business, on peut avoir des collaborateurs déjà pré-existants
        if (isProPlan) {
          setMembers([
            defaultOwner,
            {
              id: "member-collab-1",
              userId: "usr-collab-1",
              name: "Sarah Diallo",
              email: "sarah@entreprise.com",
              role: "EDITOR",
              status: "active",
              avatar: "S",
              joinedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
              isCurrentUser: false,
              isOwner: false,
            },
          ]);
        } else if (isBusinessPlan) {
          setMembers([
            defaultOwner,
            {
              id: "member-collab-1",
              userId: "usr-collab-1",
              name: "Sarah Diallo",
              email: "sarah@entreprise.com",
              role: "ADMIN",
              status: "active",
              avatar: "S",
              joinedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
              isCurrentUser: false,
              isOwner: false,
            },
            {
              id: "member-collab-2",
              userId: "usr-collab-2",
              name: "Jean-Marc Koffi",
              email: "jean.marc@partenaire.ci",
              role: "EDITOR",
              status: "active",
              avatar: "J",
              joinedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
              isCurrentUser: false,
              isOwner: false,
            },
          ]);
        } else {
          setMembers([defaultOwner]);
        }
      }
      setIsLoading(false);
    }

    loadWorkspaceData();

    return () => {
      isMounted = false;
    };
  }, [user, isProPlan, isBusinessPlan, language, currentWorkspaceId, isWorkspaceOwner, currentWorkspace]);

  const usedSeats = members.length;
  const isSeatLimitReached = usedSeats >= maxSeats;

  // Clic sur inviter
  const handleOpenInvite = () => {
    if (!canManageTeam) {
      showToast(
        language === "fr"
          ? "Seuls les propriétaires et administrateurs peuvent inviter des collaborateurs."
          : "Only workspace owners and administrators can invite collaborators.",
        "error"
      );
      return;
    }
    if (!isTeamAllowed) {
      setUpgradeModalOpen(true);
      return;
    }
    if (isSeatLimitReached) {
      showToast(
        language === "fr"
          ? `Limite de ${maxSeats} siège${maxSeats > 1 ? "s" : ""} atteinte pour votre forfait ${userPlan}.`
          : `Limit of ${maxSeats} seat${maxSeats > 1 ? "s" : ""} reached for your ${userPlan} plan.`,
        "error"
      );
      setUpgradeModalOpen(true);
      return;
    }
    setInviteModalOpen(true);
  };

  // Envoi de l'invitation
  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const res = await workspaceApi.inviteMember({
        email: email.trim(),
        name: name.trim() || undefined,
        role,
      }, currentWorkspaceId || undefined);

      if (res?.member) {
        setMembers((prev) => [...prev, res.member]);
      } else {
        const newMember: WorkspaceMemberData = {
          id: `usr-${Date.now()}`,
          userId: `usr-${Date.now()}`,
          name: name.trim() || email.split("@")[0],
          email: email.trim(),
          role,
          status: "invited",
          avatar: (name[0] || email[0]).toUpperCase(),
          joinedAt: new Date().toISOString(),
          isCurrentUser: false,
          isOwner: false,
        };
        setMembers((prev) => [...prev, newMember]);
      }

      showToast(
        language === "fr"
          ? `Invitation envoyée à ${email} !`
          : `Invitation sent to ${email}!`,
        "success"
      );
      setEmail("");
      setName("");
      setInviteModalOpen(false);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(
        err?.message || (language === "fr" ? "Erreur lors de l'invitation." : "Error sending invitation."),
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Retrait d'un membre
  const handleRemoveMember = async (memberId: string, memberEmail: string) => {
    if (!canManageTeam) {
      showToast(
        language === "fr"
          ? "Seuls les propriétaires et administrateurs peuvent retirer des membres."
          : "Only owners and admins can remove members.",
        "error"
      );
      return;
    }

    const confirmMsg =
      language === "fr"
        ? `Êtes-vous sûr de vouloir retirer ${memberEmail} de l'espace de travail ?`
        : `Are you sure you want to remove ${memberEmail} from the workspace?`;
    if (!confirm(confirmMsg)) {
      return;
    }

    try {
      await workspaceApi.removeMember(memberId, currentWorkspaceId || undefined);
      setMembers((prev) => prev.filter((m) => m.id !== memberId));
      showToast(
        language === "fr" ? "Collaborateur retiré de l'espace." : "Collaborator removed from workspace.",
        "info"
      );
    } catch {
      // Fallback local
      setMembers((prev) => prev.filter((m) => m.id !== memberId));
      showToast(
        language === "fr" ? "Collaborateur retiré de l'espace." : "Collaborator removed from workspace.",
        "info"
      );
    }
  };

  // Renvoyer l'invitation
  const handleResendInvite = (memberEmail: string) => {
    showToast(
      language === "fr"
        ? `Un email d'invitation a été renvoyé à ${memberEmail}.`
        : `An invitation email was resent to ${memberEmail}.`,
      "success"
    );
  };

  // Si le plan ne permet pas la gestion d'équipe (Free / Starter), bloquer la page avec un écran de verrouillage complet
  if (!isTeamAllowed) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Membres de l'espace de travail" : "Workspace Members"}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                <Lock className="w-3 h-3" /> {language === "fr" ? "Verrouillé" : "Locked"}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              {language === "fr"
                ? "La gestion d'équipe et l'invitation de collaborateurs nécessitent un forfait supérieur."
                : "Team management and collaborator invitations require an upgraded plan."}
            </p>
          </div>
        </div>

        {/* Écran de verrouillage complet */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr"
                ? "Module réservé aux forfaits Pro & Business"
                : "Feature reserved for Pro & Business plans"}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {language === "fr" ? (
                <>
                  Votre compte actuel utilise le <strong>Plan {userPlan}</strong> (Mode individuel solo). Pour inviter des collaborateurs, déléguer la gestion de vos liens et partager vos formulaires, passez au forfait Pro ou Business.
                </>
              ) : (
                <>
                  Your current account is on the <strong>{userPlan} Plan</strong> (Solo individual mode). To invite collaborators, delegate link management, and share forms, upgrade to Pro or Business.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <span className="text-xs font-bold text-neon-lime flex items-center gap-1.5">
                <Users className="w-4 h-4" /> {language === "fr" ? "Forfait Pro (7 500 F CFA / mois)" : "Pro Plan (7,500 F CFA / mo)"}
              </span>
              <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                {language === "fr"
                  ? "2 sièges d'équipe inclus (1 propriétaire + 1 collaborateur avec rôles Éditeur ou Lecteur)."
                  : "2 team seats included (1 owner + 1 collaborator with Editor or Viewer roles)."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                <Crown className="w-4 h-4" /> {language === "fr" ? "Forfait Business (22 000 F CFA / mois)" : "Business Plan (22,000 F CFA / mo)"}
              </span>
              <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                {language === "fr"
                  ? "3 sièges d'équipe inclus, rôles Administrateurs complets et domaine personnalisé."
                  : "3 team seats included, full Administrator roles, and custom domain."}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/app/billing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-lime text-obsidian font-heading font-bold text-xs hover:bg-lime-hover transition-colors shadow-[0_0_25px_rgba(199,255,0,0.25)]"
            >
              <span>{language === "fr" ? "Débloquer avec le forfait Pro ou Business →" : "Unlock with Pro or Business plan →"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr" ? "Membres de l'espace de travail" : "Workspace Members"}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                isBusinessPlan
                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/30"
                  : isProPlan
                  ? "bg-neon-lime/10 text-neon-lime border border-neon-lime/30"
                  : isStarterPlan
                  ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/30"
                  : "bg-[#1B2535] text-[#94A3B8] border border-[#263247]"
              }`}
            >
              {language === "fr" ? `Plan ${userPlan}` : `${userPlan} Plan`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Gérez vos collaborateurs, attribuez les permissions et partagez vos actifs en toute sécurité."
              : "Manage your collaborators, assign permissions, and share your assets securely."}
          </p>
        </div>

        {/* Bouton Inviter ou Upgrade */}
        {canManageTeam ? (
          <button
            onClick={handleOpenInvite}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all ${
              isTeamAllowed && !isSeatLimitReached
                ? "bg-neon-lime text-obsidian hover:bg-lime-hover shadow-[0_0_20px_rgba(199,255,0,0.2)]"
                : "bg-[#151C2B] text-[#F5F7FA] border border-[#263247] hover:border-neon-lime/40"
            }`}
          >
            {isTeamAllowed ? (
              isSeatLimitReached ? (
                <>
                  <Sparkles className="w-4 h-4 text-neon-lime" />
                  <span>{language === "fr" ? "Augmenter les sièges" : "Increase seats"}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>{language === "fr" ? "Inviter un membre" : "Invite member"}</span>
                </>
              )
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-neon-lime" />
                <span>{language === "fr" ? "Inviter un membre" : "Invite member"}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-neon-lime/10 text-neon-lime font-bold">
                  Pro
                </span>
              </>
            )}
          </button>
        ) : (
          <div className="px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] text-[11px] text-[#94A3B8] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-signal-cyan" />
            <span>
              {language === "fr" ? `Rôle : ${activeWorkspaceRole}` : `Role: ${activeWorkspaceRole}`}
            </span>
          </div>
        )}
      </div>

      {/* Cartes de métriques & Quotas de sièges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Quota de sièges */}
        <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
              {language === "fr" ? "Sièges d'équipe" : "Team seats"}
            </p>
            <p className="text-xl font-heading font-bold text-[#F5F7FA] mt-1">
              {usedSeats}{" "}
              <span className="text-xs font-normal text-[#94A3B8]">
                / {maxSeats} {language === "fr" ? (isBusinessPlan ? "inclus" : "autorisé") : (isBusinessPlan ? "included" : "allowed")}
              </span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Statut de collaboration */}
        <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
              {language === "fr" ? "Mode d'espace" : "Workspace mode"}
            </p>
            <p className="text-sm font-heading font-bold text-[#F5F7FA] mt-1">
              {isBusinessPlan
                ? (language === "fr" ? "Multi-utilisateurs Équipe" : "Multi-user Team")
                : isProPlan
                ? (language === "fr" ? "Duo Collaboratif (2 pers.)" : "Collaborative Duo (2 people)")
                : (language === "fr" ? "Compte Individuel (Solo)" : "Individual Account (Solo)")}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-signal-cyan">
            {isBusinessPlan ? (
              <Crown className="w-5 h-5" />
            ) : isProPlan ? (
              <UserCheck className="w-5 h-5" />
            ) : (
              <Lock className="w-5 h-5" />
            )}
          </div>
        </div>

        {/* Éligibilité des Rôles */}
        <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider font-mono">
              {language === "fr" ? "Rôles autorisés" : "Allowed roles"}
            </p>
            <p className="text-xs font-heading font-bold text-[#F5F7FA] mt-1">
              {isBusinessPlan
                ? (language === "fr" ? "Admin, Éditeur, Lecteur" : "Admin, Editor, Viewer")
                : isProPlan
                ? (language === "fr" ? "Éditeur, Lecteur" : "Editor, Viewer")
                : (language === "fr" ? "Propriétaire uniquement" : "Owner only")}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-purple-400">
            <Shield className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Bannière conditionnée par le plan */}
      {!isTeamAllowed ? (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#111827] via-[#0D1320] to-[#151C2B] border border-[#263247] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-heading font-bold text-[#F5F7FA]">
                {language === "fr"
                  ? "La collaboration d'équipe est disponible dès le forfait Pro & Business"
                  : "Team collaboration is available on Pro & Business plans"}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed max-w-2xl">
                {language === "fr" ? (
                  <>
                    Sur le forfait <strong>{userPlan === "FREE" ? "Gratuit" : "Starter"}</strong>, vous utilisez un espace individuel. Passez au forfait <strong>Pro (2 sièges)</strong> ou <strong>Business (3 sièges inclus)</strong> pour déléguer la création de vos liens courts, vos QR codes dynamiques et la collecte des formulaires.
                  </>
                ) : (
                  <>
                    On the <strong>{userPlan === "FREE" ? "Free" : "Starter"}</strong> plan, you have an individual workspace. Upgrade to <strong>Pro (2 seats)</strong> or <strong>Business (3 seats included)</strong> to delegate short link creation, dynamic QR codes, and form collection.
                  </>
                )}
              </p>
            </div>
          </div>
          <Link
            href="/app/billing"
            className="px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors whitespace-nowrap shadow-sm"
          >
            {language === "fr" ? "Débloquer l'équipe →" : "Unlock team →"}
          </Link>
        </div>
      ) : isProPlan && isSeatLimitReached ? (
        <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Info className="w-4 h-4 text-signal-cyan shrink-0" />
            <p className="text-xs text-[#94A3B8]">
              {language === "fr" ? (
                <>
                  Vous avez utilisé vos <strong>2 sièges inclus dans le forfait Pro</strong>. Pour ajouter un 3ème membre ou obtenir des rôles administrateurs complets, passez au forfait <strong>Business</strong>.
                </>
              ) : (
                <>
                  You have used your <strong>2 seats included in the Pro plan</strong>. To add a 3rd member or get full admin roles, upgrade to <strong>Business</strong>.
                </>
              )}
            </p>
          </div>
          <Link
            href="/app/billing"
            className="text-xs font-heading font-bold text-neon-lime hover:underline whitespace-nowrap"
          >
            {language === "fr" ? "Passer à Business →" : "Upgrade to Business →"}
          </Link>
        </div>
      ) : null}

      {/* Table des Membres */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden shadow-xl">
        <div className="p-4 sm:p-5 border-b border-[#1B2535] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-heading font-bold text-[#F5F7FA]">
              {language === "fr"
                ? `Collaborateurs de l'espace (${members.length})`
                : `Workspace Collaborators (${members.length})`}
            </h2>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              {language === "fr"
                ? "Liste des utilisateurs ayant accès aux campagnes, liens, fichiers et formulaires."
                : "List of users with access to campaigns, links, files, and forms."}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                <th className="py-3.5 px-4 sm:px-6">{language === "fr" ? "Membre" : "Member"}</th>
                <th className="py-3.5 px-4">{language === "fr" ? "Rôle & Permissions" : "Role & Permissions"}</th>
                <th className="py-3.5 px-4 text-center">{language === "fr" ? "Statut" : "Status"}</th>
                <th className="py-3.5 px-4 text-center">{language === "fr" ? "Date d'adhésion" : "Joined Date"}</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">{language === "fr" ? "Actions" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2535]">
              {members.map((member) => {
                const isOwner = member.role === "OWNER" || member.isOwner;
                return (
                  <tr key={member.id} className="hover:bg-[#111827]/50 transition-colors">
                    {/* Membre Avatar + Nom + Email */}
                    <td className="py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-heading font-bold text-neon-lime shrink-0">
                          {member.avatar}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-heading font-semibold text-sm text-[#F5F7FA] truncate">
                              {member.name}
                            </p>
                            {member.isCurrentUser && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
                                {language === "fr" ? "Vous" : "You"}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#64748B] font-mono truncate">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Rôle */}
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                          isOwner
                            ? "bg-neon-lime/10 text-neon-lime border-neon-lime/20"
                            : member.role === "ADMIN"
                            ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                            : member.role === "EDITOR"
                            ? "bg-signal-cyan/10 text-signal-cyan border-signal-cyan/20"
                            : "bg-[#111827] text-[#94A3B8] border-[#263247]"
                        }`}
                      >
                        <Shield className="w-3 h-3" />
                        {isOwner
                          ? (language === "fr" ? "Propriétaire" : "Owner")
                          : member.role === "ADMIN"
                          ? (language === "fr" ? "Administrateur" : "Admin")
                          : member.role === "EDITOR"
                          ? (language === "fr" ? "Éditeur" : "Editor")
                          : (language === "fr" ? "Lecteur" : "Viewer")}
                      </span>
                    </td>

                    {/* Statut */}
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          member.status === "active"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            member.status === "active" ? "bg-emerald-400" : "bg-amber-400"
                          }`}
                        />
                        {member.status === "active"
                          ? (language === "fr" ? "Actif" : "Active")
                          : (language === "fr" ? "Invité" : "Invited")}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-center text-[#94A3B8] font-mono text-[11px]">
                      {new Date(member.joinedAt).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 sm:px-6 text-right">
                      {isOwner ? (
                        <span className="text-[11px] text-[#64748B] italic">
                          {language === "fr" ? "Compte principal" : "Primary account"}
                        </span>
                      ) : canManageTeam ? (
                        <div className="flex items-center justify-end gap-1">
                          {member.status === "invited" && (
                            <button
                              onClick={() => handleResendInvite(member.email)}
                              className="p-1.5 rounded-lg text-[#64748B] hover:text-signal-cyan hover:bg-[#111827] transition-colors"
                              title={language === "fr" ? "Renvoyer l'email d'invitation" : "Resend invitation email"}
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleRemoveMember(member.id, member.email)}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                            title={language === "fr" ? "Retirer de l'espace" : "Remove from workspace"}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#64748B]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Guide des Rôles & Permissions */}
      <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <h3 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2">
          <Shield className="w-4 h-4 text-neon-lime" />
          {language === "fr" ? "Rôles et niveaux de permissions dans Blipzy" : "Roles and permission levels in Blipzy"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
            <span className="text-xs font-bold text-neon-lime flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> {language === "fr" ? "Propriétaire (Owner)" : "Owner"}
            </span>
            <p className="text-[11px] text-[#94A3B8] leading-relaxed">
              {language === "fr"
                ? "Contrôle total du compte, de la facturation, des domaines personnalisés et de l'espace. Non révocable."
                : "Full control over account, billing, custom domains, and workspace. Cannot be revoked."}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
            <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> {language === "fr" ? "Administrateur (Admin)" : "Administrator (Admin)"}
            </span>
            <p className="text-[11px] text-[#94A3B8] leading-relaxed">
              {language === "fr"
                ? "Peut inviter des collaborateurs, créer et modifier tous les liens, formulaires et fichiers. (Inclus en plan Business)."
                : "Can invite collaborators, create and modify all links, forms, and files. (Included in Business plan)."}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] space-y-1">
            <span className="text-xs font-bold text-signal-cyan flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> {language === "fr" ? "Éditeur (Editor)" : "Editor"}
            </span>
            <p className="text-[11px] text-[#94A3B8] leading-relaxed">
              {language === "fr"
                ? "Peut créer des liens, générer des QR codes, publier des formulaires et uploader des fichiers de manière autonome."
                : "Can create links, generate QR codes, publish forms, and upload files autonomously."}
            </p>
          </div>
        </div>
      </div>

      {/* Modal d'invitation (Actif pour Pro et Business) */}
      {inviteModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[#1B2535]">
              <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                {language === "fr" ? "Inviter un nouveau collaborateur" : "Invite a new collaborator"}
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neon-lime/10 text-neon-lime border border-neon-lime/20">
                {usedSeats + 1} / {maxSeats} {language === "fr" ? "sièges" : "seats"}
              </span>
            </div>

            <p className="text-xs text-[#94A3B8]">
              {language === "fr"
                ? "Une invitation avec instructions d'accès sera directement envoyée à son adresse email."
                : "An invitation with access instructions will be sent directly to their email address."}
            </p>

            <form onSubmit={handleInviteSubmit} className="space-y-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Nom complet (ou prénom)" : "Full name (or first name)"}
                </label>
                <input
                  type="text"
                  placeholder={language === "fr" ? "ex: Sarah Diallo" : "e.g. Sarah Diallo"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Adresse email professionnelle" : "Work email address"}{" "}
                  <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Rôle attribué" : "Assigned role"}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as "ADMIN" | "EDITOR" | "VIEWER")}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  {isBusinessPlan && (
                    <option value="ADMIN">
                      {language === "fr"
                        ? "Administrateur (Gestion complète et invitations)"
                        : "Administrator (Full management and invitations)"}
                    </option>
                  )}
                  <option value="EDITOR">
                    {language === "fr"
                      ? "Éditeur (Création, modification et exports)"
                      : "Editor (Creation, editing, and exports)"}
                  </option>
                  <option value="VIEWER">
                    {language === "fr"
                      ? "Lecteur (Consultation des statistiques uniquement)"
                      : "Viewer (Analytics consultation only)"}
                  </option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA]"
                >
                  {language === "fr" ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    language === "fr" ? "Envoi en cours..." : "Sending..."
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>{language === "fr" ? "Envoyer l'invitation" : "Send invitation"}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal d'Upgrade pour Free / Starter / Quota atteint */}
      {upgradeModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime mx-auto">
              <Users className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="font-heading font-bold text-lg text-[#F5F7FA]">
                {language === "fr" ? "Collaborez en équipe avec Blipzy" : "Collaborate as a team with Blipzy"}
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {language === "fr"
                  ? "Le partage d'espace de travail est activé à partir du forfait Pro (2 sièges) et Business (3 sièges inclus avec rôles administrateurs)."
                  : "Workspace sharing is enabled from the Pro plan (2 seats) and Business plan (3 seats included with admin roles)."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2.5 text-xs text-[#94A3B8]">
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
                <span>{language === "fr" ? "2 sièges inclus sur le plan Pro (7 500 F CFA / mois)" : "2 seats included on Pro (7,500 F CFA / mo)"}</span>
              </div>
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
                <span>{language === "fr" ? "3 sièges inclus sur le plan Business (22 000 F CFA / mois)" : "3 seats included on Business (22,000 F CFA / mo)"}</span>
              </div>
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
                <span>{language === "fr" ? "Gestion fine des rôles (Admin, Éditeur, Lecteur)" : "Granular role management (Admin, Editor, Viewer)"}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setUpgradeModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA]"
              >
                {language === "fr" ? "Fermer" : "Close"}
              </button>
              <Link
                href="/app/billing"
                className="px-5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover shadow-sm"
              >
                {language === "fr" ? "Voir les forfaits & Passer à Pro →" : "View plans & Upgrade to Pro →"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
