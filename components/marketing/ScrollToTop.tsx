"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function ScrollToTop() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  // Ce bouton flottant est strictement réservé aux pages publiques
  const isPublicPage = !pathname?.startsWith("/app");

  useEffect(() => {
    if (!isPublicPage) return;

    const toggleVisibility = () => {
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [isPublicPage]);

  if (!isPublicPage) return null;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const label = language === "fr" ? "Remonter en haut" : "Back to top";

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToTop}
        type="button"
        aria-label={label}
        title={label}
        className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0D1320] dark:bg-[#0D1320] light:bg-white border border-[#263247] hover:border-neon-lime text-neon-lime hover:text-white hover:bg-neon-lime transition-all duration-200 shadow-[0_8px_25px_rgba(0,0,0,0.35)] hover:shadow-[0_0_25px_rgba(47,111,255,0.45)] hover:scale-110 active:scale-95 cursor-pointer"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5] transition-transform duration-200 group-hover:-translate-y-0.5" />

        {/* Mini tooltip on hover */}
        <span className="absolute bottom-full mb-2 hidden group-hover:block px-2.5 py-1 rounded-lg bg-[#111827] text-[11px] font-semibold text-[#F5F7FA] whitespace-nowrap shadow-lg border border-[#263247] pointer-events-none animate-in fade-in zoom-in-95">
          {label}
        </span>
      </button>
    </div>
  );
}
