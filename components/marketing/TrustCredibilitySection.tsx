"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Zap, Lock, Globe, CheckCircle2, ArrowRight, Server, Smartphone, Award } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant } from "@/lib/motionVariants";

export function TrustCredibilitySection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const trustMetrics = [
    {
      value: "< 200ms",
      label: isFr ? "Latence de redirection mondiale" : "Global Redirection Latency",
      desc: isFr ? "Réseau Edge ultra-rapide pour des redirections instantanées partout dans le monde." : "Sub-200ms edge network for instant link opening worldwide.",
      icon: Zap,
    },
    {
      value: "99.98%",
      label: isFr ? "Disponibilité de la plateforme (SLA)" : "Platform Uptime SLA",
      desc: isFr ? "Vos QR codes et liens restent toujours actifs, 24h/24 et 7j/7 sans interruption." : "Your physical QR codes and short links stay online round the clock.",
      icon: Server,
    },
    {
      value: "AES-256",
      label: isFr ? "Chiffrement et protection des données" : "Bank-Grade Encryption",
      desc: isFr ? "Vos fichiers sensibles et formulaires sont cryptés avec mot de passe et expiration." : "Passwords, file transfers and confidential form responses stay strictly protected.",
      icon: Lock,
    },
    {
      value: "100% Natif",
      label: isFr ? "Mobile Money & Cartes bancaires" : "Local Mobile Money & Cards",
      desc: isFr ? "Paiements directs en Franc CFA (Wave, Orange, MTN, Moov) et devises internationales." : "Native support for West/Central African Mobile Money and international cards.",
      icon: Smartphone,
    },
  ];

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-[#071426] [html.light_&]:bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Deep Electric Blue Heroic Card Container (Inspired by Reference Image) */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative rounded-3xl bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0F2544] p-8 sm:p-14 lg:p-16 text-white overflow-hidden shadow-[0_20px_70px_rgba(37,99,235,0.35)] border border-[#45B8F5]/30"
        >
          {/* Ambient luminous particle accents */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#45B8F5]/25 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#071426]/60 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mb-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono font-semibold text-[#45B8F5] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#45B8F5]" />
              <span className="text-white uppercase tracking-wider">{isFr ? "SÉCURITÉ & FIABILITÉ INDUSTRIELLE" : "ENTERPRISE SECURITY & RELIABILITY"}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              {isFr
                ? "Une infrastructure conçue pour la vitesse, la sécurité et la continuité."
                : "Built on infrastructure engineered for speed, security and uptime."}
            </h2>

            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl">
              {isFr
                ? "Que vous imprimiez 10 000 QR codes sur des emballages ou partagiez un contrat confidentiel, BLIPZY garantit une disponibilité sans faille et une protection absolue de vos données."
                : "Whether printing 10,000 QR codes on consumer packaging or sharing sensitive financial proposals, Blipzy ensures relentless performance and uncompromised privacy."}
            </p>
          </div>

          {/* 4 Technical Credibility Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {trustMetrics.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#071426]/60 backdrop-blur-md border border-white/15 flex flex-col justify-between hover:bg-[#071426]/80 transition-all duration-200 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#45B8F5] group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[#45B8F5] mb-2">
                      {item.label}
                    </div>
                    <p className="text-xs text-blue-100/80 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Trust Action Row */}
          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100/80 relative z-10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#45B8F5]" />
              <span>{isFr ? "Conforme aux standards de sécurité modernes • Hébergement cloud certifié" : "Modern data security compliance • Cloudflare Edge network"}</span>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#071426] font-semibold text-xs shadow-lg hover:bg-blue-50 transition-colors"
            >
              <span>{isFr ? "Commencer avec 30 jours gratuits" : "Start Risk-Free 30-Day Trial"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
