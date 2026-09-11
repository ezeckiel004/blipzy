"use client";

import React, { useMemo } from "react";
import { motion } from "motion/react";

interface MotionGridProps {
    className?: string;
    columns?: number;
    rows?: number;
}

// Même famille de tons neutres que la version précédente (blanc chaud / argent),
// pour rester cohérent si les deux composants coexistent dans le projet.
const BASE = "#0B0D12";
const LINE = "rgba(255,255,255,0.06)";
const GLOW = "#F4F3EE";
const GLOW_SOFT = "#C9CBD1";

export function MotionGrid({
    className = "",
    columns = 16,
    rows = 9,
}: MotionGridProps) {
    // Chaque cellule reçoit un délai proportionnel à sa distance en diagonale
    // (row + col) : c'est ce qui crée l'effet de vague qui traverse la grille,
    // plutôt qu'un scintillement aléatoire — inspiré du principe de "stagger"
    // de Motion (voir motion.dev/docs/react-animation).
    const cells = useMemo(() => {
        const arr: { row: number; col: number; delay: number }[] = [];
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < columns; col++) {
                arr.push({ row, col, delay: (row + col) * 0.09 });
            }
        }
        return arr;
    }, [rows, columns]);

    const pulseDuration = 1.6;
    const maxDelay = (rows - 1 + columns - 1) * 0.09;
    // Pause commune entre deux passages de la vague, pour que toutes les
    // cellules partagent le même cycle (leur décalage initial reste stable).
    const repeatDelay = Math.max(1.2, maxDelay);

    return (
        <div
            className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none isolate ${className}`}
            style={{ backgroundColor: BASE }}
            aria-hidden="true"
        >
            {/* Lignes de grille statiques (le "quadrillage" de fond) */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`,
                    backgroundSize: `${100 / columns}% ${100 / rows}%`,
                }}
            />

            {/* Cellules animées : une vague diagonale traverse la grille en boucle */}
            <div
                className="absolute inset-0 grid"
                style={{
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                }}
            >
                {cells.map(({ row, col, delay }) => (
                    <div key={`${row}-${col}`} className="relative">
                        <motion.div
                            className="absolute inset-[1px] rounded-[1px]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.55, 0] }}
                            transition={{
                                duration: pulseDuration,
                                delay,
                                repeat: Infinity,
                                repeatDelay: repeatDelay - pulseDuration + (maxDelay - delay),
                                ease: "easeInOut",
                            }}
                            style={{
                                background: GLOW_SOFT,
                                boxShadow: `0 0 6px ${GLOW}, 0 0 2px ${GLOW}`,
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Faisceau de balayage : une bande lumineuse fine traverse l'écran
          horizontalement, en écho à la vague diagonale des cellules. */}
            <motion.div
                className="absolute top-0 bottom-0 left-0 w-[16%]"
                style={{
                    background: `linear-gradient(90deg, transparent, rgba(244,243,238,0.07), transparent)`,
                }}
                initial={{ left: "-20%" }}
                animate={{ left: "120%" }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 1.4,
                }}
            />

            {/* Vignettage doux vers les bords pour fondre la grille dans le fond */}
            <div
                className="absolute inset-0"
                style={{
                    background: `radial-gradient(ellipse at center, transparent 45%, ${BASE} 100%)`,
                }}
            />
        </div>
    );
}