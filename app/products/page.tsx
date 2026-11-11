"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  Link2,
  QrCode,
  FileText,
  Layers,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Download,
  FolderLock,
  Lock,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "motion/react";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

export default function ProductsOverviewPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const products = [
    {
      id: "short-links",
      title: isFr ? "Liens courts de marque" : "Branded Short Links",
      tagline: isFr ? "Créez des liens personnalisés, mémorables et traçables." : "Create custom, trackable, and high-trust short links.",
      href: "/products/short-links",
      icon: Link2,
      badge: isFr ? "Module #1" : "Feature #1",
      highlights: isFr
        ? ["Redirection haute vitesse < 200ms", "Paramètres UTM et balisage de campagne", "Statistiques d'engagement (pays, OS, référents)"]
        : ["High-speed < 200ms redirection", "UTM parameters & campaign tracking", "Engagement stats (geos, OS, referrers)"],
    },
    {
      id: "qr-codes",
      title: isFr ? "Codes QR dynamiques" : "Dynamic QR Codes",
      tagline: isFr ? "Codes QR éditables à distance et prêts pour l'impression." : "Remotely editable QR codes ready for physical print.",
      href: "/products/qr-codes",
      icon: QrCode,
      badge: isFr ? "Module #2" : "Feature #2",
      highlights: isFr
        ? ["Modifiez l'URL sans réimprimer le support physique", "Export haute résolution vectoriel SVG & PNG", "Idéal pour tables, menus, emballages et badges"]
        : ["Update URL anytime without reprinting", "High-resolution vector SVG & PNG export", "Ideal for restaurant tables, packaging & flyers"],
    },
    {
      id: "file-sharing",
      title: isFr ? "Partage de fichiers sécurisé" : "Secure File Sharing",
      tagline: isFr ? "Distribuez vos catalogues et documents sans compression WhatsApp." : "Deliver lossless documents and media without messaging compression.",
      href: "/products/file-sharing",
      icon: FileText,
      badge: isFr ? "Module #3" : "Feature #3",
      highlights: isFr
        ? ["Hébergement ultra-rapide Cloudflare R2", "Protection par mot de passe et date d'expiration", "Aucune publicité intrusive sur la page de téléchargement"]
        : ["Fast Cloudflare R2 cloud storage", "Password lock & automatic expiration", "Clean, ad-free download destination"],
    },
    {
      id: "forms",
      title: isFr ? "Formulaires & Enquêtes" : "Smart Online Forms",
      tagline: isFr ? "Collectez des informations, commandes et leads en quelques clics." : "Collect information, orders and survey responses in one place.",
      href: "/products/forms",
      icon: Layers,
      badge: isFr ? "Module #4" : "Feature #4",
      highlights: isFr
        ? ["Formulaires fluides et 100% optimisés pour mobile", "Prise de commandes WhatsApp avec champs personnalisés", "Export instantané des réponses en Excel / CSV"]
        : ["Mobile-first responsive submission experience", "WhatsApp order workflows with custom fields", "Instant Excel & CSV data exports"],
    },
    {
      id: "exam-mode",
      title: isFr ? "Mode Examen anti-triche" : "Anti-Cheat Exam Mode",
      tagline: isFr ? "Surveillance certifiée des évaluations et tests en ligne." : "Certified proctoring and assessment integrity.",
      href: "/products/exam-mode",
      icon: ShieldCheck,
      badge: isFr ? "Pro & Business" : "Pro & Business",
      highlights: isFr
        ? ["Détection des changements d'onglets et sorties d'écran", "Blocage du copier-coller et du clic droit", "Journal d'audit des infractions téléchargeable"]
        : ["Tab-switch and window-blur tracking", "Copy-paste and context-menu prevention", "Auditable violation logs & auto-submit"],
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Hero Header */}
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isFr ? "ÉCOSYSTÈME COMPLET" : "COMPLETE PRODUCT SUITE"}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Tout ce dont vous avez besoin. En un seul endroit." : "Everything you need. All in one place."}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Découvrez les outils qui rendent la création, le partage et la collecte plus simples, plus rapides et plus professionnels."
                : "Discover the tools that make creating, sharing and collecting easier, faster and more trustworthy."}
            </p>
          </motion.div>

          {/* Product Cards Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((prod) => {
              const Icon = prod.icon;
              return (
                <motion.div
                  key={prod.id}
                  variants={cardItemVariant}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                  className="rounded-3xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm p-7 flex flex-col justify-between hover:border-[#2563EB]/50 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5]">
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 text-[#45B8F5] [html.light_&]:text-[#2563EB]">
                        {prod.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2 group-hover:text-[#45B8F5] [html.light_&_group-hover]:text-[#2563EB] transition-colors">
                      {prod.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] mb-5 leading-relaxed">
                      {prod.tagline}
                    </p>

                    <div className="space-y-2 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 text-xs">
                      {prod.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Zap className="w-3.5 h-3.5 text-[#45B8F5] [html.light_&]:text-[#2563EB] shrink-0 mt-0.5" />
                          <span className="text-[#CBD5E1] [html.light_&]:text-slate-700">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/5 [html.light_&]:border-slate-100">
                    <Link
                      href={prod.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] hover:underline"
                    >
                      <span>{isFr ? "Découvrir la page dédiée" : "Explore dedicated page"}</span>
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
              <span>{isFr ? "Créer un compte gratuit" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
