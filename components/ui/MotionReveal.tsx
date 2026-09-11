"use client";

import { useEffect, useRef } from "react";
import { inView, animate } from "motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
}

export function MotionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.7,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    
    // Déterminer l'offset de départ
    let initialY = 0;
    let initialX = 0;
    if (direction === "up") initialY = 40;
    if (direction === "down") initialY = -40;
    if (direction === "left") initialX = 40;
    if (direction === "right") initialX = -40;

    // État initial invisible et décalé
    el.style.opacity = "0";
    el.style.transform = `translate3d(${initialX}px, ${initialY}px, 0)`;

    // Observer inView de motion
    const stopObserver = inView(
      el,
      () => {
        animate(
          el,
          {
            opacity: [0, 1],
            transform: [`translate3d(${initialX}px, ${initialY}px, 0)`, "translate3d(0px, 0px, 0)"],
          },
          {
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }
        );
      },
      { margin: "-50px" }
    );

    return () => {
      if (typeof stopObserver === "function") stopObserver();
    };
  }, [delay, direction, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
