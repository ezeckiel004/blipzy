import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#080B12] text-[#94A3B8] pt-16 pb-12 border-t border-[#1B2535]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-16 border-b border-[#1B2535]">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]">
                <Image
                  src="/blipzy-icon.png"
                  alt="Blipzy"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-[#F5F7FA]">
                Blipzy<span className="text-neon-lime">.</span>
              </span>
            </Link>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              La plateforme intelligente pour raccourcir des liens, générer des QR codes dynamiques, partager des fichiers et collecter des formulaires en toute simplicité.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-xs text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime" />
              Infrastructure haute vitesse &amp; anti-fraude
            </div>
          </div>

          {/* Col 1: Produit */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">Produit</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  Liens courts
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  QR codes dynamiques
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  Partage de fichiers
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F5F7FA] transition-colors">
                  Formulaires en ligne
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#F5F7FA] transition-colors">
                  Tarifs &amp; Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  Commerces &amp; PME
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  Événements &amp; Églises
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  Agences &amp; Créateurs
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5F7FA] transition-colors">
                  Écoles &amp; ONG
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Entreprise & Légal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">Compagnie</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#F5F7FA] transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5F7FA] transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F5F7FA] transition-colors">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F5F7FA] transition-colors">
                  Conditions générales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} Blipzy Inc. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              Conçu pour l&apos;Afrique &amp; le monde
            </span>
            <Link
              href="/app/dashboard"
              className="text-neon-lime hover:underline font-semibold inline-flex items-center gap-1"
            >
              Accéder à l&apos;App
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
