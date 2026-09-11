"use client";

import React from "react";
import { motion } from "motion/react";

interface MotionLampProps {
  className?: string;
}

// Palette monochrome — un seul ton (blanc chaud) décliné en intensités,
// plus une base neutre très légèrement bleutée pour la profondeur.
// Plus de vert acide / émeraude : tout vient de la même famille de blancs.
const GLOW = "#F4F3EE"; // blanc chaud, cœur du halo
const GLOW_SOFT = "#C9CBD1"; // gris-argent, halo diffus
const BASE = "#0B0D12"; // fond quasi noir, très légèrement bleuté

export function MotionLamp({ className = "" }: MotionLampProps) {
  return (
    <div
      className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-full h-[700px] sm:h-[820px] pointer-events-none overflow-hidden z-0 flex flex-col items-center justify-start isolate ${className}`}
      aria-hidden="true"
    >
      {/* Mât de suspension minimal */}
      <div className="flex flex-col items-center z-30 pt-0">
        <div className="w-[1px] h-3 bg-gradient-to-b from-transparent to-[#2A2E38]" />
        <div className="w-12 h-1 rounded-full bg-[#171A21] border border-[#2A2E38]" />
      </div>

      {/* Filament de l'émetteur (barre lumineuse fine) */}
      <div className="relative z-30 flex flex-col items-center -mt-0.5">
        {/* Cœur blanc incandescent */}
        <motion.div
          animate={{
            width: ["14rem", "26rem", "14rem"],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-[3px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            boxShadow: `0 0 15px #FFFFFF, 0 0 34px ${GLOW}, 0 0 60px ${GLOW_SOFT}`,
          }}
        />

        {/* Halo secondaire, légèrement plus large et plus doux */}
        <motion.div
          animate={{
            width: ["20rem", "38rem", "20rem"],
            opacity: [0.4, 0.65, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-[2px] -mt-[2px] rounded-full"
          style={{
            background: `linear-gradient(to right, transparent, ${GLOW_SOFT}, transparent)`,
            boxShadow: `0 0 35px ${GLOW_SOFT}, 0 0 70px rgba(201,203,209,0.4)`,
          }}
        />

        {/* Diffusion sous l'émetteur */}
        <motion.div
          animate={{
            width: ["16rem", "32rem", "16rem"],
            opacity: [0.35, 0.6, 0.35],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-3 -mt-1 blur-sm"
          style={{
            background: `linear-gradient(to right, transparent, rgba(196,198,204,0.5), transparent)`,
          }}
        />
      </div>

      {/* Scène lumineuse principale */}
      <div className="relative w-full flex items-start justify-center isolate -mt-2">
        {/* 1. Faisceau conique gauche */}
        <motion.div
          initial={{ opacity: 0.5, scaleX: 0.9 }}
          animate={{
            opacity: [0.5, 0.75, 0.5],
            scaleX: [0.92, 1.08, 0.92],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(from 75deg at 100% 0%, rgba(244,243,238,0.5) 0deg, rgba(150,153,161,0.28) 28deg, rgba(11,13,18,0) 58deg)`,
          }}
          className="absolute top-0 right-1/2 h-[420px] sm:h-[500px] w-[26rem] sm:w-[38rem] md:w-[46rem] [transform-origin:top_right]"
        >
          <div className={`absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[${BASE}] to-transparent`} style={{ backgroundImage: `linear-gradient(to top, ${BASE}, transparent)` }} />
          <div className="absolute inset-y-0 left-0 w-36" style={{ backgroundImage: `linear-gradient(to right, ${BASE}, transparent)` }} />
        </motion.div>

        {/* 2. Faisceau conique droit */}
        <motion.div
          initial={{ opacity: 0.5, scaleX: 0.9 }}
          animate={{
            opacity: [0.5, 0.75, 0.5],
            scaleX: [0.92, 1.08, 0.92],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(from 227deg at 0% 0%, rgba(11,13,18,0) 0deg, rgba(150,153,161,0.28) 30deg, rgba(244,243,238,0.5) 58deg)`,
          }}
          className="absolute top-0 left-1/2 h-[420px] sm:h-[500px] w-[26rem] sm:w-[38rem] md:w-[46rem] [transform-origin:top_left]"
        >
          <div className="absolute inset-x-0 bottom-0 h-44" style={{ backgroundImage: `linear-gradient(to top, ${BASE}, transparent)` }} />
          <div className="absolute inset-y-0 right-0 w-36" style={{ backgroundImage: `linear-gradient(to left, ${BASE}, transparent)` }} />
        </motion.div>

        {/* 3. Cône de projection central */}
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scaleX: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            clipPath: "polygon(38% 0%, 62% 0%, 98% 100%, 2% 100%)",
            background:
              "linear-gradient(to bottom, rgba(244,243,238,0.30) 0%, rgba(201,203,209,0.12) 35%, rgba(150,153,161,0.05) 65%, transparent 100%)",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[34rem] sm:w-[50rem] md:w-[64rem] h-[520px] sm:h-[620px] pointer-events-none blur-[6px]"
        />

        {/* 4. Halo central dense (apex) */}
        <motion.div
          animate={{
            scale: [1, 1.14, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-[24rem] sm:w-[38rem] md:w-[48rem] h-52 rounded-full blur-[80px] pointer-events-none"
          style={{ backgroundColor: GLOW_SOFT }}
        />

        {/* 5. Halo interne, blanc pur, plus vif */}
        <motion.div
          animate={{
            width: ["14rem", "24rem", "14rem"],
            opacity: [0.55, 0.8, 0.55],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-6 left-1/2 -translate-x-1/2 w-80 h-28 rounded-full blur-[42px] pointer-events-none"
          style={{ backgroundColor: GLOW }}
        />

        {/* 6. Voile ambiant très diffus, quasi imperceptible */}
        <motion.div
          animate={{
            scale: [1.05, 0.95, 1.05],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-16 left-1/2 -translate-x-1/2 w-[36rem] sm:w-[52rem] h-60 rounded-full blur-[120px] pointer-events-none"
          style={{ backgroundColor: "#8B8E96" }}
        />
      </div>

      {/* 7. Fondu bas vers le fond */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none z-10"
        style={{ backgroundImage: `linear-gradient(to top, ${BASE}, rgba(11,13,18,0.85), transparent)` }}
      />
    </div>
  );
}