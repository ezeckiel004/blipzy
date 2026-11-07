"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, CheckCircle2, AlertCircle, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { BlipzyLogo } from "@/components/marketing/BlipzyLogo";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";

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
    <div className="relative min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white [html.light_&]:text-[#0F172A] bg-transparent">
      <NeonWavesBackground />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] [html.light_&]:text-[#64748B] hover:text-white [html.light_&:hover]:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.forgotPassword.backToLogin}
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
          {t.forgotPassword.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8] [html.light_&]:text-[#64748B]">
          {t.forgotPassword.subtitle}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 relative z-10">
        <div className="bg-[#070D1B]/90 [html.light_&]:bg-white backdrop-blur-xl py-8 px-6 shadow-2xl border border-white/10 [html.light_&]:border-slate-200 rounded-3xl sm:px-10">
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
              <h3 className="font-heading font-bold text-base text-white [html.light_&]:text-[#0F172A]">
                {t.forgotPassword.successTitle}
              </h3>
              <p className="text-xs text-[#94A3B8] [html.light_&]:text-[#64748B] leading-relaxed">
                {t.forgotPassword.successDesc(email)}
              </p>
              <Link
                href="/login"
                className="inline-block mt-4 text-xs font-semibold text-[#38BDF8] [html.light_&]:text-[#0066FF] hover:underline"
              >
                {t.forgotPassword.backToLoginBtn}
              </Link>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-semibold text-white [html.light_&]:text-[#0F172A] mb-1.5">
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
                    className="w-full pl-9 pr-4 py-3 rounded-2xl bg-[#030712] [html.light_&]:bg-slate-50 border border-white/10 [html.light_&]:border-slate-200 text-sm text-white [html.light_&]:text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#0066FF]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] hover:from-[#0052CC] hover:to-[#00B8E6] text-white text-sm font-semibold shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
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
