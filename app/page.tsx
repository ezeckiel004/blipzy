"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Link2,
  QrCode,
  FileText,
  Layers,
  Zap,
  Globe,
  Smartphone,
  Lock,
  Server,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaButton } from "@/components/ui/CtaButton";
import { CtaSection } from "@/components/ui/CtaSection";
import { AnimatedTabs } from "@/components/ui/AnimatedTabs";
import { Marquee } from "@/components/ui/Marquee";
import { PulseDivider } from "@/components/ui/PulseDivider";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { HeroRadar } from "@/components/marketing/HeroRadar";

const CHECK = ({ size = 16 }: { size?: number }) => (
  <svg className="pz-check" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
);
export default function Home() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const marquee = isFr
    ? ["LIENS COURTS", "QR DYNAMIQUES", "PARTAGE SÉCURISÉ", "FORMULAIRES", "MODE EXAMEN SURVEILLÉ", "ANALYTIQUE UNIFIÉE", "UNE SEULE PLATEFORME"]
    : ["SHORT LINKS", "DYNAMIC QR CODES", "SECURE SHARING", "ONLINE FORMS", "PROCTORED EXAM MODE", "UNIFIED ANALYTICS", "ONE UNIFIED PLATFORM"];

  const channels = [
    {
      id: "links",
      tag: isFr ? "CANAL 01" : "CHANNEL 01",
      title: isFr ? "Raccourcir un lien" : "Shorten a link",
      label: isFr ? "CANAL 01 · RACCOURCIR UN LIEN" : "CHANNEL 01 · SHORTEN A LINK",
      heading: isFr ? "Des liens courts propres et traçables en quelques secondes" : "Clean, trackable short links in seconds",
      desc: isFr
        ? "Transformez des URL encombrées en liens de marque mémorables (blipzy.link/votre-marque) avec des redirections mondiales sous 200 ms."
        : "Turn bulky URLs into memorable branded links (blipzy.link/your-brand) with sub-200ms global edge redirects.",
      raw: "https://ma-boutique.africa/promotions-ete-2026-collection-complete",
      short: "blipzy.link/soldes-ete",
      metrics: [
        [isFr ? "Clics totaux" : "Total clicks", "1 482"],
        [isFr ? "Latence moyenne" : "Avg latency", "142 ms"],
        [isFr ? "Fort débit" : "High throughput", "89,4 %"],
      ],
      href: "/products/short-links",
    },
    {
      id: "qr",
      tag: isFr ? "CANAL 02" : "CHANNEL 02",
      title: isFr ? "Générer un QR code" : "Generate a QR code",
      label: isFr ? "CANAL 02 · GÉNÉRER UN QR CODE" : "CHANNEL 02 · GENERATE A QR CODE",
      heading: isFr ? "Des QR codes dynamiques aux couleurs de votre marque" : "Dynamic QR codes in your brand colors",
      desc: isFr
        ? "Imprimez vos supports l'esprit tranquille : modifiez la destination en ligne à tout moment sans réimprimer le moindre flyer ni emballage."
        : "Print with peace of mind: update the destination URL online anytime without reprinting a single flyer or package.",
      raw: "https://ma-boutique.africa/menu-restaurant-ete",
      short: "blipzy.link/qr-menu-ete",
      metrics: [
        [isFr ? "Scans physiques" : "Physical scans", "948"],
        [isFr ? "Détection caméra" : "Camera detection", "88 ms"],
        [isFr ? "Fidélité vectorielle" : "Vector fidelity", "100 %"],
      ],
      href: "/products/qr-codes",
    },
    {
      id: "files",
      tag: isFr ? "CANAL 03" : "CHANNEL 03",
      title: isFr ? "Partager un fichier" : "Share a file",
      label: isFr ? "CANAL 03 · PARTAGER UN FICHIER" : "CHANNEL 03 · SHARE A FILE",
      heading: isFr ? "Des documents lourds protégés par code PIN et expiration" : "Large documents guarded by PIN and expiry",
      desc: isFr
        ? "Diffusez vos présentations, devis et PDF lourds sans perte de qualité. Activez un code PIN de sécurité ou un compte à rebours d'auto-destruction."
        : "Distribute decks, quotes and heavy PDFs with zero quality loss. Set mandatory PIN codes or self-destruction timers.",
      raw: isFr ? "Proposition_Commerciale_Confidentielle.pdf (18.4 Mo)" : "Confidential_Proposal.pdf (18.4 MB)",
      short: "blipzy.link/f/devis-client-98",
      metrics: [
        [isFr ? "Téléchargements" : "Downloads", "342"],
        [isFr ? "Chiffrement" : "Encryption", "AES-256"],
        [isFr ? "Contrôle d'accès" : "Access control", isFr ? "0 fuite" : "0 leak"],
      ],
      href: "/products/file-sharing",
    },
    {
      id: "forms",
      tag: isFr ? "CANAL 04" : "CHANNEL 04",
      title: isFr ? "Créer un formulaire" : "Create a form",
      label: isFr ? "CANAL 04 · CRÉER UN FORMULAIRE" : "CHANNEL 04 · CREATE A FORM",
      heading: isFr ? "Des formulaires et examens avec mode anti-triche" : "Forms and exams with anti-cheat proctoring",
      desc: isFr
        ? "Collectez inscriptions, devis et évaluations académiques. Le mode examen verrouille le plein écran et consigne les sorties d'onglet suspectes."
        : "Collect registrations, inquiries and academic exams. Proctored exam mode locks full screen and logs suspicious tab switches.",
      raw: isFr ? "Certification_Gestion_Projet_2026.form (8 questions chronométrées)" : "Project_Management_Certification.form (8 timed questions)",
      short: "blipzy.link/f/evaluation-finale",
      metrics: [
        [isFr ? "Copies soumises" : "Submitted", "142"],
        [isFr ? "Taux d'achèvement" : "Completion", "96,2 %"],
        [isFr ? "Fraude détectée" : "Fraud detected", isFr ? "0 triche" : "0 cheat"],
      ],
      href: "/products/forms",
    },
  ];

  const current = channels[active];

  const handleCopy = () => {
    navigator.clipboard?.writeText(current.short);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const capabilities = [
    {
      icon: Link2,
      accent: "var(--pz-cyan)",
      tag: "01 · < 200 MS",
      title: isFr ? "Liens courts" : "Short links",
      text: isFr ? "Origine, appareil et campagne de chaque clic, en temps réel." : "Origin, device and campaign behind every click, in real time.",
      href: "/products/short-links",
      cta: isFr ? "Explorer les liens" : "Explore links",
    },
    {
      icon: QrCode,
      accent: "var(--pz-violet)",
      tag: "02 · 100 % HD",
      title: isFr ? "QR dynamiques" : "Dynamic QR",
      text: isFr ? "Imprimez une fois, changez la destination à distance, pour toujours." : "Print once, update the destination remotely, forever.",
      href: "/products/qr-codes",
      cta: isFr ? "Explorer les QR" : "Explore QR",
    },
    {
      icon: FileText,
      accent: "var(--pz-emerald)",
      tag: isFr ? "03 · PIN + AUTO-DESTRUCTION" : "03 · PIN + AUTO-EXPIRY",
      title: isFr ? "Fichiers protégés" : "Protected files",
      text: isFr ? "Gros PDF sans compression, codes PIN et minuteurs d'expiration." : "Large uncompressed PDFs, PIN codes and expiry countdowns.",
      href: "/products/file-sharing",
      cta: isFr ? "Explorer les fichiers" : "Explore files",
    },
    {
      icon: Layers,
      accent: "var(--pz-amber)",
      tag: isFr ? "04 · ANTI-TRICHE" : "04 · ANTI-CHEAT",
      title: isFr ? "Formulaires & examens" : "Forms & exams",
      text: isFr ? "Mobile-first, export CSV (compatible Excel), mode plein écran surveillé." : "Mobile-first, Excel-ready CSV export, proctored full-screen mode.",
      href: "/products/forms",
      cta: isFr ? "Explorer les formulaires" : "Explore forms",
    },
  ];

  const trust = [
    { icon: Zap, value: "< 200 ms", tag: isFr ? "RÉSEAU EDGE GLOBAL" : "GLOBAL EDGE NETWORK", desc: isFr ? "Redirections ultra-rapides via 300+ datacenters." : "Ultra-fast redirections across 300+ edge datacenters." },
    { icon: Server, value: "99,98 %", tag: isFr ? "DISPONIBILITÉ MENSUELLE" : "MONTHLY UPTIME", desc: isFr ? "SLA garanti pour vos QR physiques et liens critiques." : "Guaranteed SLA for physical QR codes and critical links." },
    { icon: Lock, value: "AES-256", tag: isFr ? "CHIFFREMENT BANCAIRE" : "BANK-GRADE ENCRYPTION", desc: isFr ? "Chiffrement de bout en bout pour fichiers et formulaires." : "End-to-end encryption for files and form answers." },
    { icon: Smartphone, value: isFr ? "100 % natif" : "100 % native", tag: isFr ? "MOBILE MONEY (XOF)" : "MOBILE MONEY (XOF)", desc: isFr ? "Paiements en F CFA (MTN, Moov, Orange, Wave, Celtiis) et virement." : "Payments in CFA Francs (MTN, Moov, Orange, Wave, Celtiis) and transfer." },
  ];

  const steps = [
    {
      icon: Sparkles,
      title: isFr ? "Créer" : "Create",
      desc: isFr ? "Un lien, un QR code, un fichier ou un formulaire. Quatre formats, une seule interface, zéro friction." : "A link, a QR code, a file or a form. Four formats, one interface, zero friction.",
    },
    {
      icon: Globe,
      title: isFr ? "Partager" : "Share",
      desc: isFr ? "Diffusez sur WhatsApp, Instagram, SMS ou support imprimé avec des URLs propres et dignes de confiance." : "Distribute on WhatsApp, Instagram, SMS or printed media with clean, trustworthy URLs.",
    },
    {
      icon: Layers,
      title: isFr ? "Collecter" : "Collect",
      desc: isFr ? "Captez commandes, inscriptions et réponses directement dans votre espace, sans éparpiller vos données." : "Capture orders, registrations and responses directly in your workspace, without scattering data.",
    },
    {
      icon: TrendingUp,
      title: isFr ? "Mesurer" : "Measure",
      desc: isFr ? "Suivez clics, scans, téléchargements et réponses en direct pour décider vite et mieux." : "Track clicks, scans, downloads and responses live so you can decide faster and better.",
    },
  ];

  const plans = [
    { name: isFr ? "Gratuit" : "Free", price: "0 F CFA", period: isFr ? "pour toujours" : "forever", features: isFr ? ["10 liens courts", "10 QR dynamiques", "5 fichiers (25 Mo)", "1 formulaire actif"] : ["10 short links", "10 dynamic QR", "5 files (25 MB)", "1 active form"], href: "/register?plan=free", featured: false },
    { name: "Starter", price: "2 500 F CFA", period: isFr ? "/ mois" : "/ month", features: isFr ? ["100 liens courts", "100 QR dynamiques", "50 fichiers (100 Mo)", "5 formulaires + branding"] : ["100 short links", "100 dynamic QR", "50 files (100 MB)", "5 forms + branding"], href: "/register?plan=starter", featured: true, badge: isFr ? "Le plus populaire" : "Most popular" },
    { name: "Pro", price: "7 500 F CFA", period: isFr ? "/ mois" : "/ month", features: isFr ? ["Liens & QR illimités", "200 fichiers (500 Mo)", "Mode Examen anti-triche", "Assistant Blipzy AI"] : ["Unlimited links & QR", "200 files (500 MB)", "Anti-cheat Exam Mode", "Blipzy AI Assistant"], href: "/register?plan=pro", featured: false },
    { name: "Business", price: "22 000 F CFA", period: isFr ? "/ mois" : "/ month", features: isFr ? ["Tout illimité (1 Go / fichier)", "3 membres d'équipe", "Historique illimité", "Domaine personnalisé + VIP"] : ["Everything unlimited (1 GB/file)", "3 team seats", "Unlimited history", "Custom domain + VIP"], href: "/register?plan=business", featured: false },
  ];

  return (
    <PublicShell>
      {/* HERO */}
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-hero-grid">
            <div className="pz-hero-copy">
              <motion.span
                className="pz-eyebrow pz-reveal"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="pz-dot" />
                {isFr ? "UN LIEN · QUATRE SIGNAUX" : "ONE LINK · FOUR SIGNALS"}
              </motion.span>

              <h1 className="pz-hero-title">
                <span className="pz-line">
                  <motion.span
                    className="pz-reveal"
                    initial={reduceMotion ? false : { y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                  >
                    {isFr ? "Chaque clic" : "Every click"}
                  </motion.span>
                </span>
                <span className="pz-line">
                  <motion.span
                    className="pz-reveal"
                    initial={reduceMotion ? false : { y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
                  >
                    {isFr ? "est un " : "is a "}
                    <em>{isFr ? "signal." : "signal."}</em>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                className="pz-lead pz-reveal"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
              >
                {isFr
                  ? "Liens courts, QR dynamiques, fichiers protégés et formulaires : un seul radar pour créer, partager, collecter et voir exactement qui répond, où et quand."
                  : "Short links, dynamic QR codes, protected files and forms: a single radar to create, share, collect and see exactly who answers, where and when."}
              </motion.p>

              <motion.div
                className="pz-hero-actions pz-reveal"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.36 }}
              >
                <CtaButton href="/register" variant="primary" size="lg" arrow>
                  {isFr ? "Allumer mon radar" : "Power up my radar"}
                </CtaButton>
                <CtaButton href="#vitrine" variant="secondary" size="lg">
                  {isFr ? "Voir la démo" : "Watch demo"}
                </CtaButton>
              </motion.div>

              <motion.p
                className="pz-hero-note pz-reveal"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.46 }}
              >
                {isFr ? "30 jours d'essai · Mobile Money (XOF) & virement · Sans engagement" : "30-day trial · Mobile Money (XOF) & transfer · No commitment"}
              </motion.p>

              <motion.div
                className="pz-hero-badges pz-reveal"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.52 }}
              >
                <span className="pz-chip"><span className="pz-swatch" style={{ background: "var(--pz-cyan)" }} />{isFr ? "Liens" : "Links"}</span>
                <span className="pz-chip"><span className="pz-swatch" style={{ background: "var(--pz-violet)" }} />{isFr ? "QR dynamiques" : "Dynamic QR"}</span>
                <span className="pz-chip"><span className="pz-swatch" style={{ background: "var(--pz-emerald)" }} />{isFr ? "Fichiers" : "Files"}</span>
                <span className="pz-chip"><span className="pz-swatch" style={{ background: "var(--pz-amber)" }} />{isFr ? "Formulaires" : "Forms"}</span>
              </motion.div>
            </div>

            <HeroRadar
              blips={[
                { label: isFr ? "LIENS · 3 892 clics" : "LINKS · 3,892 clicks", position: 1 },
                { label: isFr ? "QR · scan Cotonou" : "QR · Cotonou scan", position: 2 },
                { label: isFr ? "FICHIER · PIN actif" : "FILE · PIN active", position: 3 },
                { label: isFr ? "FORMS · 142 réponses" : "FORMS · 142 responses", position: 4 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee items={marquee} />

      {/* SHOWCASE */}
      <section className="pz-section" id="vitrine">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "VITRINE INTERACTIVE · 4 CANAUX" : "INTERACTIVE SHOWCASE · 4 CHANNELS"}</span>
            <h2 className="pz-h2">
              {isFr ? <>Pilotez chaque signal. <span className="pz-grad-text">En direct.</span></> : <>Steer every signal. <span className="pz-grad-text">Live.</span></>}
            </h2>
            <p className="pz-lead">
              {isFr
                ? "Passez d'un canal à l'autre pour voir comment Blipzy simplifie la création, la distribution, la collecte et la conversion."
                : "Switch between channels to see how Blipzy streamlines creation, distribution, collection and conversion."}
            </p>
          </div>

          <AnimatedTabs
            ariaLabel={isFr ? "Canaux du produit" : "Product channels"}
            tabs={channels.map((ch) => ({ id: ch.id, label: ch.title, hint: ch.tag }))}
            value={current.id}
            onChange={(id) => setActive(channels.findIndex((ch) => ch.id === id))}
          />

          <div className="pz-showcase">
            <div>
              <span className="pz-kicker">{current.label}</span>
              <h3 className="pz-h3" style={{ marginTop: "1rem" }}>{current.heading}</h3>
              <p className="pz-lead" style={{ marginTop: "0.8rem", fontSize: "0.95rem" }}>{current.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.3rem" }}>
                <CtaButton href={current.href} variant="primary" arrow>
                  {isFr ? "Explorer la fonction" : "Explore feature"}
                </CtaButton>
                <button type="button" className="pz-btn pz-btn--ghost" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le lien" : "Copy link")}
                </button>
              </div>
            </div>

            <div className="pz-console">
              <div className="pz-console-bar">
                <i /><i /><i />
                <b>{isFr ? "EN DIRECT" : "LIVE"}</b>
              </div>
              <div className="pz-console-label">{isFr ? "URL d'origine" : "Original URL"}</div>
              <div className="pz-console-input"><code>{current.raw}</code></div>
              <div className="pz-console-label" style={{ marginTop: "0.8rem" }}>{isFr ? "Lien court généré" : "Generated short link"}</div>
              <div className="pz-console-input">
                <code>{current.short}</code>
                <button type="button" onClick={handleCopy}>{copied ? (isFr ? "Copié" : "Copied") : (isFr ? "Copier" : "Copy")}</button>
              </div>
              <div className="pz-console-metrics">
                {current.metrics.map(([label, value]) => (
                  <div key={label}><span>{label}</span><strong>{value}</strong></div>
                ))}
              </div>
              <svg className="pz-console-wave" viewBox="0 0 500 44" preserveAspectRatio="none">
                <path d="M0,22 Q25,22 40,13 T80,31 T120,22 T150,7 T180,37 T210,22 T240,11 T280,33 T320,22 T360,15 T400,29 T440,22 T500,22" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <div className="pz-container"><PulseDivider /></div>

      {/* CAPABILITIES BENTO */}
      <section className="pz-section" id="moteurs">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "4 MOTEURS · 1 ÉCOSYSTÈME" : "4 ENGINES · 1 ECOSYSTEM"}</span>
            <h2 className="pz-h2">
              {isFr ? <>Quatre moteurs. <span className="pz-grad-text">Une seule onde.</span></> : <>Four engines. <span className="pz-grad-text">One single wave.</span></>}
            </h2>
            <p className="pz-lead">
              {isFr
                ? "Une profondeur spécialisée pour ne plus payer quatre abonnements : raccourcissement de liens, QR, diffusion de fichiers et collecte de formulaires."
                : "Specialized depth so you never pay for four subscriptions again: link shortening, QR codes, file distribution, and form collection."}
            </p>
          </div>

          <div className="pz-grid pz-grid--4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <SpotlightCard key={cap.title} href={cap.href}>
                  <span className="pz-card-icon" style={{ color: cap.accent }}><Icon size={21} /></span>
                  <span className="pz-tag pz-tag--cool">{cap.tag}</span>
                  <h3 className="pz-card-title">{cap.title}</h3>
                  <p className="pz-card-text">{cap.text}</p>
                  <div className="pz-card-foot">
                    <span className="pz-link">{cap.cta}<ArrowUpRight size={14} /></span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-band">
            <div className="pz-section-head">
              <span className="pz-kicker">{isFr ? "SÉCURITÉ & FIABILITÉ ENTREPRISE" : "ENTERPRISE SECURITY & RELIABILITY"}</span>
              <h2 className="pz-h2">
                {isFr ? "Conçu pour la vitesse, la sécurité et la disponibilité." : "Engineered for speed, security and high availability."}
              </h2>
              <p className="pz-lead">
                {isFr
                  ? "Que vous imprimiez 10 000 QR codes sur des emballages ou partagiez un contrat confidentiel, Blipzy garantit une disponibilité sans faille et une protection absolue de vos données."
                  : "Whether printing 10,000 QR codes on packaging or sharing confidential contracts, Blipzy ensures relentless performance and uncompromised privacy."}
              </p>
            </div>

            <SectionReveal>
              <div className="pz-stats">
                {trust.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.tag} className="pz-stat">
                      <span className="pz-card-icon" style={{ marginBottom: "0.7rem", width: 38, height: 38 }}><Icon size={17} /></span>
                      <div className="pz-stat-value">{item.value}</div>
                      <div className="pz-stat-label">{item.tag}</div>
                      <p className="pz-stat-desc">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* WHY / COMPARISON */}
      <section className="pz-section">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "LA FIN DES ABONNEMENTS ÉPARS" : "THE END OF SCATTERED SUBSCRIPTIONS"}</span>
            <h2 className="pz-h2">
              {isFr ? <>Un abonnement. <span className="pz-grad-text">Quatre outils.</span></> : <>One subscription. <span className="pz-grad-text">Four tools.</span></>}
            </h2>
            <p className="pz-lead">
              {isFr
                ? "Remplacez Bitly, QR Tiger, WeTransfer et Typeform par une plateforme unique, pensée pour les réalités locales et facturée en F CFA."
                : "Replace Bitly, QR Tiger, WeTransfer and Typeform with one platform built for local realities and billed in CFA Francs."}
            </p>
          </div>

          <div className="pz-grid pz-grid--2">
            <div className="pz-card pz-card--bad">
              <span className="pz-tag pz-tag--bad">{isFr ? "AVANT BLIPZY" : "BEFORE BLIPZY"}</span>
              <h3 className="pz-card-title">{isFr ? "Quatre factures, quatre tableaux de bord" : "Four bills, four dashboards"}</h3>
              <ul className="pz-list">
                <li><CHECK />{isFr ? "35 $/mois pour les liens courts" : "$35/mo for short links"}</li>
                <li><CHECK />{isFr ? "15 $/mois pour les QR codes" : "$15/mo for QR codes"}</li>
                <li><CHECK />{isFr ? "12 $/mois pour les fichiers" : "$12/mo for file transfer"}</li>
                <li><CHECK />{isFr ? "29 $/mois pour les formulaires" : "$29/mo for forms"}</li>
              </ul>
              <div className="pz-card-foot">
                <span className="pz-muted">{isFr ? "≈ 91 $ / mois, hors frais de change" : "≈ $91 / month, before FX fees"}</span>
              </div>
            </div>

            <div className="pz-card pz-card--good">
              <span className="pz-tag pz-tag--good">{isFr ? "AVEC BLIPZY" : "WITH BLIPZY"}</span>
              <h3 className="pz-card-title">{isFr ? "Une plateforme, une facture, un radar" : "One platform, one bill, one radar"}</h3>
              <ul className="pz-list">
                <li><CHECK />{isFr ? "Liens courts illimités" : "Unlimited short links"}</li>
                <li><CHECK />{isFr ? "QR codes dynamiques illimités" : "Unlimited dynamic QR codes"}</li>
                <li><CHECK />{isFr ? "Fichiers jusqu'à 1 Go" : "Files up to 1 GB"}</li>
                <li><CHECK />{isFr ? "Formulaires + Mode Examen" : "Forms + Exam Mode"}</li>
              </ul>
              <div className="pz-card-foot">
                <span className="pz-muted">{isFr ? "À partir de 2 500 F CFA / mois" : "From 2,500 F CFA / month"}</span>
                <Link href="/pricing" className="pz-link">{isFr ? "Voir les tarifs" : "See pricing"}<ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="pz-section">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "LE FLUX BLIPZY" : "THE BLIPZY FLOW"}</span>
            <h2 className="pz-h2">
              {isFr ? <>Créer. Partager. Collecter. <span className="pz-grad-text">Mesurer.</span></> : <>Create. Share. Collect. <span className="pz-grad-text">Measure.</span></>}
            </h2>
          </div>

          <div className="pz-steps">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="pz-step">
                  <span className="pz-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pz-card-icon" style={{ marginBottom: "0.8rem", width: 40, height: 40 }}><Icon size={18} /></span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="pz-section">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-kicker">{isFr ? "TARIFS CLAIRS & PRÉVISIBLES" : "TRANSPARENT & PREDICTABLE PRICING"}</span>
            <h2 className="pz-h2">{isFr ? "Choisissez votre rythme." : "Choose your pace."}</h2>
            <p className="pz-lead">
              {isFr ? "30 jours d'essai gratuit sur tous les plans payants. Mobile Money (MTN, Moov, Orange, Wave, Celtiis) ou virement, sans engagement." : "30-day free trial on all paid plans. Mobile Money (MTN, Moov, Orange, Wave, Celtiis) or bank transfer, no commitment."}
            </p>
          </div>

          <div className="pz-plans">
            {plans.map((plan) => (
              <div key={plan.name} className={`pz-plan ${plan.featured ? "pz-plan--featured" : ""}`}>
                {plan.badge && <span className="pz-plan-badge">{plan.badge}</span>}
                <div>
                  <div className="pz-plan-name">{plan.name}</div>
                  <div className="pz-plan-price">{plan.price}<span className="pz-plan-period">{plan.period}</span></div>
                </div>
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

      {/* CTA */}
      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={isFr ? "Prêt à transformer chaque clic en opportunité ?" : "Ready to turn every click into opportunity?"}
            text={
              isFr
                ? "Rejoignez les commerçants, agences, créateurs et écoles qui partagent plus intelligemment avec Blipzy."
                : "Join the merchants, agencies, creators and schools sharing smarter with Blipzy."
            }
            primaryLabel={isFr ? "Créer mon compte gratuit" : "Create my free account"}
            primaryHref="/register"
            secondaryLabel={isFr ? "Comparer les plans" : "Compare plans"}
            secondaryHref="/pricing"
            note={isFr ? "30 jours d'essai · Mobile Money & carte bancaire · Sans engagement" : "30-day trial · Mobile Money & credit card · No commitment"}
            proof={{
              value: 99.98,
              suffix: " %",
              decimals: 2,
              label: isFr ? "disponibilité mensuelle" : "monthly uptime",
            }}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
