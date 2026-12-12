"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface AnimatedTab {
  id: string;
  label: string;
  hint?: string;
}

interface AnimatedTabsProps {
  tabs: AnimatedTab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
  ariaLabel?: string;
}

export function AnimatedTabs({
  tabs,
  value,
  onChange,
  className = "",
  ariaLabel,
}: AnimatedTabsProps) {
  const reduce = useReducedMotion();
  const layoutId = useId();

  return (
    <div className={`pz-tabs ${className}`} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`pz-tab ${active ? "is-active" : ""}`}
            onClick={() => onChange(tab.id)}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="pz-tab-glow"
                aria-hidden="true"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34 }
                }
              />
            )}
            {tab.hint && <span>{tab.hint}</span>}
            <strong>{tab.label}</strong>
          </button>
        );
      })}
    </div>
  );
}
