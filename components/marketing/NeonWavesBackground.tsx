"use client";

import React from "react";

export function NeonWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
      {/* Base Background Color: #0B0E1A in dark, #E3E8F0 in light */}
      <div className="absolute inset-0 bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors duration-300" />

      {/* Large Technical Coordinate Grid (Grillage large discret ~139px = radar 556px / 4) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-technical-grid-large"
            width="139"
            height="139"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 139 0 L 0 0 0 139"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#hero-technical-grid-large)"
          className="text-[#26304A]/30 [html.light_&]:text-[#C8D0DE]/50"
        />
      </svg>

      {/* Soft Blue Radial Illumination Behind Hero Radar (Top-Right) */}
      <div className="absolute top-[60px] right-[4%] lg:right-[12%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.18)_0%,rgba(56,98,246,0.06)_40%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.10)_0%,rgba(56,98,246,0.03)_40%,transparent_70%)] blur-[70px]" />

      {/* Subtle Radial Glow on Left Side */}
      <div className="absolute top-[180px] left-[5%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.06)_0%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.04)_0%,transparent_70%)] blur-[90px]" />

      {/* Bottom Soft Edge Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_65%,rgba(11,14,26,0.6)_100%)] [html.light_&]:bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_65%,rgba(227,232,240,0.6)_100%)] pointer-events-none" />
    </div>
  );
}
