"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface PulseDividerProps {
  className?: string;
}

export function PulseDivider({ className = "" }: PulseDividerProps) {
  const reduce = useReducedMotion();

  return (
    <div className={`pz-pulse ${className}`} aria-hidden="true">
      <span className="pz-pulse-line" />
      <svg className="pz-pulse-svg" viewBox="0 0 160 40" fill="none">
        <motion.path
          className="pz-reveal"
          d="M0 20 H34 l7 -13 l10 26 l9 -26 l8 13 H160"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span className="pz-pulse-line" />
    </div>
  );
}
