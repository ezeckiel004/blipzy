"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { AuthShell, AuthField, AuthAlert } from "@/components/public/AuthShell";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";

  const { login } = useAuth();
  const { language, t } = useLanguage();
  const isFr = language === "fr";

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      router.push("/app/dashboard");
    } catch (rawError) {
      const err = asCaughtError(rawError);
      if (err?.requiresVerification) {
        router.push(`/verify-email?email=${encodeURIComponent(err.email || email)}`);
        return;
      }
      setError(err?.message || t.login.invalidCredentials);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow={isFr ? "ESPACE SÉCURISÉ" : "SECURE WORKSPACE"}
      title={t.login.title}
      subtitle={
        isFr
          ? "Reprenez la main sur vos liens, vos QR codes, vos fichiers et vos formulaires."
          : "Take control of your links, QR codes, files and forms again."
      }
      asideKicker={isFr ? "LE RADAR BLIPZY" : "THE BLIPZY RADAR"}
      asideTitle={
        isFr ? "Tout votre signal, au même endroit." : "All your signal, in one place."
      }
      asideText={
        isFr
          ? "Une seule connexion pour suivre les clics, les scans, les téléchargements et les réponses collectées."
          : "One sign-in to follow clicks, scans, downloads and the responses you collect."
      }
      asidePoints={
        isFr
          ? [
              { title: "Vue unique", text: "Liens, QR, fichiers et formulaires dans un tableau de bord." },
              { title: "Mesure en direct", text: "Les statistiques se mettent à jour sans recharger la page." },
              { title: "Sessions protégées", text: "Chaque appareil est vérifié avant l'accès à l'espace." },
            ]
          : [
              { title: "One view", text: "Links, QR codes, files and forms in a single dashboard." },
              { title: "Live measurement", text: "Statistics refresh without reloading the page." },
              { title: "Protected sessions", text: "Each device is checked before it reaches your workspace." },
            ]
      }
      asideFoot={
        isFr
          ? "99,98 % de disponibilité mensuelle · Données chiffrées en transit"
          : "99.98% monthly uptime · Data encrypted in transit"
      }
      switchText={
        <>
          {t.login.noAccount}{" "}
          <Link
            href={
              initialEmail
                ? `/register?email=${encodeURIComponent(initialEmail)}`
                : "/register"
            }
          >
            {t.login.signUpFree}
          </Link>
        </>
      }
    >
      <form className="pz-auth-form" onSubmit={handleSubmit}>
        {error && <AuthAlert tone="error">{error}</AuthAlert>}

        <AuthField label={t.login.emailLabel} htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.login.emailPlaceholder}
            className="pz-input"
            autoComplete="email"
            required
          />
        </AuthField>

        <AuthField
          label={t.login.passwordLabel}
          htmlFor="login-password"
          action={<Link href="/forgot-password">{t.login.forgotPassword}</Link>}
        >
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="pz-input"
            autoComplete="current-password"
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
              <span>{t.login.submitting}</span>
            </>
          ) : (
            <>
              <span>{t.login.submit}</span>
              <ArrowRight size={15} />
            </>
          )}
        </button>

        <span className="pz-field-hint">{t.login.legalNote}</span>
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="pz" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
          <Loader2 className="animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
