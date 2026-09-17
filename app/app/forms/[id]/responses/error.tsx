"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, ArrowLeft, FileSpreadsheet } from "lucide-react";

export default function FormResponsesErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log complete error to browser console for inspection
    console.error("[Blipzy Form Responses Error Boundary]:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto text-rose-400">
          <AlertCircle className="w-7 h-7 stroke-[1.75]" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
            Une erreur est survenue
          </h2>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Impossible de charger les réponses de ce formulaire. Vous pouvez réactualiser ou retourner à la liste de vos formulaires.
          </p>
          {error?.message && (
            <p className="font-mono text-[11px] text-rose-400 bg-rose-500/5 p-2 rounded-lg border border-rose-500/10 break-all mt-2">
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
            href="/app/forms"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Mes formulaires</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
