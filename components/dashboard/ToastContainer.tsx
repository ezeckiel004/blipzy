"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";

export function ToastContainer() {
  const { toasts, removeToast } = useDashboard();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#111827] border border-[#202938] shadow-[0_12px_40px_rgba(0,0,0,0.6)] text-xs text-[#F5F7F2] animate-in slide-in-from-bottom-2 fade-in duration-200"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {isSuccess && <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />}
              {isError && <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0" />}
              {!isSuccess && !isError && <Info className="w-4 h-4 text-signal-cyan shrink-0" />}
              <span className="truncate font-medium">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-[#98A2B3] hover:text-[#F5F7F2] rounded-lg transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
