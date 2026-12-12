"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface DotsMorphIconProps {
  isHovered: boolean;
  className?: string;
  size?: number;
}

export function DotsMorphIcon({ isHovered, className, size = 18 }: DotsMorphIconProps) {
  // Four dots at resting state vs. Crossing lines at active/hover state
  const dotsPath = "M 5 5 L 5.01 5.01 M 15 5 L 15.01 5.01 M 5 15 L 5.01 15.01 M 15 15 L 15.01 15.01";
  const linesPath = "M 5 5 L 15 15 M 15 5 L 5 15 M 5 15 L 15 5 M 15 15 L 5 5";

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        rotate: isHovered ? 90 : 0,
        scale: isHovered ? 1.08 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 450,
        damping: 25,
      }}
      className={cn("stroke-current flex-shrink-0 transition-colors", className)}
      aria-hidden="true"
    >
      <motion.path
        d={isHovered ? linesPath : dotsPath}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transition={{
          type: "spring",
          stiffness: 450,
          damping: 25,
          mass: 0.8,
        }}
      />
    </motion.svg>
  );
}

export interface DotsMorphButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showMorphIcon?: boolean;
  target?: string;
  rel?: string;
}

export function DotsMorphButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  iconPosition = "right",
  fullWidth = false,
  type = "button",
  disabled = false,
  showMorphIcon = true,
  target,
  rel,
}: DotsMorphButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Variant styling
  const variantStyles = {
    primary:
      "bg-neon-lime hover:bg-lime-hover text-obsidian font-bold shadow-[0_0_25px_var(--color-neon-lime)]/25 hover:shadow-[0_0_35px_var(--color-neon-lime)]/45 border border-transparent",
    secondary:
      "bg-[#111827] hover:bg-[#172033] text-[#F5F7FA] font-semibold border border-[#263247] hover:border-[#344158]",
    outline:
      "bg-transparent hover:bg-[#111827] text-[#F5F7FA] font-medium border border-[#263247] hover:border-[#344158]",
    ghost:
      "bg-transparent hover:bg-[#111827]/60 text-[#94A3B8] hover:text-[#F5F7FA] font-medium border border-transparent",
    white:
      "bg-white hover:bg-slate-100 text-[#080B12] font-bold shadow-[0_4px_25px_rgba(255,255,255,0.2)] hover:shadow-[0_6px_30px_rgba(255,255,255,0.35)] border border-transparent",
  };

  // Size styling
  const sizeStyles = {
    sm: "px-4 py-2 text-xs gap-2 rounded-full",
    md: "px-6 py-3 text-sm gap-2.5 rounded-full",
    lg: "px-8 py-3.5 text-base gap-3 rounded-full",
  };

  const iconSizes = {
    sm: 15,
    md: 17,
    lg: 20,
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-neon-lime/50 disabled:opacity-50 disabled:pointer-events-none group",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className
  );

  const iconElement = showMorphIcon ? (
    <DotsMorphIcon isHovered={isHovered} size={iconSizes[size]} />
  ) : null;

  const content = (
    <>
      {iconPosition === "left" && iconElement}
      <span className="truncate">{children}</span>
      {iconPosition === "right" && iconElement}
    </>
  );

  if (href && !disabled) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        className={fullWidth ? "w-full" : "inline-block"}
      >
        <Link
          href={href}
          onClick={onClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          target={target}
          rel={rel}
          className={baseClasses}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
