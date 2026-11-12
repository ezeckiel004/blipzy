"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Zap, Lock, Smartphone, Server, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant } from "@/lib/motionVariants";

export function TrustCredibilitySection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const trustMetrics = [
    {
      value: "< 200 ms",
      tag: isFr ? "RÉSEAU EDGE GLOBAL" : "GLOBAL EDGE NETWORK",
      desc: isFr
        ? "Redirections ultra-rapides partout dans le monde via 300+ datacenters."
        : "Ultra-fast redirections worldwide through 300+ edge datacenters.",
      icon: Zap,
    },
    {
      value: "99,98 %",
      tag: isFr ? "DISPONIBILITÉ MENSUELLE" : "MONTHLY UPTIME SLA",
      desc: isFr
        ? "SLA garanti pour vos QR physiques et liens critiques, 24/7/365."
        : "Guaranteed SLA for physical QR codes and critical links, 24/7/365.",
      icon: Server,
    },
    {
      value: "AES-256",
      tag: isFr ? "CHIFFREMENT BANCAIRE" : "BANK-GRADE ENCRYPTION",
      desc: isFr
        ? "Chiffrement de bout en bout pour vos fichiers, formulaires et secrets."
        : "End-to-end encryption for files, form answers, and sensitive secrets.",
      icon: Lock,
    },
    {
      value: "100 % natif",
      tag: isFr ? "MOBILE MONEY & CARTES" : "MOBILE MONEY & CARDS",
      desc: isFr
        ? "Paiements directs en F CFA (MTN, Moov, Orange, Wave) et devises internationales."
        : "Direct payments in CFA Francs (MTN, Moov, Orange, Wave) and cards.",
      icon: Smartphone,
    },
  ];

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-[#0B0E1A] [html.light_&]:bg-[#E3E8F0] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Blue gradient banner: #0070F3 -> #3862F6 */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative rounded-[28px] bg-gradient-to-br from-[#0070F3] via-[#1A7BF6] to-[#3862F6] p-8 sm:p-12 lg:p-14 text-white overflow-hidden shadow-[0_24px_80px_rgba(0,112,243,0.35)] border border-white/20"
        >
          {/* Ambient luminous particle accents */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/20 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mb-10 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono font-semibold text-white mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span className="uppercase tracking-wider">
                {isFr ? "SÉCURITÉ & FIABILITÉ ENTREPRISE" : "ENTERPRISE SECURITY & RELIABILITY"}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              {isFr
                ? "Conçu pour la vitesse, la sécurité et la disponibilité."
                : "Engineered for speed, security, and high availability."}
            </h2>

            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl font-sans">
              {isFr
                ? "Que vous imprimiez 10 000 QR codes sur des emballages ou partagiez un contrat confidentiel, BLIPZY garantit une disponibilité sans faille et une protection absolue de vos données."
                : "Whether printing 10,000 QR codes on consumer packaging or sharing confidential contracts, Blipzy ensures relentless performance and uncompromised privacy."}
            </p>
          </div>

          {/* 4 Technical Credibility Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {trustMetrics.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0B0E1A]/40 backdrop-blur-md border border-white/15 flex flex-col justify-between hover:bg-[#0B0E1A]/60 transition-all duration-200 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-[11px] font-mono font-semibold text-blue-200 uppercase tracking-wider mb-2">
                      {item.tag}
                    </div>
                    <p className="text-xs text-blue-100/80 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Trust Action Row */}
          <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100/90 relative z-10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>
                {isFr
                  ? "Conformité souveraine et sécurité des données · Réseau edge Cloudflare"
                  : "Sovereign data compliance and security · Global Cloudflare Edge network"}
              </span>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#0B0E1A] font-semibold text-xs shadow-lg hover:bg-blue-50 transition-all hover:scale-[1.02]"
            >
              <span>{isFr ? "Essai sans risque 30 jours" : "Start Risk-Free 30-Day Trial"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0070F3]" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
