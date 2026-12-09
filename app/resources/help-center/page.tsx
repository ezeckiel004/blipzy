"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, Search, ChevronDown, MessageSquare, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";

export default function HelpCenterPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow">
              <HelpCircle size={14} style={{ color: "var(--pz-cyan)" }} />
              {isFr ? "CENTRE D'AIDE & FAQ" : "HELP CENTER & FAQ"}
            </span>
            <h1 className="pz-h1">
              {isFr ? (
                <>Comment pouvons-nous<br /><span className="pz-grad-text">vous aider ?</span></>
              ) : (
                <>How can we<br /><span className="pz-grad-text">help you?</span></>
              )}
            </h1>
            <p className="pz-lead">
              {isFr
                ? "Recherchez une réponse ou parcourez les questions les plus fréquentes."
                : "Search our knowledge base or browse frequently asked questions."}
            </p>
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container pz-container--narrow">
          <div style={{ position: "relative", maxWidth: "36rem", marginInline: "auto" }}>
            <Search
              size={17}
              style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--pz-ink-mute)" }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isFr ? "Rechercher une question (ex: Wave, QR code, SVG...)" : "Search a question (e.g., Mobile Money, dynamic QR, files...)"}
              className="pz-input"
              style={{ paddingLeft: "2.6rem" }}
            />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.45rem", marginTop: "1.2rem" }}>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={active}
                  className="pz-chip"
                  style={{
                    cursor: "pointer",
                    borderColor: active ? "var(--pz-indigo)" : undefined,
                    background: active ? "linear-gradient(135deg, var(--pz-indigo), var(--pz-violet))" : undefined,
                    color: active ? "#fff" : undefined,
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="pz-faq" style={{ marginTop: "1.6rem" }}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item) => {
                const key = faqs.indexOf(item);
                const isOpen = openIndex === key;
                return (
                  <div key={item.q} className="pz-card" style={{ padding: 0 }}>
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        padding: "1.05rem 1.2rem",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        color: "inherit",
                        fontFamily: "inherit",
                        fontSize: "0.95rem",
                        fontWeight: 650,
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          flex: "none",
                          color: "var(--pz-cyan)",
                          transform: isOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                    {isOpen && (
                      <p style={{ padding: "0 1.2rem 1.2rem", fontSize: "0.88rem", lineHeight: 1.7, color: "var(--pz-ink-soft)" }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="pz-card" style={{ textAlign: "center", padding: "2.4rem 1.4rem" }}>
                <p className="pz-card-text">
                  {isFr ? "Aucune réponse trouvée pour cette recherche." : "No matching questions found."}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="pz-section pz-section--tight">
        <div className="pz-container pz-container--narrow">
          <div className="pz-cta">
            <MessageSquare size={26} style={{ color: "rgba(255,255,255,0.9)", marginBottom: "0.6rem" }} />
            <h2 className="pz-h2">{isFr ? "Vous n'avez pas trouvé votre réponse ?" : "Still need help?"}</h2>
            <p>
              {isFr
                ? "Notre équipe technique et support répond rapidement par email et WhatsApp pour vous débloquer."
                : "Our dedicated support team will help you with integrations, billing questions or onboarding."}
            </p>
            <div className="pz-cta-actions">
              <a href="mailto:support@blipzy.com" className="pz-btn pz-btn--light pz-btn--lg">
                {isFr ? "Contacter le support" : "Contact support"}
                <ArrowRight size={17} />
              </a>
              <Link href="/resources/guides" className="pz-btn pz-btn--ghost pz-btn--lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
                {isFr ? "Lire les guides" : "Read the guides"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
