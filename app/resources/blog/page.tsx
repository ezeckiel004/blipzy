"use client";

import React from "react";
import Link from "next/link";
import { Newspaper, Calendar, Clock, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaSection } from "@/components/ui/CtaSection";

export default function BlogPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const featuredArticle = {
    category: isFr ? "STRATÉGIE QR" : "QR STRATEGY",
    date: isFr ? "14 Octobre 2026" : "October 14, 2026",
    readTime: "5 min",
    title: isFr
      ? "L'essor des QR codes dynamiques en Afrique de l'Ouest : pourquoi le statique appartient au passé"
      : "The Rise of Dynamic QR Codes Across West Africa: Why Static Codes are Obsolete",
    summary: isFr
      ? "Des restaurants d'Abidjan et Dakar aux marchés de Lagos, les commerces abandonnent les QR codes statiques au profit d'URL modifiables en temps réel et couplées aux paiements Mobile Money."
      : "From dining venues in Abidjan and Dakar to markets across Lagos, modern businesses are replacing rigid static prints with editable, cloud-tracked dynamic QR codes.",
    author: "Équipe BLIPZY",
  };

  const articles = [
    {
      category: isFr ? "COMMERCE WHATSAPP" : "WHATSAPP COMMERCE",
      date: isFr ? "02 Octobre 2026" : "October 2, 2026",
      readTime: "4 min",
      title: isFr
        ? "Comment tripler le taux de clic de vos catalogues sur WhatsApp Business"
        : "How to Triple Click-Through Rates for WhatsApp Catalogs",
      summary: isFr
        ? "Conseils éprouvés pour raccourcir vos liens, soigner vos accroches et analyser les heures de pointe de votre audience mobile."
        : "Actionable frameworks for clean link slugs, persuasive messaging, and optimal timing for WhatsApp status posts.",
    },
    {
      category: isFr ? "SÉCURITÉ & EXAMENS" : "EDTECH & INTEGRITY",
      date: isFr ? "21 Septembre 2026" : "September 21, 2026",
      readTime: "6 min",
      title: isFr
        ? "Évaluations en ligne : comment garantir l'équité sans outils intrusifs"
        : "Remote Assessments: Ensuring Academic Honesty Without Invasive Surveillance",
      summary: isFr
        ? "Pourquoi le verrouillage d'écran et la détection d'onglets suffisent pour 95% des contrôles continus universitaires."
        : "Why lightweight browser focus locks and tab-blur alerts protect integrity without high-bandwidth video monitoring.",
    },
    {
      category: isFr ? "PRODUCTIVITÉ AGENCES" : "AGENCY OPERATIONS",
      date: isFr ? "12 Septembre 2026" : "September 12, 2026",
      readTime: "4 min",
      title: isFr
        ? "5 façons pour une agence de réduire ses coûts d'outils de partage de 70%"
        : "5 Ways Creative Agencies Can Cut Sharing Tool Costs by 70%",
      summary: isFr
        ? "Remplacer 4 abonnements distincts (réducteur d'URL, générateur QR, transfert de fichiers, sondages) par une plateforme unique."
        : "Consolidate separate subscriptions into a unified platform with collaborative client workspaces.",
    },
  ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow">
              <Newspaper size={14} style={{ color: "var(--pz-amber)" }} />
              {isFr ? "BLOG & INSIGHTS" : "BLOG & INSIGHTS"}
            </span>
            <h1 className="pz-h1">
              {isFr ? (
                <>Analyses, tendances<br /><span className="pz-grad-text pz-grad-text--warm">et partages.</span></>
              ) : (
                <>Perspectives on<br /><span className="pz-grad-text pz-grad-text--warm">modern sharing.</span></>
              )}
            </h1>
            <p className="pz-lead">
              {isFr
                ? "Articles, études de cas et stratégies pour booster l'engagement de vos liens et optimiser vos partages digitaux."
                : "Articles, tactical guides and field observations to help you build high-converting sharing workflows."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-card" style={{ padding: "clamp(1.4rem, 3vw, 2.6rem)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.7rem", marginBottom: "1rem" }}>
              <span className="pz-tag pz-tag--warm">{featuredArticle.category}</span>
              <span className="pz-mono pz-muted" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.72rem" }}>
                <Calendar size={12} />
                {featuredArticle.date}
              </span>
              <span className="pz-mono pz-muted" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.72rem" }}>
                <Clock size={12} />
                {featuredArticle.readTime}
              </span>
            </div>
            <h2 className="pz-h2" style={{ maxWidth: "24ch" }}>{featuredArticle.title}</h2>
            <p className="pz-lead" style={{ marginTop: "0.9rem", maxWidth: "62ch" }}>{featuredArticle.summary}</p>
            <div className="pz-card-foot" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
              <span className="pz-mono pz-muted" style={{ fontSize: "0.74rem" }}>
                {isFr ? "Par " : "By "} {featuredArticle.author}
              </span>
              <Link href="/products/qr-codes" className="pz-link">
                {isFr ? "Découvrir les QR codes dynamiques" : "Explore Dynamic QR Codes"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="pz-grid pz-grid--3" style={{ marginTop: "1.5rem" }}>
            {articles.map((art) => (
              <div key={art.title} className="pz-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem" }}>
                  <span className="pz-tag pz-tag--cool">{art.category}</span>
                  <span className="pz-mono pz-muted" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.68rem" }}>
                    <Clock size={11} />
                    {art.readTime}
                  </span>
                </div>
                <h3 className="pz-card-title">{art.title}</h3>
                <p className="pz-card-text">{art.summary}</p>
                <div className="pz-card-foot">
                  <span className="pz-mono pz-muted" style={{ fontSize: "0.7rem" }}>{art.date}</span>
                  <Link href="/register" className="pz-link">
                    {isFr ? "Essayer Blipzy" : "Try Blipzy"}
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={isFr ? "Passez de la théorie à l'action" : "Turn strategy into results"}
            text={isFr ? "Rejoignez des milliers de marchands, agences et créateurs qui partagent plus intelligemment avec BLIPZY." : "Join thousands of merchants, agencies, and educators sharing smarter with BLIPZY."}
            primaryLabel={isFr ? "Créer un compte gratuit" : "Get started free"}
            primaryHref="/register"
            secondaryLabel={isFr ? "Voir les tarifs" : "See pricing"}
            secondaryHref="/pricing"
            note={isFr ? "Sans engagement · Mobile Money (XOF) & virement" : "No commitment · Mobile Money (XOF) & transfer"}
            proof={{ value: 99.98, suffix: " %", decimals: 2, label: isFr ? "disponibilité mensuelle" : "monthly uptime" }}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
