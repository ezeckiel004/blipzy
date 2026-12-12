"use client";

import React from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import { CtaButton } from "./CtaButton";

interface CtaSectionProps {
  title: React.ReactNode;
  text: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
  proof?: {
    value: number;
    suffix?: string;
    decimals?: number;
    label: string;
  };
  locale?: string;
}

export function CtaSection({
  title,
  text,
  primaryLabel,
  primaryHref = "/register",
  secondaryLabel,
  secondaryHref = "/pricing",
  note,
  proof,
  locale = "fr-FR",
}: CtaSectionProps) {
  return (
    <div className="pz-cta pz-cta--rich">
      <div className="pz-cta-rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <svg
        className="pz-cta-wave"
        viewBox="0 0 1200 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 150 C 150 60, 300 240, 450 150 S 750 60, 900 150 S 1050 240, 1200 150" />
        <path d="M0 180 C 150 90, 300 270, 450 180 S 750 90, 900 180 S 1050 270, 1200 180" />
      </svg>
      <div className="pz-cta-dots" aria-hidden="true" />

      <div className="pz-cta-inner">
        {proof && (
          <div className="pz-cta-proof">
            <strong>
              <AnimatedCounter
                value={proof.value}
                suffix={proof.suffix}
                decimals={proof.decimals ?? 0}
                locale={locale}
              />
            </strong>
            <span>{proof.label}</span>
          </div>
        )}
        <h2 className="pz-h2">{title}</h2>
        <p>{text}</p>
        <div className="pz-cta-actions">
          <CtaButton href={primaryHref} variant="primary" size="lg" arrow>
            {primaryLabel}
          </CtaButton>
          {secondaryLabel && (
            <CtaButton href={secondaryHref} variant="secondary" size="lg">
              {secondaryLabel}
            </CtaButton>
          )}
        </div>
        {note && <span className="pz-cta-note">{note}</span>}
      </div>
    </div>
  );
}
