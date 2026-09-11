"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

interface RollingTextProps {
  text: string;
  className?: string;
  stagger?: number;
}

export function RollingText({
  text,
  className = "",
  stagger = 0.022,
}: RollingTextProps) {
  const characters = text.split("");

  return (
    <span className={`relative inline-flex overflow-hidden leading-tight ${className}`}>
      {/* First label: rolls up and out on hover */}
      <span className="inline-flex" aria-hidden="true">
        {characters.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: 0 },
              hover: { y: "-110%" },
            }}
            transition={{
              duration: 0.28,
              ease: [0.6, 0.01, 0.05, 0.95],
              delay: i * stagger,
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>

      {/* Second label: rolls up and into place from below */}
      <span className="absolute inset-0 inline-flex" aria-hidden="true">
        {characters.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: "110%" },
              hover: { y: 0 },
            }}
            transition={{
              duration: 0.28,
              ease: [0.6, 0.01, 0.05, 0.95],
              delay: i * stagger,
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>

      {/* Screen reader label */}
      <span className="sr-only">{text}</span>
    </span>
  );
}

interface RollingTextButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

export function RollingTextButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: RollingTextButtonProps) {
  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs font-semibold gap-1.5",
    md: "px-5 py-2.5 text-sm font-semibold gap-2",
    lg: "px-7 py-3 text-base font-semibold gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-neon-lime text-obsidian hover:bg-lime-hover shadow-[0_0_20px_var(--color-neon-lime)]/30 hover:shadow-[0_0_28px_var(--color-neon-lime)]/50 border border-neon-lime",
    secondary:
      "bg-[#111827] text-[#F5F7FA] hover:text-[#FFFFFF] border border-[#263247] hover:border-[#3B82F6]/50 hover:bg-[#172033]",
    ghost:
      "bg-transparent text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827]/80 border border-transparent hover:border-[#263247]",
  };

  const baseClasses = `relative inline-flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 select-none overflow-hidden ${
    fullWidth ? "w-full" : "w-auto"
  } ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <motion.div
      initial="initial"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center justify-center gap-2 w-full"
    >
      <RollingText text={children} />
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}
