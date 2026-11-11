"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { BookOpen, HelpCircle, FileText, Newspaper, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "motion/react";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

export default function ResourcesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const categories = [
    {
      title: isFr ? "Centre d'Aide & FAQ" : "Help Center & FAQ",
      desc: isFr
        ? "Réponses claires et immédiates à toutes vos questions sur les fonctionnalités, la facturation et les QR codes."
        : "Clear, searchable answers to all your questions about features, billing, QR codes, and forms.",
      href: "/resources/help-center",
      icon: HelpCircle,
      badge: isFr ? "Support & Réponses" : "Support & Answers",
      color: "text-[#45B8F5]",
      cta: isFr ? "Consulter la FAQ" : "Browse Help Center",
    },
    {
      title: isFr ? "Guides & Tutoriels" : "Guides & Tutorials",
      desc: isFr
        ? "Tutoriels pas à pas pour configurer votre premier QR dynamique, connecter WhatsApp et réussir vos partages."
        : "Step-by-step walkthroughs to configure dynamic QR codes, connect WhatsApp commerce, and share securely.",
      href: "/resources/guides",
      icon: FileText,
      badge: isFr ? "Pas à pas" : "Step-by-Step",
      color: "text-[#2563EB]",
      cta: isFr ? "Lire les guides" : "Explore Guides",
    },
    {
      title: isFr ? "Blog & Actualités" : "Blog & Insights",
      desc: isFr
        ? "Analyses et bonnes pratiques sur le partage digital, le marketing par QR code et la productivité en Afrique et à l'international."
        : "Actionable perspectives on modern digital sharing, QR engagement, and SaaS growth across Africa and globally.",
      href: "/resources/blog",
      icon: Newspaper,
      badge: isFr ? "Tendances & Stratégies" : "Trends & Strategy",
      color: "text-[#45B8F5]",
      cta: isFr ? "Lire les articles" : "Read Articles",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isFr ? "RESSOURCES & DOCUMENTATION" : "RESOURCES & DOCUMENTATION"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Apprenez. Développez-vous." : "Learn more. Work smarter."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Découvrez nos guides pratiques, réponses détaillées et conseils d'experts pour optimiser vos liens et booster vos conversions."
                : "Discover hands-on guides, detailed answers, and expert strategies to optimize your links and accelerate growth."}
            </p>
          </motion.div>

          {/* 3 Main Categories */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={i}
                  variants={cardItemVariant}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                  className="group relative p-8 rounded-3xl bg-[#091830]/85 [html.light_&]:bg-white border border-[#2563EB]/20 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#45B8F5]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 [html.light_&]:bg-blue-50 border border-[#2563EB]/30 [html.light_&]:border-blue-200 flex items-center justify-center">
                        <Icon className={`w-6 h-6 ${cat.color}`} />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 [html.light_&]:bg-slate-100 text-[#94A3B8] [html.light_&]:text-slate-600 font-medium">
                        {cat.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-3">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed mb-6">
                      {cat.desc}
                    </p>
                  </div>
                  <Link
                    href={cat.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] group-hover:gap-3 transition-all pt-2"
                  >
                    <span>{cat.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Quick FAQ highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-12 rounded-3xl bg-[#091830]/60 [html.light_&]:bg-blue-50/50 border border-[#2563EB]/20 [html.light_&]:border-blue-100 mb-16"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#45B8F5] [html.light_&]:text-[#2563EB] block mb-2">
                  {isFr ? "Besoin d'une réponse rapide ?" : "Need Immediate Answers?"}
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426]">
                  {isFr
                    ? "Toutes les réponses à vos questions techniques et commerciales."
                    : "Find quick answers regarding trials, payments, QR dynamics and security."}
                </h3>
              </div>
              <Link
                href="/resources/help-center"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-colors"
              >
                <span>{isFr ? "Ouvrir le Centre d'aide" : "Visit Help Center"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center pt-8"
          >
            <h3 className="text-2xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-4">
              {isFr ? "Prêt à tester par vous-même ?" : "Ready to test for yourself?"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] max-w-md mx-auto mb-6">
              {isFr
                ? "Créez votre compte gratuit en 30 secondes ou profitez de l'essai 30 jours sans engagement."
                : "Create your free account in 30 seconds or start a 30-day trial with no commitment."}
            </p>
            <Link
              href="https://blipzy-ecru.vercel.app/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>{isFr ? "Commencer maintenant" : "Get Started Now"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
