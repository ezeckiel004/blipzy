"use client";

import React from "react";

export function NeonWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
      {/* Base Background Color: #0B0E1A in dark, #E3E8F0 in light */}
      <div className="absolute inset-0 bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors duration-300" />

      {/* Technical Coordinate Grid (Grillage de précision style radar/Signal) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-technical-grid"
            width="54"
            height="54"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 54 0 L 0 0 0 54"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#hero-technical-grid)"
          className="text-[#26304A]/65 [html.light_&]:text-[#C8D0DE]/80"
        />
      </svg>

      {/* Primary Radial Glow Behind Hero Radar Area (Top-Right) */}
      <div className="absolute top-[8%] right-[5%] lg:right-[15%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.22)_0%,rgba(56,98,246,0.08)_40%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.12)_0%,rgba(56,98,246,0.04)_40%,transparent_70%)] blur-[60px]" />

      {/* Soft Ambient Glow Left Center */}
      <div className="absolute top-[18%] left-[8%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.08)_0%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.05)_0%,transparent_70%)] blur-[80px]" />

      {/* Mid-page subtle accent glow */}
      <div className="absolute top-[45%] right-[20%] w-[600px] h-[500px] rounded-full bg-[#0070F3]/05 blur-[120px]" />

      {/* Vignette / Edge Softening Mask */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_60%,rgba(11,14,26,0.5)_100%)] [html.light_&]:bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_60%,rgba(227,232,240,0.5)_100%)] pointer-events-none" />
    </div>
  );
}
