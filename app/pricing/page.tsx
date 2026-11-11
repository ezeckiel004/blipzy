"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Smartphone,
  HelpCircle,
  ChevronDown,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionHeaderVariant, cardItemVariant, staggerContainer } from "@/lib/motionVariants";

export default function PricingPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const plans = [
    {
      id: "free",
      name: isFr ? "Gratuit" : "Free",
      price: "0 F CFA",
      period: isFr ? "pour toujours" : "Forever free.",
      desc: isFr ? "Pour tester et découvrir Blipzy à votre rythme." : "To explore Blipzy with basic limits.",
      features: isFr
        ? [
            "10 Liens courts personnalisés",
            "10 QR Codes dynamiques modifiables",
            "5 Fichiers partagés (10 Mo max par fichier)",
            "1 Formulaire en ligne actif",
            "Statistiques basiques sur 7 jours",
            "1 Espace de travail personnel",
          ]
        : [
            "10 Custom short links",
            "10 Dynamic editable QR codes",
            "5 Shared files (10 MB max each)",
            "1 Active online form",
            "Basic 7-day analytics",
            "1 Personal workspace",
          ],
      cta: isFr ? "Créer un compte gratuit" : "Create free account",
      href: "https://blipzy-ecru.vercel.app/register?plan=free",
      popular: false,
      trialNote: isFr ? "Gratuit sans limite de temps" : "Permanently free, no trial needed",
    },
    {
      id: "starter",
      name: "Starter",
      badge: isFr ? "Le plus populaire" : "Most Popular",
      price: "2 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr
        ? "Idéal pour les commerçants, boutiques WhatsApp et indépendants."
        : "Best for local businesses, WhatsApp merchants and freelancers.",
      features: isFr
        ? [
            "100 Liens courts personnalisés",
            "100 QR Codes dynamiques modifiables",
            "30 Fichiers partagés (50 Mo max par fichier)",
            "5 Formulaires en ligne avec export CSV",
            "Branding personnalisé (sans logo Blipzy)",
            "Statistiques détaillées sur 30 jours",
            "Téléchargement des données Excel & CSV",
            "Support client standard par email",
          ]
        : [
            "100 Custom short links",
            "100 Dynamic editable QR codes",
            "30 Shared files (50 MB max each)",
            "5 Online forms with CSV export",
            "Custom branding (remove Blipzy logo)",
            "30-day detailed analytics",
            "Excel & CSV data download",
            "Standard email support",
          ],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=starter",
      popular: true,
      trialNote: isFr ? "Essai 30 jours gratuit inclus" : "30-day free trial included",
    },
    {
      id: "pro",
      name: "Pro",
      price: "7 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr
        ? "Pour les agences digitales, entreprises et formateurs."
        : "For digital agencies, growing companies and educators.",
      features: isFr
        ? [
            "Liens courts illimités",
            "QR Codes dynamiques illimités",
            "100 Fichiers partagés (500 Mo max par fichier)",
            "Formulaires en ligne illimités",
            "Mode Examen Anti-Triche certifié",
            "2 Membres d'équipe inclus",
            "Statistiques avancées sur 90 jours",
            "Support prioritaire WhatsApp direct",
          ]
        : [
            "Unlimited short links",
            "Unlimited dynamic QR codes",
            "100 Shared files (500 MB max each)",
            "Unlimited online forms",
            "Anti-Cheat Certified Exam Mode",
            "2 Team workspace seats included",
            "90-day advanced analytics",
            "Priority WhatsApp direct support",
          ],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=pro",
      popular: false,
      trialNote: isFr ? "Essai 30 jours gratuit inclus" : "30-day free trial included",
    },
    {
      id: "business",
      name: "Business",
      price: "22 000 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr
        ? "Domaine personnalisé, stockage lourd et SLA dédié."
        : "Custom domain, large storage and dedicated SLA.",
      features: isFr
        ? [
            "Tout en illimité (Liens, QR, Formulaires)",
            "Partage de fichiers lourds jusqu'à 2 Go",
            "Domaine personnalisé (links.votre-boite.com)",
            "3 Membres d'équipe inclus",
            "Mode Examen avec journal des infractions",
            "Historique complet des statistiques illimité",
            "Gestionnaire de compte dédié",
            "Assistance VIP WhatsApp 24/7",
          ]
        : [
            "Everything unlimited (Links, QR, Forms)",
            "Heavy file sharing up to 2 GB",
            "Custom domain (links.yourbrand.com)",
            "3 Team workspace seats included",
            "Exam Mode with violation logs",
            "Full unlimited history analytics",
            "Dedicated account manager",
            "24/7 VIP WhatsApp support",
          ],
      cta: isFr ? "Tester 30 jours gratuit" : "Start 30-day trial",
      href: "https://blipzy-ecru.vercel.app/register?plan=business",
      popular: false,
      trialNote: isFr ? "Essai 30 jours gratuit inclus" : "30-day free trial included",
    },
  ];

  const faqs = isFr
    ? [
        {
          q: "Comment fonctionne la période d'essai gratuit de 30 jours ?",
          a: "L'essai gratuit de 30 jours s'applique à tous les forfaits payants (Starter, Pro, Business). Vous bénéficiez immédiatement de l'ensemble des quotas et fonctionnalités pour tester en conditions réelles sans risque. Le forfait Gratuit est quant à lui accessible à vie sans condition.",
        },
        {
          q: "Quels sont les moyens de paiement acceptés ?",
          a: "Nous acceptons directement les paiements locaux Mobile Money (MTN Mobile Money, Moov Money, Wave, Orange Money) ainsi que les Cartes Bancaires (Visa, Mastercard). Les règlements sont effectués en Francs CFA (XOF).",
        },
        {
          q: "Que deviennent mes liens et mes QR codes si mon abonnement prend fin ?",
          a: "Tous les liens courts déjà partagés et tous les codes QR imprimés restent 100% actifs et continuent de rediriger vos visiteurs sans interruption. Seule la création de nouvelles ressources est ajustée selon les quotas du forfait Gratuit.",
        },
        {
          q: "Puis-je changer de forfait ou annuler à tout moment ?",
          a: "Oui, sans aucun engagement. Vous pouvez passer à un forfait supérieur ou rétrograder vers le forfait Gratuit en 1 clic depuis votre espace de facturation.",
        },
      ]
    : [
        {
          q: "How does the 30-day free trial work?",
          a: "The 30-day free trial applies to all paid plans (Starter, Pro, Business). You unlock full features and quotas immediately to test without risk. The Free plan is permanently free.",
        },
        {
          q: "Which payment methods are accepted?",
          a: "We accept local Mobile Money (MTN, Moov, Wave, Orange) as well as Bank Cards (Visa, Mastercard) processed seamlessly in CFA (XOF).",
        },
        {
          q: "What happens to my links and QR codes if my subscription ends?",
          a: "All existing short links and printed QR codes remain 100% functional and continue to redirect visitors. Only the creation of new assets is capped by Free quotas.",
        },
        {
          q: "Can I cancel or change plans anytime?",
          a: "Yes, there are no long-term commitments. You can upgrade, downgrade or revert to the Free plan with one click in your billing dashboard.",
        },
      ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* PRICING HERO */}
          <motion.div
            variants={sectionHeaderVariant}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isFr ? "30 jours d'essai gratuit sur tous les plans payants" : "30-day free trial on all paid plans"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426] leading-tight">
              {isFr ? "Des tarifs clairs et prévisibles." : "Transparent, predictable pricing."}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Testez n'importe quel plan payant pendant 30 jours sans risque. Payez facilement par Mobile Money ou Carte Bancaire."
                : "Try any paid plan for 30 days without risk. Pay seamlessly via Mobile Money or Bank Card."}
            </p>

            <p className="mt-2 text-xs font-mono text-[#64748B]">
              {isFr ? "Tous les prix des forfaits payants sont indiqués par mois." : "All paid plan prices are billed monthly."}
            </p>
          </motion.div>

          {/* 4 PRICING CARDS */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={cardItemVariant}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#091830] [html.light_&]:bg-white border-2 border-[#2563EB] shadow-[0_0_40px_rgba(37,99,235,0.3)] [html.light_&]:shadow-xl scale-[1.02]"
                    : "bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#2563EB]/40"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#45B8F5] text-white text-[11px] font-heading font-extrabold uppercase tracking-wider shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-heading font-bold text-white [html.light_&]:text-[#071426]">
                    {plan.name}
                  </h3>

                  <div className="my-4">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-white [html.light_&]:text-[#071426]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-1">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] mb-6 leading-relaxed min-h-[36px]">
                    {plan.desc}
                  </p>

                  <div className="space-y-3 pt-5 border-t border-white/5 [html.light_&]:border-slate-100 text-xs">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#45B8F5] [html.light_&]:text-[#2563EB] shrink-0 mt-0.5" />
                        <span className="text-[#CBD5E1] [html.light_&]:text-slate-700">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/5 [html.light_&]:border-slate-100">
                  <span className="text-[11px] font-mono text-[#64748B] block text-center mb-3">
                    {plan.trialNote}
                  </span>
                  <Link
                    href={plan.href}
                    className={`w-full py-3 px-4 rounded-full text-xs font-semibold text-center transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                        : "bg-white/[0.05] [html.light_&]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-white [html.light_&]:text-[#071426] hover:bg-white/[0.1] [html.light_&:hover]:bg-slate-200"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* GUARANTEE SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mt-16 p-8 rounded-3xl bg-[#091830]/90 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-md max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#45B8F5] shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 text-center md:text-left flex-1">
              <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426]">
                {isFr ? "Garantie 30 jours sans risque." : "30-day Risk-Free Guarantee."}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                {isFr
                  ? "Démarrez n'importe quel plan payant avec 30 jours gratuits. Si Blipzy ne correspond pas parfaitement à vos besoins, rétrogradez simplement vers le forfait Gratuit en un seul clic."
                  : "Start any paid plan with 30 days free. If Blipzy is not the right fit, simply downgrade to Free with one click."}
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-mono text-[#64748B]">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#45B8F5]" />
                  Mobile Money (MTN, Moov, Wave, Orange)
                </span>
                <span className="flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#2563EB]" />
                  Carte Bancaire (Visa, Mastercard)
                </span>
              </div>
            </div>
          </motion.div>

          {/* FAQ SECTION */}
          <section className="mt-20 max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white [html.light_&]:text-[#071426]">
                {isFr ? "Questions fréquentes sur les tarifs" : "Frequently Asked Questions"}
              </h2>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className="rounded-2xl bg-[#091830]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] [html.light_&:hover]:bg-slate-50 transition-colors"
                    >
                      <span className="font-heading font-semibold text-sm sm:text-base text-white [html.light_&]:text-[#071426] flex items-center gap-2.5">
                        <HelpCircle className="w-4 h-4 text-[#45B8F5] shrink-0" />
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#94A3B8] transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180 text-[#45B8F5]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed border-t border-white/5 [html.light_&]:border-slate-100 pl-11">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
