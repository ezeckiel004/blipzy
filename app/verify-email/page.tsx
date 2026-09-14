"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, AlertCircle, CheckCircle2, RotateCw, Globe } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyEmail, resendCode } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const qEmail = searchParams.get("email");
    if (qEmail) {
      setEmail(qEmail);
    }
  }, [searchParams]);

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
    } catch (err: any) {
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
    } catch (err: any) {
      setError(err?.message || "Error resending code");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.verifyEmail.backToLogin}
          </Link>
          <button
            onClick={toggleLanguage}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D1320] hover:bg-[#172033] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors cursor-pointer"
            title={t.nav.switchLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-neon-lime" />
            <span className="uppercase">{language}</span>
          </button>
        </div>

        <div className="relative w-14 h-14 mx-auto mb-4 flex items-center justify-center drop-shadow-[0_0_16px_rgba(59,130,246,0.35)]">
          <Image
            src="/blipzy-icon.png"
            alt="Blipzy"
            width={56}
            height={56}
            className="w-full h-full object-contain"
            priority
          />
        </div>
        <h2 className="text-3xl font-heading font-bold tracking-tight text-[#F5F7FA]">
          {t.verifyEmail.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8]">
          {t.verifyEmail.subtitle(email)}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-[#0D1320] py-8 px-6 shadow-2xl border border-[#263247] rounded-3xl sm:px-10">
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                {t.verifyEmail.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                {t.verifyEmail.codeLabel}
              </label>
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder={t.verifyEmail.codePlaceholder}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#111827] border-2 border-[#2F6FFF]/50 focus:border-[#2F6FFF] focus:outline-none text-2xl font-mono text-center tracking-[10px] text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-neon-lime text-white hover:bg-lime-hover font-semibold text-sm transition-all shadow-[0_4px_16px_rgba(47,111,255,0.35)] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t.verifyEmail.submitting}
                </>
              ) : (
                t.verifyEmail.submit
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#1B2535] flex items-center justify-between text-xs">
            <span className="text-[#64748B]">{t.verifyEmail.noCodeReceived}</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="inline-flex items-center gap-1.5 font-semibold text-neon-lime hover:underline disabled:opacity-50 cursor-pointer"
            >
              {resending ? (
                <>
                  <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  {t.verifyEmail.resending}
                </>
              ) : (
                t.verifyEmail.resend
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
        <div className="min-h-screen bg-[#080B12] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#2F6FFF]" />
        </div>
      }
    >
      <VerifyEmailForm />
    </Suspense>
  );
}
