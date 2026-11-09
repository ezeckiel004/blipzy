"use client";

import React from "react";
import Link from "next/link";
import { Link2, QrCode, FileText, Layers, ArrowRight, TrendingUp, Download, FolderLock, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, staggerContainer, cardItemVariant } from "@/lib/motionVariants";

export function ProductOverviewSection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const cards = [
    {
      id: "short-links",
      title: isFr ? "Liens courts" : "Short Links",
      desc: isFr
        ? "Créez des liens courts nets et personnalisés, puis suivez les données d'engagement disponibles en temps réel."
        : "Create clean, custom short links and monitor available engagement data in real time.",
      href: "/products/short-links",
      icon: Link2,
      preview: (
        <div className="rounded-xl bg-[#071426] [html.light_&]:bg-slate-50 p-3 border border-white/5 [html.light_&]:border-slate-200 text-xs font-mono space-y-2">
          <div className="flex justify-between text-[#64748B]">
            <span className="truncate max-w-[140px]">original-link.com/very-long-url</span>
            <span className="text-[#45B8F5] [html.light_&]:text-[#2563EB]">Redirect &lt; 200ms</span>
          </div>
          <div className="flex justify-between items-center text-white [html.light_&]:text-[#071426] font-semibold bg-white/[0.04] [html.light_&]:bg-white p-2 rounded-lg border border-white/5">
            <span>blipzy.com/summer-promo</span>
            <span className="text-[10px] text-emerald-400 font-bold">✓ Active</span>
          </div>
        </div>
      ),
    },
    {
      id: "qr-codes",
      title: isFr ? "Codes QR" : "QR Codes",
      desc: isFr
        ? "Générez des codes QR dynamiques modifiables à distance pour faciliter l'accès instantané à vos contenus physiques et digitaux."
        : "Create dynamic editable QR codes for easier access to your content across physical and digital channels.",
      href: "/products/qr-codes",
      icon: QrCode,
      preview: (
        <div className="rounded-xl bg-[#071426] [html.light_&]:bg-slate-50 p-3 border border-white/5 [html.light_&]:border-slate-200 flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
            <QrCode className="w-10 h-10 text-slate-900" />
          </div>
          <div className="text-xs">
            <span className="font-semibold text-white [html.light_&]:text-[#071426] block">
              {isFr ? "Menu Table Restaurant #12" : "Restaurant Table Menu #12"}
            </span>
            <span className="text-[11px] text-[#94A3B8] [html.light_&]:text-[#64748B]">
              {isFr ? "Destination modifiable en ligne" : "Remotely editable destination"}
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "file-sharing",
      title: isFr ? "Partage de fichiers" : "File Sharing",
      desc: isFr
        ? "Transférez des documents, brochures ou vidéos volumineuses via des liens élégants et protégés par mot de passe."
        : "Share digital resources through convenient, branded and password-protected download links.",
      href: "/products/file-sharing",
      icon: FileText,
      preview: (
        <div className="rounded-xl bg-[#071426] [html.light_&]:bg-slate-50 p-3 border border-white/5 [html.light_&]:border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB]/20 text-[#45B8F5] flex items-center justify-center font-bold">
              PDF
            </div>
            <div>
              <span className="font-semibold text-white [html.light_&]:text-[#071426] block">
                Portfolio_Agency.pdf
              </span>
              <span className="text-[10px] text-[#94A3B8]">45.2 MB • Cloudflare R2</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/[0.05] text-[#94A3B8] text-[10px]">
            {isFr ? "Sans perte" : "Lossless"}
          </span>
        </div>
      ),
    },
    {
      id: "forms",
      title: isFr ? "Formulaires en ligne" : "Online Forms",
      desc: isFr
        ? "Collectez des informations, prises de commandes et réponses dans un tableau clair avec export Excel et CSV instantané."
        : "Collect information and organize responses in one place with instant CSV and Excel exports.",
      href: "/products/forms",
      icon: Layers,
      preview: (
        <div className="rounded-xl bg-[#071426] [html.light_&]:bg-slate-50 p-3 border border-white/5 [html.light_&]:border-slate-200 space-y-1.5 text-xs">
          <div className="flex justify-between items-center text-white [html.light_&]:text-[#071426] font-medium">
            <span>{isFr ? "Formulaire de commande WhatsApp" : "WhatsApp Order Form"}</span>
            <span className="text-emerald-400 font-bold text-[10px]">100% Mobile</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>{isFr ? "Champs dynamiques + Excel" : "Custom fields + Excel export"}</span>
            <span className="text-[#45B8F5] [html.light_&]:text-[#2563EB]">142 réponses</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-10 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl mb-10 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#45B8F5]" />
            <span>{isFr ? "PRODUITS" : "PRODUCT OVERVIEW"}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
            {isFr ? "Tout ce dont vous avez besoin pour partager plus intelligemment." : "Everything you need to share smarter."}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569] leading-relaxed">
            {isFr
              ? "Une plateforme. De multiples possibilités. Créez, gérez et partagez vos ressources numériques depuis un seul espace unifié."
              : "One platform. Multiple possibilities. Create, manage and share your digital resources from one place."}
          </p>
        </motion.div>

        {/* 4 Feature Cards Grid */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                variants={cardItemVariant}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#2563EB]/50 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2.5 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                    {card.desc}
                  </p>

                  <div className="mb-6">{card.preview}</div>
                </div>

                <div className="pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                  >
                    <span>{isFr ? "En savoir plus" : "Learn More"}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
