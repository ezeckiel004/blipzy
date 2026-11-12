"use client";

import React from "react";

export function NeonWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
      {/* Deep Space Background Layer — #0B0E1A in dark, #E3E8F0 in light */}
      <div className="absolute inset-0 bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors duration-300" />

      {/* Primary Radial Glow Behind Top Right Radar */}
      <div className="absolute -top-[10%] -right-[5%] w-[850px] h-[750px] rounded-full bg-gradient-to-br from-[#0070F3]/20 via-[#3862F6]/10 to-transparent blur-[140px] [html.light_&]:from-[#0070F3]/10 [html.light_&]:via-[#3862F6]/05" />

      {/* Center Deep Blue Volumetric Glow */}
      <div className="absolute top-[25%] left-[30%] w-[900px] h-[650px] rounded-full bg-[#0070F3]/10 blur-[160px] [html.light_&]:bg-[#0070F3]/04" />

      {/* Bottom Center / Left Subtle Accent Glow */}
      <div className="absolute bottom-[-10%] -left-[10%] w-[700px] h-[600px] rounded-full bg-[#3862F6]/15 blur-[150px] [html.light_&]:bg-[#0070F3]/06" />

      {/* Bottom Right Electric Pulse Glow */}
      <div className="absolute -bottom-[20%] right-[-5%] w-[800px] h-[600px] rounded-full bg-gradient-to-t from-[#0070F3]/20 to-transparent blur-[130px] [html.light_&]:from-[#0070F3]/06" />

      {/* Fluid Signal Wave Ribbons SVG */}
      <svg
        className="absolute inset-0 w-full h-full object-cover opacity-80 [html.light_&]:opacity-20"
        viewBox="0 0 1920 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="signalRibbon1" x1="1920" y1="50" x2="600" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#45B8F5" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#2563EB" stopOpacity="0.6" />
            <stop offset="80%" stopColor="#0F2544" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="signalRibbon2" x1="1400" y1="0" x2="300" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#45B8F5" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#2563EB" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#1E3A5F" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="signalRibbon3" x1="0" y1="600" x2="1920" y2="1050" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#45B8F5" stopOpacity="0.35" />
            <stop offset="85%" stopColor="#2563EB" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </linearGradient>

          <filter id="signalBlurThick" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="35" />
          </filter>
          <filter id="signalBlurMedium" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="signalBlurGlowLine" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* Ambient Signal Ribbon Glows */}
        <path
          d="M 1950,120 C 1600,100 1350,300 1150,550 C 950,800 650,980 0,900"
          stroke="url(#signalRibbon1)"
          strokeWidth="110"
          filter="url(#signalBlurThick)"
          fill="none"
        />
        <path
          d="M 1800,-50 C 1450,150 1200,450 1020,700 C 850,950 550,1050 -50,1020"
          stroke="url(#signalRibbon2)"
          strokeWidth="60"
          filter="url(#signalBlurMedium)"
          fill="none"
        />

        {/* Crisp Signal Wave Crest Lines */}
        <path
          d="M 1950,80 C 1580,90 1340,320 1140,570 C 940,820 620,980 0,910"
          stroke="#45B8F5"
          strokeWidth="3.2"
          strokeOpacity="0.85"
          filter="url(#signalBlurGlowLine)"
          fill="none"
        />
        <path
          d="M 1950,80 C 1580,90 1340,320 1140,570 C 940,820 620,980 0,910"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.8"
          fill="none"
        />

        {/* Secondary Delicate Arch Line */}
        <path
          d="M 1750,0 C 1420,180 1180,480 980,720 C 780,960 400,1040 -100,1010"
          stroke="url(#signalRibbon2)"
          strokeWidth="2.2"
          strokeOpacity="0.75"
          fill="none"
        />

        {/* Bottom Horizon Sweep */}
        <path
          d="M -50,750 C 450,720 900,880 1300,940 C 1650,990 1850,970 2000,920"
          stroke="url(#signalRibbon3)"
          strokeWidth="50"
          filter="url(#signalBlurThick)"
          fill="none"
        />
        <path
          d="M -50,760 C 450,730 900,890 1300,945 C 1650,995 1850,975 2000,925"
          stroke="#45B8F5"
          strokeWidth="2"
          strokeOpacity="0.55"
          filter="url(#signalBlurGlowLine)"
          fill="none"
        />
      </svg>
    </div>
  );
}
