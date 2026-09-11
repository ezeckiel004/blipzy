"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#080B12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors">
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
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                Adresse email
              </label>
              <input
                type="email"
                placeholder="vous@exemple.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B]"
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
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-[#263247] focus:outline-none focus:border-neon-lime text-sm text-[#F5F7FA] placeholder-[#64748B]"
                required
              />
            </div>

            <DotsMorphButton
              href="/app/dashboard"
              fullWidth
              size="md"
              variant="primary"
            >
              Se connecter
            </DotsMorphButton>
          </form>

          <div className="mt-6 text-center text-xs text-[#64748B]">
            En vous connectant, vous acceptez nos CGU et Politique de confidentialité.
          </div>
        </div>
      </div>
    </div>
  );
}
