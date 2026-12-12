"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText, ArrowRight, QrCode, MessageCircle, ShieldCheck, HardDrive } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaSection } from "@/components/ui/CtaSection";

export default function GuidesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [selectedGuideIndex, setSelectedGuideIndex] = useState(0);

  const guides = [
    {
      id: "dynamic-qr",
      icon: QrCode,
      category: isFr ? "QR Codes" : "QR Codes",
      readTime: "4 min",
      title: isFr
        ? "Créer et modifier un QR Code Dynamique sans réimprimer vos affiches"
        : "How to Create Dynamic QR Codes You Can Update After Printing",
      summary: isFr
        ? "Apprenez à générer un QR code professionnel, personnaliser ses couleurs et mettre à jour l'URL cible à tout moment."
        : "Step-by-step walkthrough to design custom branded QR codes and update their destination anytime without reprinting physical posters.",
      steps: [
        {
          title: isFr ? "1. Choisir le type de ressource" : "1. Choose Resource Destination",
          desc: isFr
            ? "Connectez-vous à votre tableau de bord BLIPZY et cliquez sur 'Nouveau QR Code'. Sélectionnez l'URL de votre site, un PDF hébergé ou un formulaire."
            : "Log in to your BLIPZY dashboard and click 'Create QR Code'. Select your target URL, hosted PDF, or custom form.",
        },
        {
          title: isFr ? "2. Personnaliser le style & les couleurs" : "2. Customize Style & Palette",
          desc: isFr
            ? "Choisissez la forme des yeux du QR, intégrez votre logo de marque et appliquez votre palette de couleurs officielle."
            : "Pick eye shapes, embed your company logo in the center, and match your brand colors with high contrast for quick camera reads.",
        },
        {
          title: isFr ? "3. Télécharger en vectoriel SVG ou PNG" : "3. Export in Vector SVG or PNG",
          desc: isFr
            ? "Pour l'impression sur bâche ou carte de visite, téléchargez en SVG vectoriel pour garantir une netteté parfaite à n'importe quelle taille."
            : "Download the vector SVG file for physical printing banners or packaging to prevent pixelation at any scale.",
        },
        {
          title: isFr ? "4. Mettre à jour l'URL sans réimprimer" : "4. Update Destination Anytime",
          desc: isFr
            ? "Lorsque votre offre change, modifiez simplement l'URL dans le tableau de bord : le QR physique continue de fonctionner instantanément."
            : "When your campaign ends, simply update the destination URL in your dashboard. The printed QR redirects seamlessly.",
        },
      ],
    },
    {
      id: "whatsapp-marketing",
      icon: MessageCircle,
      category: isFr ? "WhatsApp Business" : "WhatsApp Business",
      readTime: "3 min",
      title: isFr
        ? "Optimiser vos ventes WhatsApp avec des liens courts de marque"
        : "Drive More WhatsApp Sales Using Branded Short Links",
      summary: isFr
        ? "Remplacez les longs liens désordonnés par des URL nettes et mémorables pour vos catalogues et promos WhatsApp."
        : "Turn cluttered links into trustworthy short URLs with click tracking for your status updates, groups, and bio.",
      steps: [
        {
          title: isFr ? "1. Raccourcir le catalogue en ligne" : "1. Shorten Your Catalog Link",
          desc: isFr
            ? "Téléversez votre catalogue PDF sur BLIPZY ou collez votre lien Google Drive/Site web et choisissez un slug personnalisé (ex: blipzy.link/votre-boutique)."
            : "Upload your lookbook or paste your store link, then set a clean custom slug (e.g., blipzy.link/your-brand).",
        },
        {
          title: isFr ? "2. Ajouter dans votre bio & messages de bienvenue" : "2. Add to Bio & Auto-Replies",
          desc: isFr
            ? "Intégrez le lien court dans la description de votre profil WhatsApp Business et dans vos messages d'accueil automatisés."
            : "Insert the clean URL in your WhatsApp Business profile description and greeting automated replies.",
        },
        {
          title: isFr ? "3. Suivre les clics par statut WhatsApp" : "3. Track Inbound Click Traffic",
          desc: isFr
            ? "Consultez dans BLIPZY l'heure exacte des pics de visites après chaque publication de vos statuts WhatsApp pour affiner vos horaires."
            : "Monitor real-time engagement in BLIPZY analytics to see which status updates generate the most shopper interest.",
        },
      ],
    },
    {
      id: "exam-mode-setup",
      icon: ShieldCheck,
      category: isFr ? "Mode Examen" : "Exam Mode",
      readTime: "5 min",
      title: isFr
        ? "Organiser un examen en ligne sécurisé avec détection de triche"
        : "Setting Up Secure Online Assessments with Anti-Cheating Focus",
      summary: isFr
        ? "Guide complet pour configurer un formulaire en Mode Examen avec verrouillage du plein écran et minuteur inviolable."
        : "A complete walkthrough to launch locked quizzes that detect tab-switching, disable copying, and enforce time limits.",
      steps: [
        {
          title: isFr ? "1. Créer le formulaire de questions" : "1. Create Your Assessment Form",
          desc: isFr
            ? "Ajoutez vos questions à choix multiples ou questions ouvertes dans le module Formulaires BLIPZY."
            : "Draft your multiple-choice questions or open prompts within the BLIPZY Forms builder.",
        },
        {
          title: isFr ? "2. Activer le Mode Examen" : "2. Enable Exam Mode",
          desc: isFr
            ? "Dans les paramètres du formulaire, cochez 'Mode Examen Sécurisé' et définissez la durée limite en minutes (ex: 45 min)."
            : "In form settings, toggle 'Proctored Exam Mode' and configure the countdown timer in minutes.",
        },
        {
          title: isFr ? "3. Verrouillage du navigateur" : "3. Student Browser Lockdown",
          desc: isFr
            ? "L'étudiant entre dans le test : son navigateur passe obligatoirement en plein écran et le clic droit est bloqué."
            : "When the student begins, the exam locks into fullscreen and prevents clipboard cut/copy actions.",
        },
        {
          title: isFr ? "4. Journal des alertes d'abandon d'onglet" : "4. Review Tab Blur Audit Logs",
          desc: isFr
            ? "Chaque tentative de changer d'onglet ou de minimiser la fenêtre est enregistrée avec l'heure exacte dans votre rapport."
            : "BLIPZY records every tab-switching event with exact timestamps for transparent grading review.",
        },
      ],
    },
    {
      id: "file-expiry",
      icon: HardDrive,
      category: isFr ? "Fichiers" : "File Sharing",
      readTime: "3 min",
      title: isFr
        ? "Partager des documents confidentiels avec mot de passe et date d'expiration"
        : "Share Sensitive Documents with Password Protection & Expiration",
      summary: isFr
        ? "Garantissez la confidentialité de vos devis, maquettes et contrats en définissant des règles de sécurité strictes."
        : "Protect proprietary proposals, financial records, and client creative deliverables with access keys.",
      steps: [
        {
          title: isFr ? "1. Glisser-déposer le document" : "1. Upload Your Asset",
          desc: isFr
            ? "Déposez n'importe quel fichier (PDF, ZIP, MP4) jusqu'à 1 Go (forfait Business) sur la plateforme BLIPZY."
            : "Drag and drop any file (PDF, ZIP, video) up to 1 GB (Business plan) into BLIPZY.",
        },
        {
          title: isFr ? "2. Définir un mot de passe d'accès" : "2. Set a Password Pin",
          desc: isFr
            ? "Activez la protection par mot de passe pour exiger un code secret avant tout téléchargement."
            : "Require recipients to enter a secure passcode before viewing or downloading the document.",
        },
        {
          title: isFr ? "3. Fixer une date d'expiration" : "3. Set Auto-Expiry Schedule",
          desc: isFr
            ? "Indiquez si le lien doit s'autodétruire après 24 heures, 7 jours ou un nombre précis de téléchargements."
            : "Set links to self-destruct after 24 hours, 7 days, or a fixed download threshold.",
        },
      ],
    },
  ];

  const currentGuide = guides[selectedGuideIndex];

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow">
              <FileText size={14} style={{ color: "var(--pz-violet)" }} />
              {isFr ? "GUIDES & TUTORIELS PRATIQUES" : "PRACTICAL GUIDES & TUTORIALS"}
            </span>
            <h1 className="pz-h1">
              {isFr ? (
                <>Maîtrisez BLIPZY<br /><span className="pz-grad-text">étape par étape.</span></>
              ) : (
                <>Master BLIPZY<br /><span className="pz-grad-text">step by step.</span></>
              )}
            </h1>
            <p className="pz-lead">
              {isFr
                ? "Guides complets et tutoriels pas à pas pour exploiter tout le potentiel de vos liens, QR codes et formulaires."
                : "Actionable, easy-to-follow guides to get the maximum performance from your sharing workflows."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-grid pz-grid--2" style={{ alignItems: "start", gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.4fr)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <span className="pz-kicker" style={{ marginBottom: "0.2rem" }}>
                {isFr ? "TUTORIELS DISPONIBLES" : "AVAILABLE GUIDES"}
              </span>
              {guides.map((g, idx) => {
                const Icon = g.icon;
                const isSelected = selectedGuideIndex === idx;
                return (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGuideIndex(idx)}
                    aria-pressed={isSelected}
                    className="pz-card"
                    style={{
                      textAlign: "left",
                      width: "100%",
                      cursor: "pointer",
                      display: "flex",
                      gap: "0.75rem",
                      alignItems: "flex-start",
                      padding: "0.9rem 1rem",
                      borderColor: isSelected ? "var(--pz-violet)" : undefined,
                      background: isSelected ? "rgba(0, 112, 243, 0.12)" : undefined,
                    }}
                  >
                    <span
                      className="pz-card-icon"
                      style={{
                        color: isSelected ? "#fff" : "var(--pz-violet)",
                        background: isSelected ? "var(--pz-violet)" : undefined,
                        margin: 0,
                        width: "34px",
                        height: "34px",
                        borderRadius: "10px",
                        flex: "none",
                      }}
                    >
                      <Icon size={16} />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span className="pz-mono pz-muted" style={{ display: "block", fontSize: "0.64rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                        {g.category} · {g.readTime}
                      </span>
                      <span style={{ display: "block", marginTop: "0.25rem", fontSize: "0.85rem", fontWeight: 650, lineHeight: 1.4 }}>
                        {g.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pz-card" style={{ padding: "clamp(1.3rem, 3vw, 2.2rem)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem", marginBottom: "0.9rem" }}>
                <span className="pz-tag pz-tag--violet">{currentGuide.category}</span>
                <span className="pz-mono pz-muted" style={{ fontSize: "0.72rem" }}>
                  {isFr ? `Lecture ${currentGuide.readTime}` : `${currentGuide.readTime} read`}
                </span>
              </div>

              <h2 className="pz-h2" style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)" }}>{currentGuide.title}</h2>
              <p className="pz-lead" style={{ marginTop: "0.7rem", fontSize: "0.94rem" }}>{currentGuide.summary}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", marginTop: "1.5rem", paddingTop: "1.3rem", borderTop: "1px solid var(--pz-line)" }}>
                {currentGuide.steps.map((st, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start" }}>
                    <span
                      className="pz-mono"
                      style={{
                        flex: "none",
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "var(--pz-violet)",
                        background: "rgba(0, 112, 243, 0.16)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 style={{ fontSize: "0.94rem", fontWeight: 700, marginBottom: "0.2rem" }}>{st.title}</h3>
                      <p className="pz-card-text" style={{ fontSize: "0.85rem" }}>{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="pz-band"
                style={{ marginTop: "1.6rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}
              >
                <div>
                  <h3 className="pz-h3" style={{ fontSize: "0.98rem" }}>
                    {isFr ? "Envie de passer à la pratique ?" : "Ready to try this in practice?"}
                  </h3>
                  <p className="pz-card-text" style={{ marginTop: "0.25rem" }}>
                    {isFr
                      ? "Ouvrez votre tableau de bord ou commencez votre essai gratuit de 30 jours."
                      : "Access your dashboard or launch a risk-free 30-day trial."}
                  </p>
                </div>
                <Link href="/register" className="pz-btn pz-btn--primary">
                  {isFr ? "Démarrer" : "Get started"}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container pz-container--narrow">
          <CtaSection
            title={isFr ? "Vous avez une question spécifique ?" : "Have a specific question?"}
            text={isFr ? "Consultez notre Centre d'aide pour explorer toutes les réponses détaillées." : "Browse our Help Center for comprehensive answers."}
            primaryLabel={isFr ? "Voir la FAQ complète" : "Browse full FAQ"}
            primaryHref="/resources/help-center"
            secondaryLabel={isFr ? "Créer un compte" : "Create an account"}
            secondaryHref="/register"
            note={isFr ? "Sans engagement · Mobile Money (XOF) & virement" : "No commitment · Mobile Money (XOF) & transfer"}
            locale={isFr ? "fr-FR" : "en-US"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
