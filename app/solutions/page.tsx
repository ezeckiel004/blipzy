"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Building2,
  GraduationCap,
  Users,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "motion/react";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

export default function SolutionsOverviewPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const solutions = [
    {
      id: "small-businesses",
      href: "/solutions/small-businesses",
      icon: ShoppingBag,
      title: isFr ? "Petites entreprises & Boutiques" : "Small Businesses & Retail",
      desc: isFr
        ? "Partagez vos catalogues produits, offres promotionnelles et coordonnées sans friction technique."
        : "Share product catalogs, promotional offers, and company resources with zero technical friction.",
      badge: isFr ? "Commerce Local" : "Local Retail",
    },
    {
      id: "whatsapp-merchants",
      href: "/solutions/whatsapp-merchants",
      icon: MessageCircle,
      title: isFr ? "Commerçants & Vendeurs WhatsApp" : "WhatsApp Merchants",
      desc: isFr
        ? "Organisez vos liens et simplifiez le partage de vos articles et la prise de commande par message."
        : "Organize links and simplify product and information sharing directly through WhatsApp conversations.",
      badge: isFr ? "Social Selling" : "Social Selling",
    },
    {
      id: "freelancers",
      href: "/solutions/freelancers",
      icon: Sparkles,
      title: isFr ? "Indépendants & Créateurs" : "Freelancers & Creators",
      desc: isFr
        ? "Centralisez vos ressources, dossiers de presse, liens de bio et portfolios avec une image soignée."
        : "Centralize digital resources and distribute content, media kits and portfolios efficiently.",
      badge: isFr ? "Créateurs & Freelances" : "Independent Creators",
    },
    {
      id: "agencies",
      href: "/solutions/agencies",
      icon: Building2,
      title: isFr ? "Agences digitales & Marketing" : "Digital Agencies",
      desc: isFr
        ? "Gérez les flux de partage, les liens personnalisés et les codes QR pour tous vos clients depuis un hub unique."
        : "Manage digital sharing workflows and attribution analytics for growing client campaign needs.",
      badge: isFr ? "Multi-Clients" : "Multi-Client Hub",
    },
    {
      id: "education",
      href: "/solutions/education",
      icon: GraduationCap,
      title: isFr ? "Écoles, Universités & Formateurs" : "Educators & Schools",
      desc: isFr
        ? "Partagez les supports de cours, collectez les informations et organisez des tests avec le Mode Examen."
        : "Share learning resources, collect student info and administer tests with certified Exam Mode.",
      badge: isFr ? "Formation & Examens" : "Academic Proctoring",
    },
    {
      id: "events-communities",
      href: "/solutions/events-communities",
      icon: Users,
      title: isFr ? "Organisateurs d'événements & Communautés" : "Event Organizers & Communities",
      desc: isFr
        ? "Diffusez les informations d'accès, les programmes et les fiches d'inscription pour vos événements physiques."
        : "Distribute event information, dynamic programs, schedules and registration forms at scale.",
      badge: isFr ? "Événements & Réseaux" : "Live Events",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header matching exact prompt */}
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span>{isFr ? "SOLUTIONS SUR MESURE" : "TAILORED SOLUTIONS"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr
                ? "Une plateforme. Différentes manières de travailler plus intelligemment."
                : "One platform. Different ways to work smarter."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Découvrez comment BLIPZY répond aux exigences concrètes des commerçants, agences, indépendants et institutions éducatives."
                : "Explore how BLIPZY supports different professional workflows across commerce, content, agency and education."}
            </p>
          </motion.div>

          {/* Solutions Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  variants={cardItemVariant}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                  className="rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 flex flex-col justify-between hover:border-[#2563EB]/50 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                        {item.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                    >
                      <span>{isFr ? "Découvrir la solution" : "Learn more"}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 text-center"
          >
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all active:scale-95"
            >
              <span>{isFr ? "Commencer gratuitement" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
