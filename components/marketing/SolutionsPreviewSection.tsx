"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles, Building2, GraduationCap, ArrowRight, Users } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, staggerContainer, cardItemVariant } from "@/lib/motionVariants";

export function SolutionsPreviewSection() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const audiences = [
    {
      title: isFr ? "Petites entreprises & Commerçants WhatsApp" : "Small Businesses & WhatsApp Merchants",
      desc: isFr
        ? "Partagez des catalogues PDF propres sans compression WhatsApp et simplifiez la prise de commande avec des formulaires directs."
        : "Share clean, lossless PDF catalogs and simplify customer orders through direct, mobile-friendly forms.",
      href: "/solutions/small-businesses",
      icon: ShoppingBag,
    },
    {
      title: isFr ? "Indépendants & Créateurs de contenu" : "Freelancers & Creators",
      desc: isFr
        ? "Centralisez vos réseaux sociaux, distribuez vos kits médias sous mot de passe et présentez vos portfolios avec des liens courts de marque."
        : "Centralize your digital presence, distribute password-protected media kits and share branded short links.",
      href: "/solutions/freelancers",
      icon: Sparkles,
    },
    {
      title: isFr ? "Agences digitales" : "Digital Agencies",
      desc: isFr
        ? "Gérez les liens et codes QR pour vos multiples clients depuis un espace structuré avec analytique de conversion détaillée."
        : "Manage client sharing workflows and campaign tracking from one centralized, professional hub.",
      href: "/solutions/agencies",
      icon: Building2,
    },
    {
      title: isFr ? "Éducateurs, Écoles & Communautés" : "Educators, Schools & Communities",
      desc: isFr
        ? "Distribuez les supports de cours, organisez des examens certifiés avec surveillance anti-triche et rassemblez les inscriptions."
        : "Distribute learning resources, collect registration forms and run academic assessments with anti-cheat monitoring.",
      href: "/solutions/education",
      icon: GraduationCap,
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
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-3">
              <Users className="w-3.5 h-3.5 text-[#45B8F5]" />
              <span>{isFr ? "SOLUTIONS" : "SOLUTIONS PREVIEW"}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Conçu pour votre façon de travailler." : "Built for the way you work."}
            </h2>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline shrink-0"
          >
            <span>{isFr ? "Voir toutes les solutions" : "View all solutions"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* 4 Audience Cards */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {audiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardItemVariant}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/50 transition-colors group"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-center text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2.5 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 [html.light_&]:border-slate-100">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                  >
                    <span>{isFr ? "Découvrir cette solution" : "Explore this solution"}</span>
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
