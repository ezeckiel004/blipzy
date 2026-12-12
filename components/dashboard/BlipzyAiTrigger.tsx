"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Zap, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AiAssistantStudioModal } from "./AiAssistantStudioModal";
import { useLanguage } from "@/lib/LanguageContext";
import type { AiGeneratedForm } from "@/lib/aiAssistantApi";

interface BlipzyAiTriggerProps {
  defaultMode?: "auto" | "form" | "qr" | "link";
  onApplyToForm?: (data: AiGeneratedForm) => void;
}

export function openBlipzyAiStudio(mode: "auto" | "form" | "qr" | "link" = "auto") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-blipzy-ai-studio", { detail: { mode } }));
  }
}

export function BlipzyAiTrigger({
  defaultMode = "auto",
  onApplyToForm,
}: BlipzyAiTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState<"auto" | "form" | "qr" | "link">(defaultMode);
  const [isHovered, setIsHovered] = useState(false);
  const { language } = useLanguage();
  const isFr = language === "fr";

  // Global event listener for custom triggers
  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      const mode = (e as CustomEvent<{ mode?: "auto" | "form" | "qr" | "link" }>).detail?.mode;
      if (mode) {
        setCurrentMode(mode);
      }
      setIsOpen(true);
    };
    window.addEventListener("open-blipzy-ai-studio", handleOpenEvent);
    return () => window.removeEventListener("open-blipzy-ai-studio", handleOpenEvent);
  }, []);

  // Keyboard shortcut listener (Cmd+J / Ctrl+J)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Floating Trigger Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative group cursor-pointer"
        >
          {/* Subtle Outer Neon Breathing Halo */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#2563EB] via-[#45B8F5] to-[#2563EB] opacity-60 group-hover:opacity-100 blur-md transition-all duration-500 animate-pulse" />

          {/* Main Floating Capsule */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#071426] border border-[#45B8F5]/50 shadow-[0_10px_35px_rgba(7,20,38,0.9)] text-white backdrop-blur-xl transition-all cursor-pointer"
          >
            {/* Pulsing Neural Core Icon */}
            <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#45B8F5] text-white shadow-[0_0_15px_rgba(69,184,245,0.8)]">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span className="absolute inset-0 rounded-full bg-[#45B8F5] opacity-40 animate-ping" />
            </div>

            {/* Label */}
            <div className="flex items-center gap-1.5 text-xs font-heading font-extrabold tracking-tight">
              <span>Blipzy AI</span>
              <span className="px-1.5 py-0.2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[9px] font-mono font-bold tracking-wider">
                PRO
              </span>
            </div>

            {/* Shortcut Chip */}
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-[#94A3B8]">
              ⌘J
            </span>
          </button>

          {/* Hover Tooltip */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-full right-0 mb-3 px-3.5 py-1.5 rounded-xl bg-[#0B1C33]/95 border border-[#45B8F5]/30 text-white text-[11px] font-medium shadow-2xl backdrop-blur-md whitespace-nowrap pointer-events-none"
              >
                <span>{isFr ? "Assistant IA Génératif (Ctrl+J)" : "AI Studio Assistant (Ctrl+J)"}</span>
                <div className="absolute top-full right-6 -mt-1 border-4 border-transparent border-t-[#0B1C33]" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* The AI Studio Modal */}
      <AiAssistantStudioModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        defaultMode={currentMode}
        onApplyToForm={onApplyToForm}
      />
    </>
  );
}
