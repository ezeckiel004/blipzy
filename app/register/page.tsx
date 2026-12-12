"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2, AlertCircle, Globe, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { BlipzyLogo } from "@/components/marketing/BlipzyLogo";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const isInvited = searchParams.get("invited") === "true";
  const workspaceName = searchParams.get("workspace") || "";

  const { register } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();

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
        router.push("/app/dashboard");
      } else {
        router.push(`/verify-email?email=${encodeURIComponent(res.email)}`);
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setError(err?.message || t.register.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white [html.light_&]:text-[#0F172A] bg-transparent">
      <NeonWavesBackground />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#64748B] hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.common.backToHome}
          </Link>
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-white hover:bg-white/[0.1] [html.light_&:hover]:bg-slate-100 border border-white/10 [html.light_&]:border-slate-200 text-xs font-semibold text-[#94A3B8] [html.light_&]:text-slate-700 transition-colors cursor-pointer"
            title={t.nav.switchLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="uppercase">{language}</span>
          </button>
        </div>

        <div className="flex justify-center mb-6">
          <BlipzyLogo size="lg" />
        </div>

        {isInvited && workspaceName && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/30 text-xs text-[#38BDF8] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Invitation to join <strong>{workspaceName}</strong></span>
          </div>
        )}

        <h2 className="text-3xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A]">
          {t.register.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
          {t.register.hasAccount}{" "}
          <Link
            href={initialEmail ? `/login?email=${encodeURIComponent(initialEmail)}` : "/login"}
            className="font-semibold text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline"
          >
            {t.register.logIn}
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 relative z-10">
        <div className="bg-[#070D1B]/90 [html.light_&]:bg-white backdrop-blur-xl py-8 px-6 shadow-2xl border border-white/10 [html.light_&]:border-slate-200 rounded-3xl sm:px-10">
          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-[#64748B] mb-1.5">
                {t.register.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.register.namePlaceholder}
                className="w-full px-4 py-3 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 focus:outline-none focus:border-[#0066FF] text-sm text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-[#64748B] mb-1.5">
                {t.register.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.register.emailPlaceholder}
                className="w-full px-4 py-3 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 focus:outline-none focus:border-[#0066FF] text-sm text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-[#64748B] mb-1.5">
                {t.register.passwordLabel}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 focus:outline-none focus:border-[#0066FF] text-sm text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] transition-colors"
                required
              />
              <span className="block mt-1 text-[11px] text-[#64748B]">
                {t.register.passwordMinLength}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white text-sm font-semibold shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.register.submitting}</span>
                </>
              ) : (
                <span>{t.register.submit}</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center gap-2 text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] justify-center">
            <CheckCircle2 className="w-4 h-4 text-[#00D2FF] [html.light_&]:text-[#0066FF]" />
            <span>{t.register.freeBenefit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center text-[#94A3B8]">Chargement...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
