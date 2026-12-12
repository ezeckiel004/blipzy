"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { AuthShell, AuthField, AuthAlert } from "@/components/public/AuthShell";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const isInvited = searchParams.get("invited") === "true";
  const workspaceName = searchParams.get("workspace") || "";
  const rawPlan = (searchParams.get("plan") || "").toLowerCase();
  const selectedPlan = ["starter", "pro", "business"].includes(rawPlan) ? rawPlan : "";

  const { register } = useAuth();
  const { language, t } = useLanguage();
  const isFr = language === "fr";

  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError(t.register.passwordMinLength);
      return;
    }

    setLoading(true);

    try {
      const res = await register(email, password, name);
      if (res.isDirectLogin) {
        router.push(selectedPlan ? `/app/billing?plan=${selectedPlan}` : "/app/dashboard");
      } else {
        router.push(
          `/verify-email?email=${encodeURIComponent(res.email)}${selectedPlan ? `&plan=${selectedPlan}` : ""}`
        );
      }
    } catch (rawError) {
      const err = asCaughtError(rawError);
      setError(err?.message || t.register.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow={isFr ? "CRÉATION DE COMPTE" : "CREATE YOUR ACCOUNT"}
      title={t.register.title}
      subtitle={t.register.subtitle}
      asideKicker={isFr ? "30 JOURS POUR TESTER" : "30 DAYS TO TRY"}
      asideTitle={
        isFr ? "Démarrez petit. Passez à l'échelle ensuite." : "Start small. Scale later."
      }
      asideText={
        isFr
          ? "Le forfait gratuit reste gratuit à vie. Les plans payants s'essaient 30 jours sans risque, sans engagement."
          : "The free plan stays free forever. Paid plans come with a 30-day risk-free trial, no commitment."
      }
      asidePoints={
        isFr
          ? [
              { title: "Sans engagement", text: "Le forfait gratuit reste gratuit à vie." },
              { title: "Mobile Money", text: "Payez par MTN, Moov, Wave, Orange ou Celtiis en F CFA." },
              { title: "Tout au même endroit", text: "Liens, QR dynamiques, fichiers et formulaires inclus." },
            ]
          : [
              { title: "No commitment", text: "The free plan stays free forever." },
              { title: "Mobile Money", text: "Pay with MTN, Moov, Wave, Orange or Celtiis in XOF." },
              { title: "Everything together", text: "Short links, dynamic QR, files and forms included." },
            ]
      }
      asideFoot={
        isFr
          ? "« Un lien, quatre signaux » : chaque action devient une mesure utile."
          : "\u201cOne link, four signals\u201d: every action becomes a useful measure."
      }
      switchText={
        <>
          {t.register.hasAccount}{" "}
          <Link
            href={
              initialEmail
                ? `/login?email=${encodeURIComponent(initialEmail)}`
                : "/login"
            }
          >
            {t.register.logIn}
          </Link>
        </>
      }
    >
      <form className="pz-auth-form" onSubmit={handleSubmit}>
        {isInvited && workspaceName && (
          <div className="pz-alert pz-alert--success" role="status">
            <Sparkles size={16} aria-hidden="true" />
            <span>
              {isFr ? "Invitation à rejoindre" : "Invitation to join"}{" "}
              <strong>{workspaceName}</strong>
            </span>
          </div>
        )}

        {selectedPlan && (
          <div className="pz-alert pz-alert--success" role="status">
            <Sparkles size={16} aria-hidden="true" />
            <span>
              {isFr
                ? `Plan sélectionné : ${selectedPlan.toUpperCase()} — 30 jours d'essai gratuit activables dès votre arrivée.`
                : `Selected plan: ${selectedPlan.toUpperCase()} — 30-day free trial ready right after signup.`}
            </span>
          </div>
        )}

        {error && <AuthAlert tone="error">{error}</AuthAlert>}

        <AuthField label={t.register.nameLabel} htmlFor="register-name">
          <input
            id="register-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.register.namePlaceholder}
            className="pz-input"
            autoComplete="name"
            required
          />
        </AuthField>

        <AuthField label={t.register.emailLabel} htmlFor="register-email">
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.register.emailPlaceholder}
            className="pz-input"
            autoComplete="email"
            required
          />
        </AuthField>

        <AuthField
          label={t.register.passwordLabel}
          htmlFor="register-password"
          hint={t.register.passwordMinLength}
        >
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="pz-input"
            autoComplete="new-password"
            minLength={8}
            required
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
              <span>{t.register.submitting}</span>
            </>
          ) : (
            <span>{t.register.submit}</span>
          )}
        </button>

        <span className="pz-field-hint pz-auth-perk">
          <CheckCircle2 size={14} aria-hidden="true" />
          {t.register.freeBenefit}
        </span>
      </form>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="pz" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
          <Loader2 className="animate-spin" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
