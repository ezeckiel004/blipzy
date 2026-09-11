"use client";

import React, { useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export default function BillingPage() {
  const { showToast } = useDashboard();
  const [currentPlan, setCurrentPlan] = useState<"free" | "pro" | "business">("pro");

  const handleUpgrade = (plan: string) => {
    showToast(`Mise à niveau vers le plan ${plan} demandée !`);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="pb-6 border-b border-[#18202E]">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7F2]">
          Facturation &amp; Utilisation
        </h1>
        <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
          Gérez votre abonnement, consultez vos quotas d'utilisation et téléchargez vos factures.
        </p>
      </div>

      {/* Quotas Overview */}
      <div className="p-6 rounded-3xl bg-[#0D1321] border border-[#202938] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neon-lime">
              Abonnement actuel
            </span>
            <h3 className="font-heading font-bold text-xl text-[#F5F7F2] mt-0.5">
              Plan Pro (Mensuel)
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Renouvellement le 1er Oct 2026
          </span>
        </div>

        {/* Resource Usage Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#202938]">
            <div className="flex justify-between text-xs text-[#98A2B3] mb-1.5">
              <span>Liens actifs</span>
              <span className="font-mono text-neon-lime">4 / 1,000</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#18202E] overflow-hidden">
              <div className="h-full bg-neon-lime w-[1%]" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111827] border border-[#202938]">
            <div className="flex justify-between text-xs text-[#98A2B3] mb-1.5">
              <span>QR Dynamiques</span>
              <span className="font-mono text-signal-cyan">3 / 250</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#18202E] overflow-hidden">
              <div className="h-full bg-signal-cyan w-[2%]" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111827] border border-[#202938]">
            <div className="flex justify-between text-xs text-[#98A2B3] mb-1.5">
              <span>Stockage Fichiers</span>
              <span className="font-mono text-[#8B5CF6]">69.4 Mo / 20 Go</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#18202E] overflow-hidden">
              <div className="h-full bg-[#8B5CF6] w-[4%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Available Plans Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Starter Plan */}
        <div className="p-6 rounded-3xl bg-[#0D1321] border border-[#202938] flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7F2]">Gratuit</h4>
            <p className="text-xs text-[#98A2B3] mt-1">Pour tester et débuter sans frais.</p>
            <p className="font-heading font-bold text-2xl text-[#F5F7F2] mt-4">0 €</p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#98A2B3]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> 20 liens courts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> 5 QR codes dynamiques
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> 500 Mo de stockage
              </li>
            </ul>
          </div>

          <button
            disabled
            className="mt-6 w-full py-2 rounded-xl border border-[#202938] text-xs text-[#667085] cursor-not-allowed"
          >
            Plan par défaut
          </button>
        </div>

        {/* Pro Plan (Active) */}
        <div className="p-6 rounded-3xl bg-[#0D1321] border-2 border-neon-lime relative flex flex-col justify-between shadow-[0_0_30px_rgba(199,255,0,0.12)]">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-neon-lime text-obsidian font-heading font-bold text-[10px] uppercase tracking-wider">
            Plan Actuel
          </span>

          <div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7F2]">Pro</h4>
            <p className="text-xs text-[#98A2B3] mt-1">Idéal pour créateurs et PME en croissance.</p>
            <p className="font-heading font-bold text-2xl text-[#F5F7F2] mt-4">
              29 € <span className="text-xs font-normal text-[#98A2B3]">/ mois</span>
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#F5F7F2]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> Liens &amp; QR illimités
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> Domaines personnalisés
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> 20 Go de fichiers protégés
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> Formulaires sans restriction
              </li>
            </ul>
          </div>

          <button
            disabled
            className="mt-6 w-full py-2.5 rounded-xl bg-[#111827] text-neon-lime text-xs font-heading font-semibold border border-neon-lime/40"
          >
            Abonnement actif
          </button>
        </div>

        {/* Business Plan */}
        <div className="p-6 rounded-3xl bg-[#0D1321] border border-[#202938] flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7F2]">Entreprise</h4>
            <p className="text-xs text-[#98A2B3] mt-1">Pour grandes équipes et agences.</p>
            <p className="font-heading font-bold text-2xl text-[#F5F7F2] mt-4">
              79 € <span className="text-xs font-normal text-[#98A2B3]">/ mois</span>
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#98A2B3]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> Tout le plan Pro inclus
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> Support dédié 24/7 &amp; SLA
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-lime" /> SSO / SAML &amp; Audit Logs
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleUpgrade("Entreprise")}
            className="mt-6 w-full py-2.5 rounded-xl bg-[#111827] border border-[#202938] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7F2] hover:text-neon-lime transition-colors"
          >
            Contacter les ventes
          </button>
        </div>
      </div>
    </div>
  );
}
