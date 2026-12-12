"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Smartphone,
  ChevronDown,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaSection } from "@/components/ui/CtaSection";

const CHECK = ({ size = 15 }: { size?: number }) => (
  <svg className="pz-check" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
);

export default function PricingPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [openFaq, setOpenFaq] = useState<number>(0);

  const plans = [
    {
      id: "free",
      name: isFr ? "Gratuit" : "Free",
      price: "0 F CFA",
      period: isFr ? "pour toujours" : "forever",
      desc: isFr ? "Pour tester et découvrir Blipzy à votre rythme." : "To explore Blipzy with basic limits.",
      features: isFr
        ? ["10 liens courts personnalisés", "10 QR codes dynamiques (PNG & SVG)", "5 fichiers partagés (25 Mo max, 7 j)", "1 formulaire actif + export CSV", "Statistiques sur 7 jours", "1 espace personnel"]
        : ["10 custom short links", "10 dynamic QR codes (PNG & SVG)", "5 shared files (25 MB max, 7d)", "1 active form + CSV export", "7-day analytics", "1 personal workspace"],
      href: "/register?plan=free",
      featured: false,
    },
    {
      id: "starter",
      name: "Starter",
      badge: isFr ? "Le plus populaire" : "Most popular",
      price: "2 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr ? "Idéal pour les commerçants, boutiques WhatsApp et indépendants." : "Best for local businesses, WhatsApp merchants and freelancers.",
      features: isFr
        ? ["100 liens courts personnalisés", "100 QR codes dynamiques", "50 fichiers (100 Mo max, 30 j)", "5 formulaires actifs + export CSV", "Branding personnalisé (sans marque Blipzy)", "Statistiques sur 30 jours", "Support email & WhatsApp"]
        : ["100 custom short links", "100 dynamic QR codes", "50 shared files (100 MB max, 30d)", "5 active forms + CSV export", "Custom branding (no Blipzy badge)", "30-day analytics", "Email & WhatsApp support"],
      href: "/register?plan=starter",
      featured: true,
    },
    {
      id: "pro",
      name: "Pro",
      price: "7 500 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr ? "Pour les agences digitales, entreprises et formateurs." : "For digital agencies, growing companies and educators.",
      features: isFr
        ? ["Liens courts & QR dynamiques illimités", "200 fichiers (500 Mo max, 90 j)", "Formulaires illimités + export CSV", "Assistant Blipzy AI inclus", "Mode Examen anti-triche", "2 membres d'équipe", "Statistiques sur 90 jours", "Support prioritaire WhatsApp"]
        : ["Unlimited short links & dynamic QR", "200 files (500 MB max, 90d)", "Unlimited forms + CSV export", "Blipzy AI Assistant included", "Anti-cheat Exam Mode", "2 team seats", "90-day analytics", "Priority WhatsApp support"],
      href: "/register?plan=pro",
      featured: false,
    },
    {
      id: "business",
      name: "Business",
      price: "22 000 F CFA",
      period: isFr ? "/ mois" : "/ month",
      desc: isFr ? "Domaine personnalisé, stockage 1 Go et SLA dédié." : "Custom domain, 1 GB file storage and dedicated SLA.",
      features: isFr
        ? ["Liens, QR, fichiers & formulaires illimités", "Fichiers jusqu'à 1 Go (rétention 1 an)", "Assistant Blipzy AI inclus", "Domaine personnalisé (accompagnement DNS)", "3 membres d'équipe", "Mode Examen + journal des infractions", "Historique analytique illimité", "Gestionnaire dédié & Assistance VIP 24/7"]
        : ["Unlimited links, QR, files & forms", "Files up to 1 GB (1-year retention)", "Blipzy AI Assistant included", "Custom domain (DNS onboarding)", "3 team seats", "Exam Mode with violation logs", "Unlimited analytics history", "Dedicated manager & 24/7 VIP support"],
      href: "/register?plan=business",
      featured: false,
    },
  ];

  const faqs = isFr
    ? [
        { q: "Comment fonctionne la période d'essai gratuit de 30 jours ?", a: "L'essai gratuit de 30 jours s'applique à tous les forfaits payants (Starter, Pro, Business). Vous bénéficiez immédiatement de l'ensemble des quotas et fonctionnalités pour tester en conditions réelles sans risque. Le forfait Gratuit est accessible à vie sans condition." },
        { q: "Quels sont les moyens de paiement acceptés ?", a: "Nous acceptons les paiements locaux Mobile Money via SebPay (MTN, Moov, Wave, Orange Money, Celtiis) ainsi que les demandes de virement ou devis via notre support. Les règlements sont effectués en Francs CFA (XOF)." },
        { q: "Que deviennent mes liens et QR codes si mon abonnement prend fin ?", a: "Tous les liens courts déjà partagés et tous les QR codes imprimés restent 100 % actifs et continuent de rediriger vos visiteurs. Seule la création de nouvelles ressources est ajustée selon les quotas du forfait Gratuit." },
        { q: "Puis-je changer de forfait ou annuler à tout moment ?", a: "Oui, sans aucun engagement. Vous pouvez passer à un forfait supérieur ou rétrograder vers le forfait Gratuit en 1 clic depuis votre espace de facturation." },
      ]
    : [
        { q: "How does the 30-day free trial work?", a: "The 30-day free trial applies to all paid plans (Starter, Pro, Business). You unlock full features and quotas immediately to test without risk. The Free plan is permanently free." },
        { q: "Which payment methods are accepted?", a: "We accept local Mobile Money via SebPay (MTN, Moov, Wave, Orange, Celtiis) as well as bank transfer quotes via support, processed in CFA Francs (XOF)." },
        { q: "What happens to my links and QR codes if my subscription ends?", a: "All existing short links and printed QR codes remain fully functional and continue to redirect visitors. Only the creation of new assets is capped by Free quotas." },
        { q: "Can I cancel or change plans anytime?", a: "Yes, there is no long-term commitment. You can upgrade, downgrade or revert to Free with one click in your billing dashboard." },
      ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow"><span className="pz-dot" />{isFr ? "30 JOURS D'ESSAI GRATUIT SUR TOUS LES PLANS PAYANTS" : "30-DAY FREE TRIAL ON ALL PAID PLANS"}</span>
            <h1 className="pz-h1">{isFr ? "Des tarifs clairs et prévisibles." : "Transparent, predictable pricing."}</h1>
            <p className="pz-lead">
              {isFr
                ? "Testez n'importe quel plan payant pendant 30 jours sans risque. Payez facilement par Mobile Money en F CFA ou sur devis."
                : "Try any paid plan for 30 days without risk. Pay seamlessly via Mobile Money in XOF or bank transfer quote."}
            </p>
          </div>

          <div className="pz-plans">
            {plans.map((plan) => (
              <div key={plan.id} className={`pz-plan ${plan.featured ? "pz-plan--featured" : ""}`}>
                {plan.badge && <span className="pz-plan-badge">{plan.badge}</span>}
                <div>
                  <div className="pz-plan-name">{plan.name}</div>
                  <div className="pz-plan-price">{plan.price}<span className="pz-plan-period">{plan.period}</span></div>
                </div>
                <p className="pz-plan-desc">{plan.desc}</p>
                <ul className="pz-list">
                  {plan.features.map((f) => <li key={f}><CHECK />{f}</li>)}
                </ul>
                <Link href={plan.href} className={`pz-btn ${plan.featured ? "pz-btn--primary" : "pz-btn--ghost"} pz-btn--block`}>
                  {isFr ? "Commencer" : "Get started"}
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container pz-container--narrow">
          <div className="pz-band" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.2rem" }}>
            <span className="pz-card-icon" style={{ width: 54, height: 54, flex: "none" }}><ShieldCheck size={26} /></span>
            <div style={{ flex: 1, minWidth: "240px" }}>
              <h3 className="pz-h3">{isFr ? "Garantie 30 jours sans risque." : "30-day risk-free guarantee."}</h3>
              <p className="pz-card-text" style={{ marginTop: "0.4rem" }}>
                {isFr
                  ? "Démarrez n'importe quel plan payant avec 30 jours gratuits. Si Blipzy ne correspond pas à vos besoins, rétrogradez simplement vers le forfait Gratuit en un clic."
                  : "Start any paid plan with 30 days free. If Blipzy is not the right fit, simply downgrade to Free with one click."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "0.9rem", fontSize: "0.76rem", color: "var(--pz-ink-mute)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}><Smartphone size={14} /> Mobile Money (MTN, Moov, Wave, Orange, Celtiis)</span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}><CreditCard size={14} /> {isFr ? "Devis / Virement sur demande" : "Bank transfer / Quote on request"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pz-section">
        <div className="pz-container pz-container--narrow">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "QUESTIONS FRÉQUENTES" : "FREQUENTLY ASKED QUESTIONS"}</span>
            <h2 className="pz-h2">{isFr ? "Tout ce qu'il faut savoir." : "Everything you need to know."}</h2>
          </div>

          <div className="pz-faq">
            {faqs.map((faq, i) => (
              <div className="pz-faq-item" key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", width: "100%", padding: "1rem 1.2rem", background: "none", border: 0, cursor: "pointer", color: "var(--pz-ink)", fontFamily: "var(--font-heading)", fontSize: "0.95rem", fontWeight: 650, textAlign: "left" }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} style={{ flex: "none", color: "var(--pz-cyan)", transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }} />
                </button>
                {openFaq === i && <p style={{ padding: "0 1.2rem 1.2rem" }}>{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={isFr ? "Commencez gratuitement. Passez à l'échelle quand vous voulez." : "Start free. Scale whenever you want."}
            text={isFr ? "Aucune carte requise pour le forfait Gratuit. Essai 30 jours sur les plans payants." : "No card required for the Free plan. 30-day trial on paid plans."}
            primaryLabel={isFr ? "Créer un compte gratuit" : "Create a free account"}
            primaryHref="/register"
            secondaryLabel={isFr ? "Explorer les fonctionnalités" : "Explore features"}
            secondaryHref="/features"
            note={isFr ? "Sans engagement · Mobile Money (XOF) & virement" : "No commitment · Mobile Money (XOF) & transfer"}
            proof={{ value: 30, suffix: isFr ? " jours" : " days", label: isFr ? "d'essai sans risque" : "risk-free trial" }}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
