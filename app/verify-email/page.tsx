"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, RotateCw } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { AuthShell, AuthField, AuthAlert } from "@/components/public/AuthShell";

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawPlan = (searchParams.get("plan") || "").toLowerCase();
  const selectedPlan = ["starter", "pro", "business"].includes(rawPlan) ? rawPlan : "";
  const { verifyEmail, resendCode } = useAuth();
  const { language, t } = useLanguage();
  const isFr = language === "fr";

  const [email, setEmail] = useState(() => searchParams.get("email") ?? "");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanCode = code.trim().replace(/\s+/g, "");
    if (cleanCode.length !== 6) {
      setError(t.verifyEmail.codeLengthError);
      return;
    }

    setLoading(true);

    try {
      await verifyEmail(email, cleanCode);
      setSuccess(t.verifyEmail.verifySuccess);
      setTimeout(() => {
        router.push(selectedPlan ? `/app/billing?plan=${selectedPlan}` : "/app/dashboard");
      }, 1200);
    } catch (rawError) {
      const err = asCaughtError(rawError);
      setError(err?.message || t.verifyEmail.codeInvalidError);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError(t.verifyEmail.emailLabel);
      return;
    }
    setError(null);
    setSuccess(null);
    setResending(true);

    try {
      await resendCode(email);
      setSuccess(t.verifyEmail.resendSuccess);
    } catch (rawError) {
      const err = asCaughtError(rawError);
      setError(err?.message || "Error resending code");
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthShell
      eyebrow={isFr ? "VÉRIFICATION" : "VERIFICATION"}
      title={t.verifyEmail.title}
      subtitle={t.verifyEmail.subtitle(email)}
      asideKicker={isFr ? "DERNIÈRE ÉTAPE" : "LAST STEP"}
      asideTitle={
        isFr ? "Un code à six chiffres, et c'est fini." : "A six-digit code and you are done."
      }
      asideText={
        isFr
          ? "Le code confirme que l'adresse vous appartient. Il arrive en quelques secondes et reste valable quelques minutes."
        : "The code confirms the address belongs to you. It arrives in seconds and stays valid for a few minutes."
      }
      asidePoints={
        isFr
          ? [
              { title: "Accès protégé", text: "Seule une adresse vérifiée ouvre l'espace de travail." },
              { title: "Renvoi immédiat", text: "Un nouveau code peut être demandé sans quitter la page." },
              { title: "Espace prêt", text: "Après validation, vous arrivez directement sur le tableau de bord." },
            ]
          : [
              { title: "Protected access", text: "Only a verified address opens the workspace." },
              { title: "Instant resend", text: "Ask for a new code without leaving the page." },
              { title: "Workspace ready", text: "After validation you land on the dashboard." },
            ]
      }
      asideFoot={
        isFr
          ? "Le code n'est jamais affiché dans l'URL ni conservé après validation."
          : "The code is never shown in the URL and is not kept after validation."
      }
      switchText={<Link href="/login">{t.verifyEmail.backToLogin}</Link>}
    >
      <form className="pz-auth-form" onSubmit={handleVerify}>
        {error && <AuthAlert tone="error">{error}</AuthAlert>}
        {success && <AuthAlert tone="success">{success}</AuthAlert>}

        <AuthField label={t.verifyEmail.emailLabel} htmlFor="verify-email">
          <input
            id="verify-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.com"
            className="pz-input"
            autoComplete="email"
            required
          />
        </AuthField>

        <AuthField label={t.verifyEmail.codeLabel} htmlFor="verify-code">
          <input
            id="verify-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder={t.verifyEmail.codePlaceholder}
            className="pz-input pz-code-input"
            autoComplete="one-time-code"
            required
          />
        </AuthField>

        <button
          type="submit"
          disabled={loading || code.length !== 6}
          className="pz-btn pz-btn--primary pz-btn--block"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              <span>{t.verifyEmail.submitting}</span>
            </>
          ) : (
            <span>{t.verifyEmail.submit}</span>
          )}
        </button>

        <div className="pz-auth-foot">
          <span>{t.verifyEmail.noCodeReceived}</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="pz-btn pz-btn--quiet pz-auth-resend"
          >
            {resending ? (
              <>
                <RotateCw className="animate-spin" size={13} />
                <span>{t.verifyEmail.resending}</span>
              </>
            ) : (
              <span>{t.verifyEmail.resend}</span>
            )}
          </button>
        </div>
      </form>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="pz" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
          <Loader2 className="animate-spin" />
        </div>
      }
    >
      <VerifyEmailForm />
    </Suspense>
  );
}
