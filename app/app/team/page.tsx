"use client";

import React, { useState } from "react";
import {
  Users,
  Plus,
  Mail,
  Shield,
  Trash2,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function TeamPage() {
  const { team, addTeamMember, deleteTeamMember, showToast } = useDashboard();
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"Admin" | "Editor" | "Viewer">("Editor");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    addTeamMember({
      name: name.trim() || email.split("@")[0],
      email,
      role,
      status: "invited",
      avatar: (name[0] || email[0]).toUpperCase(),
    });

    setEmail("");
    setName("");
    setInviteModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Membres de l'espace de travail
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Gérez vos collaborateurs, attribuez les permissions et partagez les actifs.
          </p>
        </div>

        <button
          onClick={() => setInviteModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Inviter un membre</span>
        </button>
      </div>

      {/* Team Table */}
      <div className="rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1B2535] text-[#64748B] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                <th className="py-3 px-4">Membre</th>
                <th className="py-3 px-4">Rôle</th>
                <th className="py-3 px-4 text-center">Statut</th>
                <th className="py-3 px-4 text-center">Dernière activité</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2535]">
              {team.map((member) => (
                <tr key={member.id} className="hover:bg-[#111827]/60 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#151C2B] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-[#F5F7FA]">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-[#64748B] font-mono">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#111827] border border-[#263247] text-[#F5F7FA] font-medium text-[11px]">
                      <Shield className="w-3 h-3 text-neon-lime" />
                      {member.role}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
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
                      {member.status === "active" ? "Actif" : "En attente"}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-center text-[#94A3B8]">
                    {member.lastActive}
                  </td>

                  <td className="py-4 px-4 text-right">
                    {member.role !== "Owner" && (
                      <button
                        onClick={() => deleteTeamMember(member.id)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                        title="Retirer le membre"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {inviteModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-heading font-bold text-lg text-[#F5F7FA]">
              Inviter un nouveau membre
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Une invitation avec lien d'activation sécurisé sera envoyée par email.
            </p>

            <form onSubmit={handleInvite} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  placeholder="ex: Thomas Martin"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                  Adresse email <span className="text-neon-lime">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="thomas@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1">
                  Rôle &amp; Accès
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="Admin">Administrateur (Gestion complète)</option>
                  <option value="Editor">Éditeur (Création et modification)</option>
                  <option value="Viewer">Lecteur (Lecture seule)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover shadow-sm"
                >
                  Envoyer l'invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
