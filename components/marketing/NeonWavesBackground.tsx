"use client";

import React from "react";

export function NeonWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
      {/* Deep Space Background Layer */}
      <div className="absolute inset-0 bg-[#030712] [html.light_&]:bg-[#F8FAFC] transition-colors duration-300" />

      {/* Primary Radial Glow Behind Mockup / Top Right */}
      <div className="absolute -top-[10%] -right-[5%] w-[850px] h-[750px] rounded-full bg-gradient-to-br from-[#0066FF]/30 via-[#00D2FF]/20 to-transparent blur-[140px] [html.light_&]:from-[#0066FF]/10 [html.light_&]:via-[#38BDF8]/10" />

      {/* Center Deep Blue Volumetric Glow */}
      <div className="absolute top-[25%] left-[30%] w-[900px] h-[650px] rounded-full bg-[#0055FF]/20 blur-[160px] [html.light_&]:bg-[#0066FF]/05" />

      {/* Bottom Center / Left Subtle Accent Glow */}
      <div className="absolute bottom-[-10%] -left-[10%] w-[700px] h-[600px] rounded-full bg-[#002B80]/30 blur-[150px] [html.light_&]:bg-[#38BDF8]/08" />

      {/* Bottom Right Electric Pulse Glow */}
      <div className="absolute -bottom-[20%] right-[-5%] w-[800px] h-[600px] rounded-full bg-gradient-to-t from-[#0055FF]/40 to-transparent blur-[130px] [html.light_&]:from-[#0066FF]/10" />

      {/* Fluid Glowing Silk Ribbon Waves SVG */}
      <svg
        className="absolute inset-0 w-full h-full object-cover opacity-85 [html.light_&]:opacity-25"
        viewBox="0 0 1920 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Neon Ribbon Gradient 1: Top right swooping down */}
          <linearGradient id="neonRibbon1" x1="1920" y1="50" x2="600" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#0066FF" stopOpacity="0.6" />
            <stop offset="80%" stopColor="#0A2A66" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>

          {/* Neon Ribbon Gradient 2: Wide luminous arch */}
          <linearGradient id="neonRibbon2" x1="1400" y1="0" x2="300" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#0066FF" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#0044CC" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>

          {/* Soft Ribbon Gradient 3: Lower sweep */}
          <linearGradient id="neonRibbon3" x1="0" y1="600" x2="1920" y2="1050" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0044CC" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#00D2FF" stopOpacity="0.4" />
            <stop offset="85%" stopColor="#0066FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#002266" stopOpacity="0" />
          </linearGradient>

          {/* Blur Filters for luminous neon diffusion */}
          <filter id="neonBlurThick" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="35" />
          </filter>
          <filter id="neonBlurMedium" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="neonBlurGlowLine" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* Ambient Thick Ribbon Glows */}
        <path
          d="M 1950,120 C 1600,100 1350,300 1150,550 C 950,800 650,980 0,900"
          stroke="url(#neonRibbon1)"
          strokeWidth="110"
          filter="url(#neonBlurThick)"
          fill="none"
        />
        <path
          d="M 1800,-50 C 1450,150 1200,450 1020,700 C 850,950 550,1050 -50,1020"
          stroke="url(#neonRibbon2)"
          strokeWidth="60"
          filter="url(#neonBlurMedium)"
          fill="none"
        />

        {/* Crisp High-Intensity Neon Silk Crest Lines */}
        <path
          d="M 1950,80 C 1580,90 1340,320 1140,570 C 940,820 620,980 0,910"
          stroke="#00D2FF"
          strokeWidth="3.5"
          strokeOpacity="0.85"
          filter="url(#neonBlurGlowLine)"
          fill="none"
        />
        <path
          d="M 1950,80 C 1580,90 1340,320 1140,570 C 940,820 620,980 0,910"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.9"
          fill="none"
        />

        {/* Secondary Delicate Arch Line */}
        <path
          d="M 1750,0 C 1420,180 1180,480 980,720 C 780,960 400,1040 -100,1010"
          stroke="url(#neonRibbon2)"
          strokeWidth="2.5"
          strokeOpacity="0.75"
          fill="none"
        />

        {/* Bottom Horizon Neon Sweep */}
        <path
          d="M -50,750 C 450,720 900,880 1300,940 C 1650,990 1850,970 2000,920"
          stroke="url(#neonRibbon3)"
          strokeWidth="50"
          filter="url(#neonBlurThick)"
          fill="none"
        />
        <path
          d="M -50,760 C 450,730 900,890 1300,945 C 1650,995 1850,975 2000,925"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeOpacity="0.6"
          filter="url(#neonBlurGlowLine)"
          fill="none"
        />
      </svg>
    </div>
  );
}
