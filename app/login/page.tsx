"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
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
    } catch (err: any) {
      if (err?.requiresVerification) {
        router.push(`/verify-email?email=${encodeURIComponent(err.email || email)}`);
        return;
      }
      setError(err?.message || "Identifiants de connexion invalides.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à l&apos;accueil
        </Link>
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
          Connexion à Blipzy
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Pas encore de compte ?{" "}
          <Link href="/register" className="font-semibold text-neon-lime hover:underline">
            Inscrivez-vous gratuitement
          </Link>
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

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                Adresse email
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Mot de passe
                </label>
                <Link href="/forgot-password" className="text-xs text-[#64748B] hover:text-[#94A3B8]">
                  Oublié ?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B] transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-neon-lime text-white hover:bg-lime-hover font-semibold text-sm transition-all shadow-[0_4px_16px_rgba(47,111,255,0.3)] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                "Se connecter"
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-[#64748B]">
            En vous connectant, vous acceptez nos CGU et Politique de confidentialité.
          </div>
        </div>
      </div>
    </div>
  );
}
