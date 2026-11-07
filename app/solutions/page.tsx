"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";
import {
  ShoppingBag,
  UtensilsCrossed,
  Sparkles,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

function SolutionsPageContent() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const solutions = [
    {
      id: "commerce",
      badge: isFr ? "Vente en ligne & WhatsApp" : "Social & WhatsApp Commerce",
      icon: ShoppingBag,
      title: isFr
        ? "Pour les Boutiques, Créateurs de Mode & Vendeurs WhatsApp"
        : "For WhatsApp Merchants, Retailers & Fashion Brands",
      problem: isFr
        ? "Ne perdez plus votre temps à envoyer 25 photos compressées par client sur WhatsApp ou à réécrire vos prix manuellement."
        : "Stop spending hours manually sending compressed lookbook photos on WhatsApp chats.",
      solutionPoints: isFr
        ? [
            "Partagez 1 seul lien vers un catalogue PDF haute résolution sans compression d'image",
            "Créez un formulaire de commande où le client saisit son adresse et son téléphone",
            "Raccourcissez vos liens de boutique pour votre bio Instagram et vos statuts",
            "Suivez précisément d'où viennent vos clients (Instagram, TikTok, WhatsApp)",
          ]
        : [
            "Share one clean lossless PDF catalog link without image compression",
            "Capture customer delivery address and phone through streamlined order forms",
            "Branded short links for your Instagram bio and chat statuses",
            "Detailed source analytics tracking conversions",
          ],
      stats: isFr ? "⚡ +45% de commandes finalisées" : "⚡ +45% completed orders",
    },
    {
      id: "restaurant",
      badge: isFr ? "Restauration & Hôtellerie" : "Restaurants & Hospitality",
      icon: UtensilsCrossed,
      title: isFr
        ? "Pour les Restaurants, Hôtels, Lounges & Bars"
        : "For Restaurants, Lounges, Bars & Cafes",
      problem: isFr
        ? "Vos plats du jour et vos tarifs changent fréquemment. Réimprimer des menus cartonnés coûte cher et prend du temps."
        : "Menus and daily specials change constantly. Reprinting physical paper menus is slow and costly.",
      solutionPoints: isFr
        ? [
            "Imprimez des QR codes élégants sur vos tables ou vos chevalets une seule fois",
            "Modifiez la carte ou le menu du jour en ligne : le QR physique reste 100% valide",
            "Exportez le QR code en format vectoriel SVG pour vos imprimeurs sans perte de netteté",
            "Accès instantané pour les clients sans installer d'application",
          ]
        : [
            "Print stylish QR codes once on table tents or stands",
            "Update daily specials and prices online: printed QR codes remain active forever",
            "Download print-ready vector SVG format for graphic designers",
            "Instant menu access on any smartphone without app downloads",
          ],
      stats: isFr ? "✓ 0 F CFA dépensé en réimpression" : "✓ Zero reprinting expenses",
    },
    {
      id: "creators",
      badge: isFr ? "Créateurs & Agences" : "Creators & Media Agencies",
      icon: Sparkles,
      title: isFr
        ? "Pour les Créateurs de Contenu, Influenceurs & Agences"
        : "For Content Creators, Influencers & Agencies",
      problem: isFr
        ? "Les outils de bio classiques sont encombrés de publicité, lents et ne permettent pas de partager de gros fichiers."
        : "Standard bio link tools are slow, cluttered with branding, and cannot host heavy media files.",
      solutionPoints: isFr
        ? [
            "Remplacez les liens longs par un lien court épuré à votre image de marque",
            "Partagez vos dossiers de presse, médias kits et grilles tarifaires protégés par mot de passe",
            "Obtenez des statistiques réelles et vérifiables pour vos sponsors et partenaires",
            "Centralisez vos collaborations et vos réseaux sociaux en un point d'entrée unique",
          ]
        : [
            "Replace cluttered links with minimalist branded short URLs",
            "Share password-protected media kits, lookbooks and rate cards",
            "Deliver verifiable analytics reports to advertising sponsors",
            "Centralize all client communication under your brand name",
          ],
      stats: isFr ? "📈 100% sans publicité tierce" : "📈 100% free of third-party ads",
    },
    {
      id: "education",
      badge: isFr ? "Écoles & Formateurs" : "Education & Certified Testing",
      icon: GraduationCap,
      title: isFr
        ? "Pour les Écoles, Universités, Formateurs & Recruteurs"
        : "For Universities, Online Academies & HR Recruiters",
      problem: isFr
        ? "Lors des évaluations ou tests à distance, les candidats ouvrent d'autres onglets pour copier sur ChatGPT ou Google."
        : "During remote assessments, candidates easily cheat by switching tabs to search answers on Google or AI tools.",
      solutionPoints: isFr
        ? [
            "Activez le Mode Examen : chaque changement d'onglet est détecté et comptabilisé",
            "Fixez une limite de 3 alertes avant disqualification et soumission automatique",
            "Bloquez le copier-coller et le clic droit sur les questions du test",
            "Téléchargez les fiches de réponses individuelles ou l'export complet en Excel",
          ]
        : [
            "Enable certified Exam Mode: every tab switch is monitored and logged",
            "Configure a 3-warning limit before automatic disqualification",
            "Disable copy-paste and right-click during testing",
            "Export complete grade rosters in Excel format in one click",
          ],
      stats: isFr ? "🛡️ Intégrité certifiée garantie" : "🛡️ Certified testing integrity",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#0F172A]">
      <NeonWavesBackground />

      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0066FF]/10 [html.light_&]:bg-blue-50 border border-[#0066FF]/30 [html.light_&]:border-blue-200 text-xs font-semibold text-[#38BDF8] [html.light_&]:text-[#0284C7] mb-4">
              <Zap className="w-3.5 h-3.5 text-[#00D2FF]" />
              <span>{isFr ? "Cas d'usage concrets" : "Tailored Business Solutions"}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A] leading-tight">
              {isFr ? (
                <>
                  Conçu pour le terrain, <br />
                  <span className="text-[#64748B]">le commerce et la vraie vie.</span>
                </>
              ) : (
                <>
                  Built for real business, <br />
                  <span className="text-[#64748B]">not just theoretical demos.</span>
                </>
              )}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8] [html.light_&]:text-[#475569]">
              {isFr
                ? "Découvrez comment Blipzy résout les blocages réels des entrepreneurs, commerçants, restaurateurs et formateurs au quotidien."
                : "Explore how Blipzy streamlines daily operations for restaurants, online merchants, agencies and educators."}
            </p>
          </div>

          {/* Solutions Vertical Deep Dives */}
          <div className="space-y-8 max-w-5xl mx-auto">
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-[#070D1B]/80 [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 [html.light_&]:shadow-sm hover:border-[#0066FF]/50 p-6 sm:p-10 transition-all shadow-xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 [html.light_&]:border-slate-200 pb-6 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/30 flex items-center justify-center text-[#38BDF8]">
                        <Icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] block">
                          {item.badge}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-heading font-bold text-white [html.light_&]:text-[#0F172A]">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 [html.light_&]:text-emerald-700 font-mono text-xs font-semibold self-start sm:self-auto border border-emerald-500/20">
                      {item.stats}
                    </span>
                  </div>

                  {/* Problem & Solution Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* The Problem */}
                    <div className="md:col-span-5 p-5 rounded-2xl bg-rose-500/[0.04] [html.light_&]:bg-rose-50/60 border border-rose-500/15 [html.light_&]:border-rose-200 space-y-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-rose-400 [html.light_&]:text-rose-600 font-bold block">
                        {isFr ? "Le problème récurrent :" : "The daily frustration:"}
                      </span>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] [html.light_&]:text-slate-700 leading-relaxed">
                        {item.problem}
                      </p>
                    </div>

                    {/* How Blipzy solves it */}
                    <div className="md:col-span-7 space-y-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] [html.light_&]:text-[#0066FF] font-bold block">
                        {isFr ? "Comment Blipzy simplifie tout :" : "How Blipzy solves it:"}
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
                        {item.solutionPoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#00D2FF] [html.light_&]:text-[#0066FF] shrink-0 mt-0.5" />
                            <span className="text-[#CBD5E1] [html.light_&]:text-slate-700">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      {isFr ? "Inclus dès le plan gratuit ou Starter" : "Available across Free and Starter tiers"}
                    </span>
                    <Link
                      href="/register"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline"
                    >
                      <span>{isFr ? "Démarrer pour ce cas d'usage" : "Get started with this setup"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Callout */}
          <div className="mt-16 text-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white text-sm font-semibold shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all"
            >
              <span>{isFr ? "Créer un compte et tester pendant 30 jours" : "Create account and test 30 days"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SolutionsPage() {
  return <SolutionsPageContent />;
}
