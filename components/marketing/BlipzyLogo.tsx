"use client";

import React from "react";
import Link from "next/link";

interface BlipzyLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  withLink?: boolean;
}

export function BlipzyLogo({
  className = "",
  size = "md",
  href = "/",
  withLink = true,
}: BlipzyLogoProps) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const content = (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {/* Signal Pulse Wave Icon */}
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 44 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(69,184,245,0.7)]"
        >
          <defs>
            <linearGradient id="blipzyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#45B8F5" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
            <filter id="blipzyWaveGlow" x1="-20%" y1="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Signal wave: flat -> up -> plunge -> giant peak -> valley -> peak -> flat */}
          <path
            d="M 2 16 L 9 16 L 13 8 L 17 25 L 22 4 L 27 27 L 31 11 L 35 16 L 42 16"
            stroke="url(#blipzyWaveGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#blipzyWaveGlow)"
          />
        </svg>
      </div>

      {/* Brand Text: blipzy */}
      <span
        className={`font-heading font-extrabold tracking-tight text-white dark:text-white [html.light_&]:text-[#071426] transition-colors duration-200 ${textSizes[size]}`}
      >
        blipzy
      </span>
    </div>
  );

  if (withLink) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
}
