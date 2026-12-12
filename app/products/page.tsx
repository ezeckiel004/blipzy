"use client";

import React from "react";
import {
  Link2,
  QrCode,
  FileText,
  Layers,
  ShieldCheck,
  ArrowRight,
  Zap,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaSection } from "@/components/ui/CtaSection";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export default function ProductsOverviewPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const products = [
    {
      id: "short-links",
      title: isFr ? "Liens courts de marque" : "Branded Short Links",
      tagline: isFr ? "Créez des liens personnalisés, mémorables et traçables." : "Create custom, trackable and high-trust short links.",
      href: "/products/short-links",
      icon: Link2,
      badge: isFr ? "Module #1" : "Feature #1",
      accent: "var(--pz-cyan)",
      highlights: isFr
        ? ["Redirection haute vitesse < 200 ms", "Paramètres UTM et balisage de campagne", "Statistiques d'engagement (pays, OS, référents)"]
        : ["High-speed < 200ms redirection", "UTM parameters & campaign tracking", "Engagement stats (geos, OS, referrers)"],
    },
    {
      id: "qr-codes",
      title: isFr ? "Codes QR dynamiques" : "Dynamic QR Codes",
      tagline: isFr ? "Codes QR éditables à distance et prêts pour l'impression." : "Remotely editable QR codes ready for physical print.",
      href: "/products/qr-codes",
      icon: QrCode,
      badge: isFr ? "Module #2" : "Feature #2",
      accent: "var(--pz-violet)",
      highlights: isFr
        ? ["Modifiez l'URL sans réimprimer le support", "Export vectoriel SVG & PNG haute résolution", "Idéal pour tables, menus, emballages et badges"]
        : ["Update URL anytime without reprinting", "High-resolution vector SVG & PNG export", "Ideal for tables, menus, packaging & flyers"],
    },
    {
      id: "file-sharing",
      title: isFr ? "Partage de fichiers sécurisé" : "Secure File Sharing",
      tagline: isFr ? "Distribuez vos catalogues et documents sans compression WhatsApp." : "Deliver lossless documents without messaging compression.",
      href: "/products/file-sharing",
      icon: FileText,
      badge: isFr ? "Module #3" : "Feature #3",
      accent: "var(--pz-emerald)",
      highlights: isFr
        ? ["Hébergement ultra-rapide Cloudflare R2", "Protection par mot de passe et expiration", "Page de téléchargement sans publicité"]
        : ["Fast Cloudflare R2 cloud storage", "Password lock & automatic expiration", "Clean, ad-free download destination"],
    },
    {
      id: "forms",
      title: isFr ? "Formulaires & Enquêtes" : "Smart Online Forms",
      tagline: isFr ? "Collectez des informations, commandes et leads en quelques clics." : "Collect information, orders and survey responses in one place.",
      href: "/products/forms",
      icon: Layers,
      badge: isFr ? "Module #4" : "Feature #4",
      accent: "var(--pz-amber)",
      highlights: isFr
        ? ["Formulaires fluides 100 % mobile", "Prise de commandes WhatsApp personnalisée", "Export instantané en CSV (compatible Excel)"]
        : ["Mobile-first responsive submission", "WhatsApp order workflows with custom fields", "Instant Excel-ready CSV exports"],
    },
    {
      id: "exam-mode",
      title: isFr ? "Mode Examen anti-triche" : "Anti-Cheat Exam Mode",
      tagline: isFr ? "Surveillance certifiée des évaluations et tests en ligne." : "Certified proctoring and assessment integrity.",
      href: "/products/exam-mode",
      icon: ShieldCheck,
      badge: isFr ? "Pro & Business" : "Pro & Business",
      accent: "var(--pz-rose)",
      highlights: isFr
        ? ["Détection des changements d'onglets", "Blocage du copier-coller et clic droit", "Journal d'audit téléchargeable"]
        : ["Tab-switch and window-blur tracking", "Copy-paste and context-menu prevention", "Auditable violation logs & auto-submit"],
    },
  ];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow"><span className="pz-dot" />{isFr ? "ÉCOSYSTÈME COMPLET" : "COMPLETE PRODUCT SUITE"}</span>
            <h1 className="pz-h1">{isFr ? <>Tout ce dont vous avez besoin.<br /><span className="pz-grad-text">En un seul endroit.</span></> : <>Everything you need.<br /><span className="pz-grad-text">All in one place.</span></>}</h1>
            <p className="pz-lead">
              {isFr
                ? "Découvrez les outils qui rendent la création, le partage et la collecte plus simples, plus rapides et plus professionnels."
                : "Discover the tools that make creating, sharing and collecting easier, faster and more trustworthy."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-grid pz-grid--3">
            {products.map((prod) => {
              const Icon = prod.icon;
              return (
                <SpotlightCard key={prod.id} href={prod.href}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem" }}>
                    <span className="pz-card-icon" style={{ color: prod.accent }}><Icon size={21} /></span>
                    <span className="pz-tag pz-tag--cool">{prod.badge}</span>
                  </div>
                  <h2 className="pz-card-title">{prod.title}</h2>
                  <p className="pz-card-text">{prod.tagline}</p>
                  <ul className="pz-list" style={{ paddingTop: "0.6rem", borderTop: "1px solid var(--pz-line)" }}>
                    {prod.highlights.map((h) => (
                      <li key={h}><Zap size={14} style={{ color: prod.accent, flex: "none", marginTop: "0.15rem" }} />{h}</li>
                    ))}
                  </ul>
                  <div className="pz-card-foot">
                    <span className="pz-link">{isFr ? "Découvrir la page dédiée" : "Explore dedicated page"}<ArrowRight size={14} /></span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={isFr ? "Un seul compte pour tout débloquer." : "One account to unlock it all."}
            text={isFr ? "Commencez gratuitement avec 10 liens, 10 QR codes, 5 fichiers et 1 formulaire actif." : "Start free with 10 links, 10 QR codes, 5 files and 1 active form."}
            primaryLabel={isFr ? "Créer un compte gratuit" : "Create a free account"}
            primaryHref="/register"
            secondaryLabel={isFr ? "Voir les tarifs" : "See pricing"}
            secondaryHref="/pricing"
            note={isFr ? "Sans engagement · Paiement Mobile Money (XOF)" : "No commitment · Mobile Money (XOF)"}
            proof={{ value: 99.98, suffix: " %", decimals: 2, label: isFr ? "disponibilité mensuelle" : "monthly uptime" }}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
