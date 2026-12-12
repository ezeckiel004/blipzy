"use client";

import React, { useRef } from "react";
import Link from "next/link";

export interface SpotlightCardProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  gradient?: boolean;
}

export function SpotlightCard({
  children,
  href,
  className = "",
  gradient = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | HTMLAnchorElement>(null);

  const move = (event: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const classes = [
    "pz-card",
    "pz-card--spot",
    gradient ? "pz-card--gradient" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onMouseMove={move}
        style={{ textDecoration: "none" }}
      >
        {children}
      </Link>
    );
  }

  return (
    <div className={classes} onMouseMove={move}>
      {children}
    </div>
  );
}

export function GradientBorderCard({
  children,
  className = "",
  href,
}: Omit<SpotlightCardProps, "gradient">) {
  return (
    <SpotlightCard gradient className={className} href={href}>
      {children}
    </SpotlightCard>
  );
}
