"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, AlertCircle, CheckCircle2, RotateCw, Globe } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { BlipzyLogo } from "@/components/marketing/BlipzyLogo";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyEmail, resendCode } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();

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
        router.push("/app/dashboard");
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
    <div className="relative min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white [html.light_&]:text-[#0F172A] bg-transparent">
      <NeonWavesBackground />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#64748B] hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.verifyEmail.backToLogin}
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

        <h2 className="text-3xl font-heading font-extrabold tracking-tight text-white [html.light_&]:text-[#0F172A]">
          {t.verifyEmail.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
          {t.verifyEmail.subtitle(email)}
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

          {success && (
            <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleVerify}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-[#64748B] mb-1.5">
                {t.verifyEmail.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 focus:outline-none focus:border-[#0066FF] text-sm text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] [html.light_&]:text-[#64748B] mb-1.5">
                {t.verifyEmail.codeLabel}
              </label>
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder={t.verifyEmail.codePlaceholder}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border-2 border-[#0066FF]/60 focus:border-[#0066FF] focus:outline-none text-2xl font-mono text-center tracking-[10px] text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] transition-colors"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white text-sm font-semibold shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.verifyEmail.submitting}</span>
                </>
              ) : (
                t.verifyEmail.submit
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/5 [html.light_&]:border-slate-100 flex items-center justify-between text-xs">
            <span className="text-[#64748B]">{t.verifyEmail.noCodeReceived}</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline disabled:opacity-50 cursor-pointer"
            >
              {resending ? (
                <>
                  <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{t.verifyEmail.resending}</span>
                </>
              ) : (
                <span>{t.verifyEmail.resend}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#030712] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0066FF]" />
        </div>
      }
    >
      <VerifyEmailForm />
    </Suspense>
  );
}
