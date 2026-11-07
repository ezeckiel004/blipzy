"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import { HelpCircle, Search, ChevronDown, MessageSquare, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function HelpCenterPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "billing",
      q: isFr
        ? "Quels moyens de paiement sont acceptés sur BLIPZY ?"
        : "What payment methods are supported on BLIPZY?",
      a: isFr
        ? "BLIPZY accepte nativement les paiements par Mobile Money (Wave, Orange Money, MTN MoMo, Moov) ainsi que les cartes bancaires internationales (Visa, Mastercard). Toutes les transactions sont cryptées et sécurisées."
        : "BLIPZY accepts local Mobile Money providers (Wave, Orange Money, MTN MoMo, Moov) alongside international debit/credit cards (Visa, Mastercard). All transactions are fully encrypted.",
    },
    {
      category: "billing",
      q: isFr
        ? "Comment fonctionne l'essai gratuit de 30 jours ?"
        : "How does the 30-day free trial work?",
      a: isFr
        ? "Chaque plan payant (Starter, Pro, Business) bénéficie d'une période d'essai complète de 30 jours sans risque. Vous profitez de toutes les fonctionnalités avancées immédiatement. Vous pouvez annuler à tout moment avant l'échéance."
        : "Every paid plan (Starter, Pro, Business) includes a full 30-day trial. You get instant access to all premium features. You can cancel anytime before the billing cycle begins without hassle.",
    },
    {
      category: "qr",
      q: isFr
        ? "Quelle est la différence entre un QR code dynamique et un QR code statique ?"
        : "What is the difference between a dynamic and static QR code?",
      a: isFr
        ? "Un QR code dynamique vous permet de modifier l'URL de destination à tout moment sans jamais réimprimer le support physique. De plus, il enregistre le nombre de scans, la géolocalisation et l'appareil des utilisateurs."
        : "A dynamic QR code allows you to change the target destination URL at any time without reprinting physical materials. It also tracks scans, visitor locations, and device types.",
    },
    {
      category: "qr",
      q: isFr
        ? "Puis-je exporter mes QR codes en format vectoriel haute résolution ?"
        : "Can I export QR codes in high-resolution vector formats?",
      a: isFr
        ? "Oui. Dès le forfait Starter, vous pouvez télécharger vos codes en SVG vectoriel pour l'impression professionnelle sur bâches, roll-ups, enseignes et packaging sans perte de netteté."
        : "Yes. From the Starter plan upward, you can download vector SVG files tailored for crisp large-scale professional printing on banners, stands, and packaging.",
    },
    {
      category: "files",
      q: isFr
        ? "Quelle est la taille maximale autorisée pour le partage de fichiers ?"
        : "What is the maximum file upload size for sharing?",
      a: isFr
        ? "Le forfait Gratuit permet des transferts jusqu'à 25 Mo. Le forfait Starter monte à 250 Mo, le forfait Pro à 2 Go, et le forfait Business supporte jusqu'à 10 Go avec téléchargements protégés par mot de passe."
        : "The Free plan allows files up to 25 MB. Starter supports up to 250 MB, Pro up to 2 GB, and Business up to 10 GB with optional password protection.",
    },
    {
      category: "forms",
      q: isFr
        ? "Mes formulaires fonctionnent-ils bien sur WhatsApp et smartphones légers ?"
        : "Do online forms work smoothly on mobile and WhatsApp?",
      a: isFr
        ? "Absolument. Les formulaires BLIPZY sont ultra-optimisés pour les réseaux mobiles 3G/4G, s'ouvrent en moins d'une seconde sur smartphone et peuvent être partagés directement dans vos discussions WhatsApp."
        : "Yes. BLIPZY forms are engineered for low-bandwidth mobile networks, loading in under one second on smartphones and rendering seamlessly inside WhatsApp webviews.",
    },
    {
      category: "exam",
      q: isFr
        ? "Qu'est-ce que le Mode Examen et comment empêche-t-il la triche ?"
        : "What is Exam Mode and how does it prevent cheating?",
      a: isFr
        ? "Le Mode Examen verrouille l'écran du participant en plein écran, détecte immédiatement les changements d'onglets ou d'applications, désactive le copier-coller et horodate chaque anomalie pour l'examinateur."
        : "Exam Mode enforces fullscreen mode, detects tab-switching or multitasking, disables clipboard copy-pasting, and timestamps any suspicious browser blur events for the instructor.",
    },
  ];

  const categories = [
    { id: "all", label: isFr ? "Toutes les questions" : "All Questions" },
    { id: "billing", label: isFr ? "Abonnements & Paiements" : "Billing & Payments" },
    { id: "qr", label: isFr ? "QR Codes & Liens" : "QR Codes & Links" },
    { id: "files", label: isFr ? "Fichiers & Formulaires" : "Files & Forms" },
    { id: "exam", label: isFr ? "Mode Examen" : "Exam Mode" },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426]">
      <NeonWavesBackground />
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 [html.light_&]:bg-blue-50 border border-[#2563EB]/25 [html.light_&]:border-blue-200 text-xs font-mono font-semibold text-[#45B8F5] [html.light_&]:text-[#2563EB] mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{isFr ? "CENTRE D'AIDE & FAQ" : "HELP CENTER & FAQ"}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#071426]">
              {isFr ? "Comment pouvons-nous vous aider ?" : "How can we help you?"}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#94A3B8] [html.light_&]:text-[#64748B]">
              {isFr
                ? "Recherchez une réponse ou parcourez les questions les plus fréquentes."
                : "Search our knowledge base or browse frequently asked questions."}
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isFr ? "Rechercher une question (ex: Wave, QR code, SVG...)" : "Search a question (e.g., Mobile Money, dynamic QR, files...)"}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#091830]/90 [html.light_&]:bg-white border border-[#2563EB]/30 [html.light_&]:border-slate-300 text-sm text-white [html.light_&]:text-[#071426] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#2563EB] text-white shadow-md shadow-blue-500/20"
                    : "bg-[#091830]/70 [html.light_&]:bg-slate-100 text-[#94A3B8] [html.light_&]:text-slate-600 hover:text-white [html.light_&]:hover:text-slate-900 border border-white/5 [html.light_&]:border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4 mb-16">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#091830]/80 [html.light_&]:bg-white border border-[#2563EB]/20 [html.light_&]:border-slate-200 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-white [html.light_&]:text-[#071426] hover:text-[#45B8F5] transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#45B8F5] shrink-0 ml-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed border-t border-white/5 [html.light_&]:border-slate-100">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 rounded-2xl bg-[#091830]/40 border border-white/10">
                <p className="text-sm text-[#94A3B8]">
                  {isFr
                    ? "Aucune réponse trouvée pour cette recherche."
                    : "No matching questions found."}
                </p>
              </div>
            )}
          </div>

          {/* Contact Support Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#091830] to-[#071426] [html.light_&]:from-blue-50 [html.light_&]:to-white border border-[#2563EB]/30 [html.light_&]:border-blue-200 text-center">
            <MessageSquare className="w-8 h-8 text-[#45B8F5] mx-auto mb-3" />
            <h3 className="text-lg font-heading font-bold text-white [html.light_&]:text-[#071426] mb-2">
              {isFr ? "Vous n'avez pas trouvé votre réponse ?" : "Still need help?"}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B] max-w-md mx-auto mb-6">
              {isFr
                ? "Notre équipe technique et support répond rapidement par email et WhatsApp pour vous débloquer."
                : "Our dedicated support team is available to assist you with custom integrations, billing questions, or onboarding."}
            </p>
            <a
              href="mailto:support@blipzy.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-colors"
            >
              <span>{isFr ? "Contacter le support" : "Contact Support"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
