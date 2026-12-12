"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { afterEffect } from "@/lib/deferred";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  animate,
  AnimatePresence,
} from "motion/react";

export function LoadingOverlay() {
  const [mounted, setMounted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Motion Value for loading progress (0 -> 1)
  const rawProgress = useMotionValue(0);

  // Physics-based spring progress for organic feel
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 70,
    damping: 18,
    restDelta: 0.001,
  });

  // Phase 1: Center line vertical extension from center (scaleY: 0 -> 1)
  const lineScaleY = useTransform(smoothProgress, [0, 0.4], [0, 1]);
  const centerLineOpacity = useTransform(
    smoothProgress,
    [0, 0.08, 0.45, 0.52],
    [0, 1, 1, 0]
  );

  // Central logo / badge animation
  const badgeOpacity = useTransform(
    smoothProgress,
    [0.12, 0.28, 0.44, 0.52],
    [0, 1, 1, 0]
  );
  const badgeScale = useTransform(
    smoothProgress,
    [0.12, 0.32, 0.48],
    [0.85, 1, 1.05]
  );

  // Phase 2: Horizontal line reveal with clipPath polygon
  // Left curtain edge moves from 50% -> 0%
  const leftEdge = useTransform(smoothProgress, [0.46, 0.98], [50, 0]);
  const leftClip = useMotionTemplate`polygon(0% 0%, ${leftEdge}% 0%, ${leftEdge}% 100%, 0% 100%)`;

  // Right curtain edge moves from 50% -> 100%
  const rightEdge = useTransform(smoothProgress, [0.46, 0.98], [50, 100]);
  const rightClip = useMotionTemplate`polygon(${rightEdge}% 0%, 100% 0%, 100% 100%, ${rightEdge}% 100%)`;

  // Luminous laser borders tracking the parting edges
  const leftLinePos = useMotionTemplate`${leftEdge}%`;
  const rightLinePos = useMotionTemplate`${rightEdge}%`;
  const revealLinesOpacity = useTransform(
    smoothProgress,
    [0.46, 0.54, 0.9, 0.98],
    [0, 1, 1, 0]
  );

  useEffect(() => {
    const cancelMounted = afterEffect(() => setMounted(true));

    // Drive the loading animation from 0 to 1
    const controls = animate(rawProgress, 1, {
      duration: 1.7,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        // Small buffer to ensure curtain is completely open
        setTimeout(() => {
          setIsComplete(true);
        }, 180);
      },
    });

    return () => {
      cancelMounted();
      controls.stop();
    };
  }, [rawProgress]);

  if (!mounted || isComplete) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <div
          className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none"
          aria-hidden="true"
        >
          {/* Left Curtain Panel with dynamic clipPath polygon */}
          <motion.div
            style={{ clipPath: leftClip }}
            className="absolute inset-0 bg-[#080B12] pointer-events-auto"
          />

          {/* Right Curtain Panel with dynamic clipPath polygon */}
          <motion.div
            style={{ clipPath: rightClip }}
            className="absolute inset-0 bg-[#080B12] pointer-events-auto"
          />

          {/* Phase 1: Center Laser Line extending vertically */}
          <motion.div
            style={{
              scaleY: lineScaleY,
              opacity: centerLineOpacity,
            }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[var(--color-neon-lime)] to-transparent shadow-[0_0_16px_var(--color-neon-lime),0_0_32px_var(--color-neon-lime)] z-20 origin-center pointer-events-none"
          />

          {/* Central Brand Badge during initial line draw */}
          <motion.div
            style={{
              opacity: badgeOpacity,
              scale: badgeScale,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3 pointer-events-none"
          >
            <div className="relative flex items-center justify-center">
              {/* Pulsing halo around emblem */}
              <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl animate-pulse scale-150" />
              <div className="relative px-5 py-2.5 rounded-full bg-[#0D1320]/95 border border-[#263247] shadow-[0_0_35px_rgba(59,130,246,0.3)] flex items-center gap-3 backdrop-blur-md">
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <Image
                    src="/blipzy-icon.png"
                    alt="Blipzy Emblem"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                    priority
                  />
                </div>
                <span className="font-heading font-bold text-lg tracking-tight text-[#F5F7FA]">
                  Blipzy<span className="text-neon-lime">.</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Phase 2: Left Parting Laser Line */}
          <motion.div
            style={{
              left: leftLinePos,
              opacity: revealLinesOpacity,
            }}
            className="absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[var(--color-neon-lime)] to-transparent shadow-[0_0_12px_var(--color-neon-lime),0_0_24px_var(--color-neon-lime)] z-20 pointer-events-none -translate-x-full"
          />

          {/* Phase 2: Right Parting Laser Line */}
          <motion.div
            style={{
              left: rightLinePos,
              opacity: revealLinesOpacity,
            }}
            className="absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[var(--color-neon-lime)] to-transparent shadow-[0_0_12px_var(--color-neon-lime),0_0_24px_var(--color-neon-lime)] z-20 pointer-events-none"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
