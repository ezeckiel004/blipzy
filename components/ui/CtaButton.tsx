"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "cta";
type Size = "md" | "lg";

export interface CtaButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  external?: boolean;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "pz-btn--primary",
  secondary: "pz-btn--ghost",
  ghost: "pz-btn--quiet",
  cta: "pz-btn--cta",
};

export function CtaButton({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  icon,
  className = "",
  onClick,
  type = "button",
  ariaLabel,
  external = false,
}: CtaButtonProps) {
  const arrowSize = size === "lg" ? 17 : 15;
  const classes = [
    "pz-btn",
    VARIANT_CLASS[variant],
    size === "lg" ? "pz-btn--lg" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="pz-btn-label">{children}</span>
      {icon}
      {arrow && (
        <span className="pz-btn-arrow" aria-hidden="true">
          <ArrowRight size={arrowSize} />
        </span>
      )}
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target="_blank"
          rel="noreferrer"
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
