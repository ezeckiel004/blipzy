"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2, AlertCircle, Globe } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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
      router.push(`/verify-email?email=${encodeURIComponent(res.email)}`);
    } catch (err: any) {
      setError(err?.message || t.register.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.common.backToHome}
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
          {t.register.title}
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8]">
          {t.register.subtitle}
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

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                {t.register.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.register.namePlaceholder}
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                {t.register.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.register.emailPlaceholder}
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                {t.register.passwordLabel}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <div className="py-2">
              <span className="flex items-center gap-1.5 text-xs text-[#22C55E] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> {t.register.freeBenefit}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-neon-lime text-white hover:bg-lime-hover font-semibold text-sm transition-all shadow-[0_4px_16px_rgba(47,111,255,0.3)] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t.register.submitting}
                </>
              ) : (
                t.register.submit
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#1B2535] text-center text-xs text-[#94A3B8]">
            {t.register.hasAccount}{" "}
            <Link href="/login" className="font-semibold text-neon-lime hover:underline">
              {t.register.logIn}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
