"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Search, CheckCircle2, User, Clock } from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function FormResponsesPage() {
  const { showToast } = useDashboard();

  const mockAnswers = [
    {
      id: "resp-1",
      submittedAt: "11 Sep 2026, 12:44",
      user: "Marc Lambert",
      email: "marc.lambert@techcorp.io",
      role: "Fondateur SaaS",
      volume: "500 liens/mois",
      feedback: "Interface rapide et clean. Hâte de tester l'intégration Zapier.",
    },
    {
      id: "resp-2",
      submittedAt: "11 Sep 2026, 10:12",
      user: "Claire Benali",
      email: "claire@growthagency.fr",
      role: "Responsable Marketing",
      volume: "1,200 liens/mois",
      feedback: "Les QR dynamiques modifiables sans réimpression nous font gagner un temps fou.",
    },
    {
      id: "resp-3",
      submittedAt: "10 Sep 2026, 17:30",
      user: "Théo Vasseur",
      email: "theo@vasseur-studio.com",
      role: "Designer Freelance",
      volume: "150 liens/mois",
      feedback: "Superbe typographie et expérience dark mode au top.",
    },
  ];

  const handleExportCSV = () => {
    showToast("Fichier responses_export.csv téléchargé !");
  };

  return (
    <div className="space-y-6">
      <Link
        href="/app/forms"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#98A2B3] hover:text-[#F5F7F2] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour aux formulaires
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#18202E]">
        <div>
          <h1 className="text-2xl font-heading font-bold text-[#F5F7F2]">
            Réponses : Candidatures Beta Testeur Blipzy
          </h1>
          <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
            3 réponses récentes enregistrées • Taux de complétion 94.2%
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#202938] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7F2] transition-colors"
        >
          <Download className="w-4 h-4" /> Exporter en CSV
        </button>
      </div>

      <div className="rounded-3xl bg-[#0D1321] border border-[#202938] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#18202E] text-[#667085] font-semibold uppercase tracking-wider text-[10px] bg-[#111827]/40">
                <th className="py-3 px-4">Participant</th>
                <th className="py-3 px-4">Rôle</th>
                <th className="py-3 px-4">Volume estimé</th>
                <th className="py-3 px-4">Commentaire</th>
                <th className="py-3 px-4 text-right">Date de soumission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18202E]">
              {mockAnswers.map((resp) => (
                <tr key={resp.id} className="hover:bg-[#111827]/50 transition-colors">
                  <td className="py-4 px-4">
                    <p className="font-semibold text-[#F5F7F2]">{resp.user}</p>
                    <p className="text-[11px] text-[#667085] font-mono">{resp.email}</p>
                  </td>
                  <td className="py-4 px-4 text-[#98A2B3]">{resp.role}</td>
                  <td className="py-4 px-4 font-mono text-neon-lime">{resp.volume}</td>
                  <td className="py-4 px-4 text-[#98A2B3] max-w-xs truncate">
                    {resp.feedback}
                  </td>
                  <td className="py-4 px-4 text-right text-[#667085] font-mono">
                    {resp.submittedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
