"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2, CheckCircle2, AlertCircle, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ForgotPasswordPage() {
  const { language, toggleLanguage, t } = useLanguage();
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
    <div className="min-h-screen bg-[#080B12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.forgotPassword.backToLogin}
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
          {t.forgotPassword.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8]">
          {t.forgotPassword.subtitle}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-[#0D1320] py-8 px-4 shadow-xl border border-[#263247] rounded-3xl sm:px-10">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
                {t.forgotPassword.successTitle}
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {t.forgotPassword.successDesc(email)}
              </p>
              <Link
                href="/login"
                className="inline-block mt-4 text-xs font-semibold text-neon-lime hover:underline"
              >
                {t.forgotPassword.backToLoginBtn}
              </Link>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {t.forgotPassword.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.forgotPassword.emailPlaceholder}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)] flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.forgotPassword.submitting}
                  </>
                ) : (
                  t.forgotPassword.submit
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
