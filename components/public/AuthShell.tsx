"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { BlipzyLogo } from "@/components/marketing/BlipzyLogo";

export interface AuthPoint {
  title: string;
  text: string;
}

export interface AuthShellProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  switchText?: React.ReactNode;
  asideKicker: string;
  asideTitle: string;
  asideText: string;
  asidePoints: AuthPoint[];
  asideFoot?: string;
}

/**
 * Shared frame for the login, register, password and email-verification pages.
 * It reuses the public shell (sticky navbar, aurora, footer, scroll reveals) so
 * the auth pages speak the same visual language as the marketing pages.
 */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  switchText,
  asideKicker,
  asideTitle,
  asideText,
  asidePoints,
  asideFoot,
}: AuthShellProps) {
  return (
    <PublicShell>
      <section className="pz-section pz-auth">
        <div className="pz-container pz-auth-grid">
          <div className="pz-auth-card">
            <div className="pz-auth-head">
              <BlipzyLogo size="md" withLink={false} />
              <span className="pz-eyebrow">
                <span className="pz-dot" />
                {eyebrow}
              </span>
              <h1 className="pz-h2">{title}</h1>
              {subtitle && <p className="pz-lead pz-auth-lead">{subtitle}</p>}
            </div>

            {children}

            {switchText && <p className="pz-auth-switch">{switchText}</p>}
          </div>

          <aside className="pz-auth-aside">
            <span className="pz-kicker">{asideKicker}</span>
            <h2 className="pz-h3">{asideTitle}</h2>
            <p className="pz-card-text pz-auth-aside-text">{asideText}</p>

            <div className="pz-auth-points">
              {asidePoints.map((point) => (
                <div className="pz-auth-point" key={point.title}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    <strong>{point.title}</strong> — {point.text}
                  </span>
                </div>
              ))}
            </div>

            {asideFoot && <p className="pz-auth-quote">{asideFoot}</p>}
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}

export function AuthField({
  label,
  htmlFor,
  hint,
  action,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="pz-field">
      <div className="pz-field-label">
        <label htmlFor={htmlFor}>{label}</label>
        {action}
      </div>
      {children}
      {hint && <span className="pz-field-hint">{hint}</span>}
    </div>
  );
}

export function AuthAlert({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`pz-alert pz-alert--${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <span>{children}</span>
    </div>
  );
}
