"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { PricingSection } from "@/components/marketing/PricingSection";
import { Footer } from "@/components/marketing/Footer";
import { HelpCircle, ChevronDown, MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

function PricingPageContent() {
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isFr = language === "fr";

  const faqs = isFr
    ? [
        {
          q: "Comment fonctionne la période d'essai gratuit de 30 jours ?",
          a: "Vous pouvez activer l'essai de 30 jours sans entrer de carte bancaire. Vous avez un accès immédiat à toutes les fonctionnalités du forfait choisi (Starter, Pro ou Business). À l'issue des 30 jours, si vous ne renouvelez pas, votre compte passe automatiquement en forfait Gratuit sans aucune coupure de vos liens existants.",
        },
        {
          q: "Quels sont les moyens de paiement acceptés pour les forfaits payants ?",
          a: "Nous acceptons directement les paiements Mobile Money locaux (MTN Mobile Money, Moov Money, Wave, Orange Money) ainsi que les Cartes Bancaires (Visa, Mastercard) via notre passerelle sécurisée SebPay. Toutes les transactions sont effectuées en Francs CFA (XOF).",
        },
        {
          q: "Que deviennent mes QR codes et mes liens si mon abonnement expire ?",
          a: "Vos QR codes déjà imprimés et vos liens courts déjà partagés restent 100% actifs et continuent de rediriger vos visiteurs ! Vos clients ne verront jamais de page d'erreur. Seule la création de NOUVELLES ressources est soumise aux limites du forfait Gratuit tant que vous n'avez pas renouvelé.",
        },
        {
          q: "Puis-je changer de formule ou annuler à tout moment ?",
          a: "Oui, sans aucun engagement ni frais caché. Vous pouvez passer d'un forfait à un autre à tout moment depuis votre tableau de bord. Si vous renouvelez avant la date de fin, vos 30 jours s'ajoutent à votre période restante sans perte.",
        },
        {
          q: "En quoi consiste le Mode Examen sur les formulaires Pro ?",
          a: "Le Mode Examen est un outil anti-triche conçu pour les écoles, formateurs et recruteurs. Il surveille les sorties d'écran (avec un seuil paramétrable de 3 alertes avant disqualification), bloque le copier-coller et le clic droit, et soumet automatiquement les réponses à la fin du compte à rebours.",
        },
        {
          q: "Y a-t-il des frais de transaction ou des commissions sur mes ventes ?",
          a: "Aucune. Blipzy ne prélève aucun pourcentage sur vos ventes ou vos collectes de formulaires. Vous ne payez que le montant fixe de votre abonnement mensuel.",
        },
      ]
    : [
        {
          q: "How does the 30-day free trial work?",
          a: "You can start your 30-day trial with zero credit card commitment. You unlock full quotas of Starter, Pro or Business. Once the 30 days end, your account smoothly reverts to the Free tier without breaking existing assets.",
        },
        {
          q: "Which payment methods are supported?",
          a: "We support Mobile Money (MTN, Moov, Wave, Orange) and credit/debit cards (Visa, Mastercard) processed securely in XOF CFA through our partner SebPay.",
        },
        {
          q: "What happens to my printed QR codes if my plan expires?",
          a: "All printed QR codes and existing short links remain 100% live and functional. Your visitors will never experience a broken redirect. Only creating new resources will be capped by Free plan quotas.",
        },
        {
          q: "Can I cancel or change plans anytime?",
          a: "Yes, there are no long-term contracts. You can upgrade, downgrade or cancel anytime with one click in your billing settings.",
        },
        {
          q: "What is Anti-Cheat Exam Mode?",
          a: "Exam Mode enforces academic and assessment integrity by tracking window blurs / tab switches, blocking copy-paste, and auto-submitting tests when time expires.",
        },
        {
          q: "Are there transaction fees on my links or forms?",
          a: "Zero. Blipzy never takes commissions or cuts on your traffic or orders. You only pay your flat monthly subscription.",
        },
      ];

  return (
    <div className="flex min-h-screen flex-col bg-[#07090F] text-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Main Pricing Section Component */}
        <PricingSection />

        {/* FAQ Accordion Section */}
        <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono uppercase tracking-wider text-neon-lime mb-4">
              {isFr ? "Questions Fréquentes" : "Frequently Asked Questions"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-[#F8FAFC]">
              {isFr ? "Tout ce que vous devez savoir" : "Everything you need to know"}
            </h2>
            <p className="mt-3 text-sm text-[#94A3B8]">
              {isFr
                ? "Des réponses claires et sans jargon sur nos forfaits, paiements et garanties."
                : "Clear and straightforward answers regarding billing, trials and limits."}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl bg-[#0B0E17] border border-white/10 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-[#F8FAFC] flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-neon-lime shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#94A3B8] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-neon-lime" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-white/5 pl-11">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Need help direct support callout */}
          <div className="mt-14 p-6 rounded-3xl bg-[#0B0E17] border border-white/10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-heading font-bold text-base text-[#F8FAFC]">
                {isFr ? "Vous avez une question spécifique ?" : "Have a specific question?"}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                {isFr
                  ? "Notre équipe vous répond directement sur WhatsApp sous quelques minutes."
                  : "Chat directly with our team on WhatsApp for immediate support."}
              </p>
            </div>
            <a
              href="https://wa.me/22900000000?text=Bonjour%2C%20j%27ai%20une%20question%20sur%20les%20tarifs%20Blipzy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-bold text-[#F8FAFC] transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{isFr ? "Poser ma question" : "Ask on WhatsApp"}</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function PricingPage() {
  return <PricingPageContent />;
}
