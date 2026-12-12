"use client";

import React from "react";

interface MarqueeProps {
  items: React.ReactNode[];
  className?: string;
  duration?: number;
}

export function Marquee({ items, className = "", duration = 32 }: MarqueeProps) {
  return (
    <div className={`pz-marquee ${className}`} aria-hidden="true">
      <div
        className="pz-marquee-track"
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div className="pz-marquee-group" key={copy}>
            {items.map((item, index) => (
              <span className="pz-marquee-item" key={index}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
