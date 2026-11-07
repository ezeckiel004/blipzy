"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BlipzyLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "icon" | "combo";
  href?: string;
  withLink?: boolean;
  priority?: boolean;
}

export function BlipzyLogo({
  className = "",
  size = "md",
  variant = "full",
  href = "/",
  withLink = true,
  priority = true,
}: BlipzyLogoProps) {
  // Real full horizontal logo (aspect ratio ~ 2.96:1)
  const fullSizes = {
    sm: { width: 95, height: 32, classImg: "h-7 w-auto" },
    md: { width: 118, height: 40, classImg: "h-9 w-auto" },
    lg: { width: 148, height: 50, classImg: "h-11 w-auto" },
    xl: { width: 184, height: 62, classImg: "h-14 w-auto" },
  };

  // Real standalone icon emblem (aspect ratio ~ 1:1)
  const iconSizes = {
    sm: { width: 28, height: 28, classImg: "w-7 h-7" },
    md: { width: 36, height: 36, classImg: "w-9 h-9" },
    lg: { width: 44, height: 44, classImg: "w-11 h-11" },
    xl: { width: 56, height: 56, classImg: "w-14 h-14" },
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
    xl: "text-4xl",
  };

  let content: React.ReactNode;

  if (variant === "icon") {
    const s = iconSizes[size];
    content = (
      <div className={`inline-flex items-center group select-none ${className}`}>
        <Image
          src="/blipzy-icon-trimmed.png"
          alt="Blipzy Icon"
          width={s.width}
          height={s.height}
          className={`${s.classImg} object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(69,184,245,0.4)]`}
          priority={priority}
        />
      </div>
    );
  } else if (variant === "combo") {
    const s = iconSizes[size];
    content = (
      <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
        <div className="relative flex items-center justify-center p-1 rounded-xl bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 transition-transform duration-200 group-hover:scale-105">
          <Image
            src="/blipzy-icon-trimmed.png"
            alt="Blipzy Icon"
            width={s.width}
            height={s.height}
            className={`${s.classImg} object-contain drop-shadow-[0_0_10px_rgba(69,184,245,0.5)]`}
            priority={priority}
          />
        </div>
        <div className="flex items-baseline gap-1">
          <span
            className={`font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] transition-colors duration-200 ${textSizes[size]}`}
          >
            blipzy
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#45B8F5] inline-block shadow-[0_0_6px_#45B8F5]" />
        </div>
      </div>
    );
  } else {
    // variant === "full" (Default: Real official Blipzy logo from public/blipzy-logo.png)
    const s = fullSizes[size];
    content = (
      <div className={`inline-flex items-center group select-none ${className}`}>
        <Image
          src="/blipzy-logo-trimmed.png"
          alt="Blipzy Logo"
          width={s.width}
          height={s.height}
          className={`${s.classImg} object-contain transition-transform duration-200 group-hover:scale-[1.02] drop-shadow-[0_0_14px_rgba(69,184,245,0.35)]`}
          priority={priority}
        />
      </div>
    );
  }

  if (withLink) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none" aria-label="Blipzy Home">
        {content}
      </Link>
    );
  }

  return content;
}
