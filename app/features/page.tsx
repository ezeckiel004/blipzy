"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Zap,
  ShieldCheck,
  Link2,
  QrCode,
  FileText,
  Layers,
  Globe,
  Smartphone,
  Lock,
  Server,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";

const CHECK = ({ size = 15 }: { size?: number }) => (
  <svg className="pz-check" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
);

export default function FeaturesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const capabilities = [
    {
      icon: Link2,
      tag: "01 · < 200 MS",
      title: isFr ? "Liens courts de marque" : "Branded short links",
      text: isFr ? "Des URLs propres et mémorables avec UTM, statistiques géographiques et protection par mot de passe." : "Clean memorable URLs with UTM, geo analytics and password protection.",
      href: "/products/short-links",
    },
    {
      icon: QrCode,
      tag: "02 · 100 % HD",
      title: isFr ? "QR codes dynamiques" : "Dynamic QR codes",
      text: isFr ? "Modifiez la destination à vie sans réimprimer. Export vectoriel SVG et PNG haute résolution." : "Update the destination forever without reprinting. Vector SVG and high-res PNG export.",
      href: "/products/qr-codes",
    },
    {
      icon: FileText,
      tag: isFr ? "03 · PIN + EXPIRATION" : "03 · PIN + EXPIRY",
      title: isFr ? "Partage de fichiers sécurisé" : "Secure file sharing",
      text: isFr ? "Jusqu'à 2 Go par fichier, code PIN, auto-destruction et page de téléchargement sans publicité." : "Up to 2 GB per file, PIN codes, self-destruction and an ad-free download page.",
      href: "/products/file-sharing",
    },
    {
      icon: Layers,
      tag: isFr ? "04 · ANTI-TRICHE" : "04 · ANTI-CHEAT",
      title: isFr ? "Formulaires & Mode Examen" : "Forms & Exam Mode",
      text: isFr ? "Formulaires mobile-first, export Excel/CSV et surveillance plein écran certifiée." : "Mobile-first forms, Excel/CSV export and certified full-screen proctoring.",
      href: "/products/forms",
    },
  ];

  const comparisonRows = [
    {
      feature: isFr ? "Liens courts de marque & statistiques" : "Branded short links & stats",
      blipzy: isFr ? "Inclus (illimité dès Pro)" : "Included (unlimited on Pro)",
      others: isFr ? "35 $/mois chez Bitly" : "$35/mo on Bitly",
    },
    {
      feature: isFr ? "QR codes dynamiques modifiables à vie" : "Dynamic QR codes editable forever",
      blipzy: isFr ? "Inclus (export vectoriel SVG)" : "Included (SVG export)",
      others: isFr ? "15 $/mois chez QR Tiger" : "$15/mo on QR Tiger",
    },
    {
      feature: isFr ? "Partage de fichiers volumineux sécurisé" : "Large secure file delivery",
      blipzy: isFr ? "Jusqu'à 2 Go sans compression" : "Up to 2 GB lossless",
      others: isFr ? "12 $/mois chez WeTransfer" : "$12/mo on WeTransfer",
    },
    {
      feature: isFr ? "Formulaires en ligne & Mode Examen" : "Online forms & exam proctoring",
      blipzy: isFr ? "Inclus avec export Excel direct" : "Included with direct Excel export",
      others: isFr ? "29 $/mois chez Typeform" : "$29/mo on Typeform",
    },
    {
      feature: isFr ? "Paiements locaux Mobile Money (XOF)" : "Local Mobile Money (XOF)",
      blipzy: isFr ? "Natif en Franc CFA (XOF)" : "Native CFA Franc (XOF)",
      others: isFr ? "Non supporté (carte US uniquement)" : "Unsupported (US cards only)",
    },
  ];

  const trust = [
    { icon: Zap, value: "< 200 ms", tag: isFr ? "RÉSEAU EDGE GLOBAL" : "GLOBAL EDGE NETWORK" },
    { icon: Server, value: "99,98 %", tag: isFr ? "DISPONIBILITÉ MENSUELLE" : "MONTHLY UPTIME" },
    { icon: Lock, value: "AES-256", tag: isFr ? "CHIFFREMENT BANCAIRE" : "BANK-GRADE ENCRYPTION" },
    { icon: Smartphone, value: isFr ? "100 % natif" : "100 % native", tag: isFr ? "MOBILE MONEY & CARTES" : "MOBILE MONEY & CARDS" },
  ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow"><span className="pz-dot" />{isFr ? "SPÉCIFICATIONS & CAPACITÉS" : "CAPABILITIES & SPECS"}</span>
            <h1 className="pz-h1">
              {isFr ? <>Chaque outil a été conçu<br /><span className="pz-grad-text">pour remplacer une facture.</span></> : <>Engineered to replace<br /><span className="pz-grad-text">multiple software subscriptions.</span></>}
            </h1>
            <p className="pz-lead">
              {isFr
                ? "Découvrez en détail comment nos 4 modules répondent exactement aux besoins des créateurs, commerçants et entreprises sur le web et sur le terrain."
                : "Explore how our 4 integrated pillars eliminate fragmented tooling for merchants, educators and online brands."}
            </p>
            <div className="pz-hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/register" className="pz-btn pz-btn--primary pz-btn--lg">
                {isFr ? "Démarrer l'essai 30 jours gratuit" : "Start 30-day free trial"}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-grid pz-grid--4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <Link key={cap.title} href={cap.href} className="pz-card" style={{ textDecoration: "none" }}>
                  <span className="pz-card-icon"><Icon size={21} /></span>
                  <span className="pz-tag pz-tag--cool">{cap.tag}</span>
                  <h3 className="pz-card-title">{cap.title}</h3>
                  <p className="pz-card-text">{cap.text}</p>
                  <div className="pz-card-foot">
                    <span className="pz-link">{isFr ? "Découvrir" : "Explore"}<ArrowRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pz-section">
        <div className="pz-container pz-container--narrow">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "COMPARATIF" : "COMPARISON"}</span>
            <h2 className="pz-h2">{isFr ? "Pourquoi choisir Blipzy ?" : "Why switch to Blipzy?"}</h2>
            <p className="pz-lead">
              {isFr
                ? "Comparez la valeur d'une plateforme unifiée face aux services cloisonnés vendus en devises étrangères."
                : "Compare a unified platform versus fragmented tools priced in foreign currencies."}
            </p>
          </div>

          <div className="pz-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: "0.6rem", padding: "1rem 1.2rem", borderBottom: "1px solid var(--pz-line)", fontSize: "0.66rem", fontFamily: "ui-monospace, monospace", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--pz-ink-mute)" }}>
              <span>{isFr ? "Fonctionnalité" : "Capability"}</span>
              <span style={{ color: "var(--pz-cyan)" }}>Blipzy</span>
              <span>{isFr ? "Outils séparés" : "Separate tools"}</span>
            </div>
            {comparisonRows.map((row) => (
              <div key={row.feature} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: "0.6rem", padding: "1rem 1.2rem", borderBottom: "1px solid var(--pz-line)", alignItems: "center", fontSize: "0.82rem" }}>
                <span style={{ color: "var(--pz-ink)", fontWeight: 600 }}>{row.feature}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--pz-emerald)" }}><Check size={14} />{row.blipzy}</span>
                <span style={{ color: "var(--pz-ink-mute)", fontSize: "0.76rem" }}>{row.others}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-band">
            <div className="pz-section-head">
              <span className="pz-kicker">{isFr ? "SÉCURITÉ & FIABILITÉ" : "SECURITY & RELIABILITY"}</span>
              <h2 className="pz-h2">{isFr ? "La performance n'est pas une option." : "Performance is not optional."}</h2>
            </div>
            <div className="pz-stats">
              {trust.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.tag} className="pz-stat">
                    <span className="pz-card-icon" style={{ marginBottom: "0.7rem", width: 38, height: 38 }}><Icon size={17} /></span>
                    <div className="pz-stat-value">{item.value}</div>
                    <div className="pz-stat-label">{item.tag}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-cta">
            <h2 className="pz-h2">{isFr ? "Une plateforme. Zéro compromis." : "One platform. Zero compromise."}</h2>
            <p>
              {isFr ? "Testez toutes les fonctionnalités pendant 30 jours, sans engagement et sans carte obligatoire." : "Try every feature for 30 days, with no commitment and no card required."}
            </p>
            <div className="pz-cta-actions">
              <Link href="/register" className="pz-btn pz-btn--light pz-btn--lg">{isFr ? "Créer un compte gratuit" : "Create a free account"}<ArrowRight size={17} /></Link>
              <Link href="/pricing" className="pz-btn pz-btn--ghost pz-btn--lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.12)" }}>{isFr ? "Voir les tarifs" : "See pricing"}</Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
