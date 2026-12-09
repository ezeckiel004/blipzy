"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Building2,
  GraduationCap,
  Users,
  ArrowRight,
  Zap,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";

export default function SolutionsOverviewPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const solutions = [
    {
      id: "small-businesses",
      href: "/solutions/small-businesses",
      icon: ShoppingBag,
      accent: "var(--pz-cyan)",
      title: isFr ? "Petites entreprises & Boutiques" : "Small Businesses & Retail",
      desc: isFr ? "Partagez vos catalogues produits, offres promotionnelles et coordonnées sans friction technique." : "Share product catalogs, promotional offers and company resources with zero technical friction.",
      badge: isFr ? "Commerce Local" : "Local Retail",
    },
    {
      id: "whatsapp-merchants",
      href: "/solutions/whatsapp-merchants",
      icon: MessageCircle,
      accent: "var(--pz-emerald)",
      title: isFr ? "Commerçants & Vendeurs WhatsApp" : "WhatsApp Merchants",
      desc: isFr ? "Organisez vos liens et simplifiez le partage de vos articles et la prise de commande par message." : "Organize links and simplify product and information sharing directly through WhatsApp.",
      badge: isFr ? "Social Selling" : "Social Selling",
    },
    {
      id: "freelancers",
      href: "/solutions/freelancers",
      icon: Sparkles,
      accent: "var(--pz-violet)",
      title: isFr ? "Indépendants & Créateurs" : "Freelancers & Creators",
      desc: isFr ? "Centralisez vos ressources, dossiers de presse, liens de bio et portfolios avec une image soignée." : "Centralize resources and distribute content, media kits and portfolios efficiently.",
      badge: isFr ? "Créateurs & Freelances" : "Independent Creators",
    },
    {
      id: "agencies",
      href: "/solutions/agencies",
      icon: Building2,
      accent: "var(--pz-indigo)",
      title: isFr ? "Agences digitales & Marketing" : "Digital Agencies",
      desc: isFr ? "Gérez les flux de partage, les liens personnalisés et les QR codes pour tous vos clients depuis un hub unique." : "Manage sharing workflows and attribution analytics for growing client campaign needs.",
      badge: isFr ? "Multi-Clients" : "Multi-Client Hub",
    },
    {
      id: "education",
      href: "/solutions/education",
      icon: GraduationCap,
      accent: "var(--pz-amber)",
      title: isFr ? "Écoles, Universités & Formateurs" : "Educators & Schools",
      desc: isFr ? "Partagez les supports de cours, collectez les informations et organisez des tests avec le Mode Examen." : "Share learning resources, collect student info and administer tests with Exam Mode.",
      badge: isFr ? "Formation & Examens" : "Academic Proctoring",
    },
    {
      id: "events-communities",
      href: "/solutions/events-communities",
      icon: Users,
      accent: "var(--pz-rose)",
      title: isFr ? "Événements & Communautés" : "Events & Communities",
      desc: isFr ? "Diffusez les informations d'accès, les programmes et les fiches d'inscription pour vos événements physiques." : "Distribute event information, dynamic programs and registration forms at scale.",
      badge: isFr ? "Événements & Réseaux" : "Live Events",
    },
  ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow"><span className="pz-dot" />{isFr ? "SOLUTIONS SUR MESURE" : "TAILORED SOLUTIONS"}</span>
            <h1 className="pz-h1">
              {isFr ? <>Une plateforme.<br /><span className="pz-grad-text">Différentes manières de travailler.</span></> : <>One platform.<br /><span className="pz-grad-text">Different ways to work smarter.</span></>}
            </h1>
            <p className="pz-lead">
              {isFr
                ? "Découvrez comment Blipzy répond aux exigences concrètes des commerçants, agences, indépendants et institutions éducatives."
                : "Explore how Blipzy supports different professional workflows across commerce, content, agency and education."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-grid pz-grid--3">
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.id} href={item.href} className="pz-card" style={{ textDecoration: "none" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem" }}>
                    <span className="pz-card-icon" style={{ color: item.accent }}><Icon size={21} /></span>
                    <span className="pz-tag pz-tag--cool">{item.badge}</span>
                  </div>
                  <h2 className="pz-card-title">{item.title}</h2>
                  <p className="pz-card-text">{item.desc}</p>
                  <div className="pz-card-foot">
                    <span className="pz-link">{isFr ? "Découvrir la solution" : "Learn more"}<ArrowRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-cta">
            <h2 className="pz-h2">{isFr ? "Votre métier a son propre flux." : "Your work has its own flow."}</h2>
            <p>{isFr ? "Créez votre espace gratuit et adaptez Blipzy à votre activité en quelques minutes." : "Create your free workspace and adapt Blipzy to your business in minutes."}</p>
            <div className="pz-cta-actions">
              <Link href="/register" className="pz-btn pz-btn--light pz-btn--lg">{isFr ? "Commencer gratuitement" : "Get started free"}<ArrowRight size={17} /></Link>
              <Link href="/pricing" className="pz-btn pz-btn--ghost pz-btn--lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.12)" }}>{isFr ? "Comparer les plans" : "Compare plans"}</Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
