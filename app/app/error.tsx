"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, LayoutDashboard } from "lucide-react";

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Blipzy App Error Boundary]:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-amber-400">
          <AlertTriangle className="w-7 h-7 stroke-[1.75]" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
            Une erreur est survenue sur cette page
          </h2>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Un problème temporaire est survenu lors du chargement de la page. Vous pouvez recharger la page ou retourner au tableau de bord.
          </p>
          {error?.message && (
            <p className="font-mono text-[11px] text-amber-300 bg-amber-500/5 p-2 rounded-lg border border-amber-500/10 break-all mt-2">
              {error.message}
            </p>
          )}
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_15px_rgba(199,255,0,0.2)]"
          >
            <RefreshCw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Réessayer</span>
          </button>

          <Link
            href="/app/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Tableau de bord</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
