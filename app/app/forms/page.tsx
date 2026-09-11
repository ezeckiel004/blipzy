"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Search,
  Plus,
  Copy,
  ExternalLink,
  Trash2,
  Users,
  CheckCircle2,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function FormsPage() {
  const { forms, deleteForm, showToast } = useDashboard();
  const [search, setSearch] = useState("");

  const filteredForms = forms.filter((f) =>
    f.title.toLowerCase().includes(search.toLowerCase())
  );

  const copyFormLink = (id: string) => {
    navigator.clipboard.writeText(`https://blipzy.co/f/${id}`);
    showToast("Lien public du formulaire copié !");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#18202E]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7F2]">
            Formulaires sans code
          </h1>
          <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
            Créez des formulaires sur mesure, collectez des leads et consultez les réponses en temps réel.
          </p>
        </div>

        <Link
          href="/app/forms/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Créer un formulaire</span>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
          <input
            type="text"
            placeholder="Rechercher un formulaire..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0D1321] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime/40"
          />
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms.map((form) => (
          <div
            key={form.id}
            className="p-5 rounded-3xl bg-[#0D1321] border border-[#202938] hover:border-[#2A364A] transition-all flex flex-col justify-between space-y-4 group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Publié
                </span>
                <span className="text-[10px] text-[#667085] font-mono">
                  {form.createdAt}
                </span>
              </div>

              <h3 className="font-heading font-bold text-base text-[#F5F7F2] line-clamp-1">
                {form.title}
              </h3>
              <p className="text-xs text-[#98A2B3] mt-1">
                {form.fieldsCount} questions configurées
              </p>

              {/* Stats Box */}
              <div className="mt-4 p-3 rounded-2xl bg-[#111827] border border-[#202938] grid grid-cols-2 gap-2 text-center">
                <div>
                  <p className="text-[10px] text-[#667085] uppercase tracking-wider">
                    Réponses
                  </p>
                  <p className="font-heading font-bold text-base text-[#F5F7F2] mt-0.5">
                    {form.responsesCount}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#667085] uppercase tracking-wider">
                    Complétion
                  </p>
                  <p className="font-heading font-bold text-base text-neon-lime mt-0.5">
                    {form.completionRate}%
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-[#18202E] flex items-center justify-between gap-2">
              <Link
                href={`/app/forms/${form.id}/responses`}
                className="flex-1 py-1.5 px-3 rounded-xl bg-[#111827] border border-[#202938] hover:border-neon-lime/40 text-xs font-medium text-[#F5F7F2] text-center transition-colors"
              >
                Voir réponses
              </Link>
              <button
                onClick={() => copyFormLink(form.id)}
                className="p-2 rounded-xl bg-[#111827] border border-[#202938] text-[#98A2B3] hover:text-[#F5F7F2] transition-colors"
                title="Copier le lien public"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deleteForm(form.id)}
                className="p-2 rounded-xl text-[#667085] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                title="Supprimer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
