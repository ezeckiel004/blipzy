"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { AuthShell, AuthField, AuthAlert } from "@/components/public/AuthShell";

export default function ForgotPasswordPage() {
  const { language, t } = useLanguage();
  const isFr = language === "fr";
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError(null);
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitted(true);
    } catch {
      setError(t.forgotPassword.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow={isFr ? "RÉCUPÉRATION D'ACCÈS" : "ACCOUNT RECOVERY"}
      title={t.forgotPassword.title}
      subtitle={t.forgotPassword.subtitle}
      asideKicker={isFr ? "ACCÈS SANS BLOCAGE" : "UNBLOCKED ACCESS"}
      asideTitle={
        isFr ? "Un lien sécurisé, rien de plus." : "One secure link, nothing more."
      }
      asideText={
        isFr
          ? "Nous envoyons un lien de réinitialisation valable une heure. Vos liens, QR codes et fichiers restent actifs pendant ce temps."
        : "We send a reset link valid for one hour. Your links, QR codes and files stay live in the meantime."
      }
      asidePoints={
        isFr
          ? [
              { title: "Lien temporaire", text: "Le lien expire après une heure, même s'il n'est pas utilisé." },
              { title: "Rien ne s'arrête", text: "Vos partages continuent de fonctionner pendant la récupération." },
              { title: "Support", text: "Une question ? L'équipe répond depuis le centre d'aide." },
            ]
          : [
              { title: "Temporary link", text: "The link expires after one hour, even if unused." },
              { title: "Nothing stops", text: "Your shares keep working during the recovery." },
              { title: "Support", text: "A question? The team answers from the help center." },
            ]
      }
      asideFoot={
        isFr
          ? "Vérifiez aussi le dossier courrier indésirable avant de redemander un lien."
          : "Also check your spam folder before asking for another link."
      }
      switchText={
        <Link href="/login">{t.forgotPassword.backToLogin}</Link>
      }
    >
      {error && <AuthAlert tone="error">{error}</AuthAlert>}

      {submitted ? (
        <div className="pz-auth-done">
          <span className="pz-auth-done-icon" aria-hidden="true">
            <CheckCircle2 size={26} />
          </span>
          <h2 className="pz-h3">{t.forgotPassword.successTitle}</h2>
          <p className="pz-card-text">{t.forgotPassword.successDesc(email)}</p>
          <Link
            href="/login"
            className="pz-btn pz-btn--ghost pz-btn--block"
            style={{ marginTop: "1.2rem" }}
          >
            {t.forgotPassword.backToLoginBtn}
          </Link>
        </div>
      ) : (
        <form className="pz-auth-form" onSubmit={handleSubmit}>
          <AuthField label={t.forgotPassword.emailLabel} htmlFor="forgot-email">
            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.forgotPassword.emailPlaceholder}
              className="pz-input"
              autoComplete="email"
            />
          </AuthField>

          <button
            type="submit"
            disabled={loading}
            className="pz-btn pz-btn--primary pz-btn--block"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                <span>{t.forgotPassword.submitting}</span>
              </>
            ) : (
              <span>{t.forgotPassword.submit}</span>
            )}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
