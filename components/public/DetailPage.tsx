"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { useLanguage } from "@/lib/LanguageContext";
import { CtaButton } from "@/components/ui/CtaButton";
import { CtaSection } from "@/components/ui/CtaSection";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export interface DetailItem {
  title: string;
  desc: string;
}

export interface DetailPageProps {
  eyebrow: string;
  icon: LucideIcon;
  title: React.ReactNode;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  accent?: string;
  problem?: { tag: string; title: string; text: string };
  solution?: { tag: string; title: string; text: string };
  benefits?: DetailItem[];
  benefitsTitle?: string;
  useCases?: DetailItem[];
  useCasesTitle?: string;
  children?: React.ReactNode;
  bottomTitle: string;
  bottomText: string;
  bottomCta: string;
  bottomHref?: string;
}

export function DetailPage({
  eyebrow,
  icon: Icon,
  title,
  subtitle,
  ctaLabel,
  ctaHref = "/register",
  accent = "var(--pz-cyan)",
  problem,
  solution,
  benefits,
  benefitsTitle,
  useCases,
  useCasesTitle,
  children,
  bottomTitle,
  bottomText,
  bottomCta,
  bottomHref = "/register",
}: DetailPageProps) {
  const { language } = useLanguage();
  const isFr = language === "fr";

  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <SectionReveal>
            <div className="pz-section-head pz-section-head--center">
              <span className="pz-eyebrow">
                <Icon size={14} style={{ color: accent }} />
                {eyebrow}
              </span>
              <h1 className="pz-h1">{title}</h1>
              <p className="pz-lead">{subtitle}</p>
              <div
                className="pz-hero-actions"
                style={{ justifyContent: "center" }}
              >
                <CtaButton href={ctaHref} variant="primary" size="lg" arrow>
                  {ctaLabel}
                </CtaButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {problem && solution && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container pz-container--narrow">
            <SectionReveal>
              <div className="pz-split">
                <SpotlightCard className="pz-card--bad">
                  <span className="pz-tag pz-tag--bad">{problem.tag}</span>
                  <h3 className="pz-card-title">{problem.title}</h3>
                  <p className="pz-card-text">{problem.text}</p>
                </SpotlightCard>
                <SpotlightCard className="pz-card--good">
                  <span className="pz-tag pz-tag--good">{solution.tag}</span>
                  <h3 className="pz-card-title">{solution.title}</h3>
                  <p className="pz-card-text">{solution.text}</p>
                </SpotlightCard>
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      {benefits && benefits.length > 0 && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container">
            <div className="pz-section-head pz-section-head--center">
              <span className="pz-kicker">{benefitsTitle ?? "Capabilities"}</span>
            </div>
            <SectionReveal>
              <div className="pz-grid pz-grid--2">
                {benefits.map((b) => (
                  <SpotlightCard key={b.title}>
                    <span className="pz-card-icon" style={{ color: accent }}>
                      <CheckCircle2 size={20} />
                    </span>
                    <h3 className="pz-card-title">{b.title}</h3>
                    <p className="pz-card-text">{b.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      {useCases && useCases.length > 0 && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container">
            <div className="pz-section-head pz-section-head--center">
              <span className="pz-kicker">{useCasesTitle ?? "Use cases"}</span>
            </div>
            <SectionReveal>
              <div
                className={`pz-grid ${useCases.length >= 3 ? "pz-grid--3" : "pz-grid--2"}`}
              >
                {useCases.map((u) => (
                  <SpotlightCard key={u.title}>
                    <span className="pz-card-icon" style={{ color: accent }}>
                      <Sparkles size={19} />
                    </span>
                    <h3 className="pz-card-title">{u.title}</h3>
                    <p className="pz-card-text">{u.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      {children}

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <CtaSection
            title={bottomTitle}
            text={bottomText}
            primaryLabel={bottomCta}
            primaryHref={bottomHref}
            secondaryLabel={isFr ? "Voir les tarifs" : "See pricing"}
            secondaryHref="/pricing"
            note={
              isFr
                ? "30 jours d'essai · Mobile Money (XOF) & virement · Sans engagement"
                : "30-day trial · Mobile Money (XOF) & transfer · No commitment"
            }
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
