"use client";

import React from "react";
import Link from "next/link";
import { HelpCircle, FileText, Newspaper, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaSection } from "@/components/ui/CtaSection";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export default function ResourcesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const categories = [
    {
      title: isFr ? "Centre d'Aide & FAQ" : "Help Center & FAQ",
      desc: isFr ? "Réponses claires et immédiates à toutes vos questions sur les fonctionnalités, la facturation et les QR codes." : "Clear, searchable answers to all your questions about features, billing, QR codes and forms.",
      href: "/resources/help-center",
      icon: HelpCircle,
      badge: isFr ? "Support & Réponses" : "Support & Answers",
      accent: "var(--pz-cyan)",
      cta: isFr ? "Consulter la FAQ" : "Browse Help Center",
    },
    {
      title: isFr ? "Guides & Tutoriels" : "Guides & Tutorials",
      desc: isFr ? "Tutoriels pas à pas pour configurer votre premier QR dynamique, connecter WhatsApp et réussir vos partages." : "Step-by-step walkthroughs to configure dynamic QR codes, connect WhatsApp commerce and share securely.",
      href: "/resources/guides",
      icon: FileText,
      badge: isFr ? "Pas à pas" : "Step-by-Step",
      accent: "var(--pz-violet)",
      cta: isFr ? "Lire les guides" : "Explore Guides",
    },
    {
      title: isFr ? "Blog & Actualités" : "Blog & Insights",
      desc: isFr ? "Analyses et bonnes pratiques sur le partage digital, le marketing par QR code et la productivité." : "Actionable perspectives on digital sharing, QR engagement and SaaS growth.",
      href: "/resources/blog",
      icon: Newspaper,
      badge: isFr ? "Tendances & Stratégies" : "Trends & Strategy",
      accent: "var(--pz-amber)",
      cta: isFr ? "Lire les articles" : "Read Articles",
    },
  ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow"><span className="pz-dot" />{isFr ? "RESSOURCES & DOCUMENTATION" : "RESOURCES & DOCUMENTATION"}</span>
            <h1 className="pz-h1">{isFr ? <>Apprenez.<br /><span className="pz-grad-text">Développez-vous.</span></> : <>Learn more.<br /><span className="pz-grad-text">Work smarter.</span></>}</h1>
            <p className="pz-lead">
              {isFr
                ? "Découvrez nos guides pratiques, réponses détaillées et conseils d'experts pour optimiser vos liens et booster vos conversions."
                : "Discover hands-on guides, detailed answers and expert strategies to optimize your links and accelerate growth."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-grid pz-grid--3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <SpotlightCard key={cat.href} href={cat.href}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem" }}>
                    <span className="pz-card-icon" style={{ color: cat.accent }}><Icon size={21} /></span>
                    <span className="pz-tag pz-tag--cool">{cat.badge}</span>
                  </div>
                  <h2 className="pz-card-title">{cat.title}</h2>
                  <p className="pz-card-text">{cat.desc}</p>
                  <div className="pz-card-foot">
                    <span className="pz-link">{cat.cta}<ArrowRight size={14} /></span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container pz-container--narrow">
          <div className="pz-band" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.2rem" }}>
            <div>
              <span className="pz-kicker">{isFr ? "BESOIN D'UNE RÉPONSE RAPIDE ?" : "NEED A QUICK ANSWER?"}</span>
              <h3 className="pz-h3" style={{ marginTop: "0.6rem" }}>
                {isFr ? "Toutes les réponses à vos questions techniques et commerciales." : "Find quick answers about trials, payments, QR dynamics and security."}
              </h3>
            </div>
            <Link href="/resources/help-center" className="pz-btn pz-btn--primary">
              {isFr ? "Ouvrir le Centre d'aide" : "Visit Help Center"}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={isFr ? "Prêt à tester par vous-même ?" : "Ready to test for yourself?"}
            text={isFr ? "Créez votre compte gratuit en 30 secondes ou profitez de l'essai 30 jours sans engagement." : "Create your free account in 30 seconds or start a 30-day trial with no commitment."}
            primaryLabel={isFr ? "Commencer maintenant" : "Get started now"}
            primaryHref="/register"
            secondaryLabel={isFr ? "Ouvrir le Centre d'aide" : "Visit Help Center"}
            secondaryHref="/resources/help-center"
            note={isFr ? "Sans engagement · Mobile Money (XOF) & virement" : "No commitment · Mobile Money (XOF) & transfer"}
            proof={{ value: 99.98, suffix: " %", decimals: 2, label: isFr ? "disponibilité mensuelle" : "monthly uptime" }}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
