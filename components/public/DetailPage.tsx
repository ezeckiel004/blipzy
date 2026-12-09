"use client";

import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";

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
  return (
    <PublicShell>
      <section className="pz-hero">
        <div className="pz-container">
          <div className="pz-section-head pz-section-head--center">
            <span className="pz-eyebrow">
              <Icon size={14} style={{ color: accent }} />
              {eyebrow}
            </span>
            <h1 className="pz-h1">{title}</h1>
            <p className="pz-lead">{subtitle}</p>
            <div className="pz-hero-actions" style={{ justifyContent: "center" }}>
              <Link href={ctaHref} className="pz-btn pz-btn--primary pz-btn--lg">
                {ctaLabel}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {problem && solution && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container pz-container--narrow">
            <div className="pz-split">
              <div className="pz-card pz-card--bad">
                <span className="pz-tag pz-tag--bad">{problem.tag}</span>
                <h3 className="pz-card-title">{problem.title}</h3>
                <p className="pz-card-text">{problem.text}</p>
              </div>
              <div className="pz-card pz-card--good">
                <span className="pz-tag pz-tag--good">{solution.tag}</span>
                <h3 className="pz-card-title">{solution.title}</h3>
                <p className="pz-card-text">{solution.text}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {benefits && benefits.length > 0 && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container">
            <div className="pz-section-head pz-section-head--center">
              <span className="pz-kicker">{benefitsTitle ?? "Capabilities"}</span>
            </div>
            <div className="pz-grid pz-grid--2">
              {benefits.map((b) => (
                <div key={b.title} className="pz-card">
                  <span className="pz-card-icon" style={{ color: accent }}>
                    <CheckCircle2 size={20} />
                  </span>
                  <h3 className="pz-card-title">{b.title}</h3>
                  <p className="pz-card-text">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {useCases && useCases.length > 0 && (
        <section className="pz-section pz-section--tight">
          <div className="pz-container">
            <div className="pz-section-head pz-section-head--center">
              <span className="pz-kicker">{useCasesTitle ?? "Use cases"}</span>
            </div>
            <div className={`pz-grid ${useCases.length >= 3 ? "pz-grid--3" : "pz-grid--2"}`}>
              {useCases.map((u) => (
                <div key={u.title} className="pz-card">
                  <span className="pz-card-icon" style={{ color: accent }}>
                    <Sparkles size={19} />
                  </span>
                  <h3 className="pz-card-title">{u.title}</h3>
                  <p className="pz-card-text">{u.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {children}

      <section className="pz-section pz-section--tight">
        <div className="pz-container">
          <div className="pz-cta">
            <h2 className="pz-h2">{bottomTitle}</h2>
            <p>{bottomText}</p>
            <div className="pz-cta-actions">
              <Link href={bottomHref} className="pz-btn pz-btn--light pz-btn--lg">
                {bottomCta}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
