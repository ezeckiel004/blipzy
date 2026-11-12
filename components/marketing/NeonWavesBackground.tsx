"use client";

import React from "react";

export function NeonWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10 bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors duration-300">
      {/* Grillage technique subtil dark : lignes bleu nuit très sombres et discrètes, presque invisibles (64px = 31px * 2) */}
      <div
        className="absolute inset-0 pointer-events-none [html.light_&]:hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(38, 48, 74, 0.28) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(38, 48, 74, 0.28) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Grillage technique subtil light */}
      <div
        className="absolute inset-0 pointer-events-none hidden [html.light_&]:block"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(200, 208, 222, 0.5) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(200, 208, 222, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Halo lumineux bleu très doux centré derrière le radar */}
      <div className="absolute top-[80px] right-[6%] lg:right-[14%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.12)_0%,rgba(56,98,246,0.03)_40%,transparent_70%)] [html.light_&]:bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.06)_0%,rgba(56,98,246,0.02)_40%,transparent_70%)] blur-[80px]" />

      {/* Dégradé doux vers le bas pour fondre naturellement */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_75%,rgba(11,14,26,0.6)_100%)] [html.light_&]:bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,transparent_75%,rgba(227,232,240,0.6)_100%)] pointer-events-none" />
    </div>
  );
}
