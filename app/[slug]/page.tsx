import { asCaughtError } from "@/lib/errors";
import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  Building,
  Link2,
  FileSpreadsheet,
  Files,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Globe,
  Sparkles,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { workspaceApi } from "@/lib/workspaceApi";

export const dynamic = "force-dynamic";

interface WorkspacePublicPageProps {
  params: Promise<{ slug: string }>;
}

export default async function WorkspacePublicPage({ params }: WorkspacePublicPageProps) {
  const { slug } = await params;

  // Liste des slugs réservés qui ne doivent pas être traités ici
  const reservedSlugs = [
    "app",
    "r",
    "f",
    "qr",
    "forms",
    "pricing",
    "features",
    "solutions",
    "login",
    "register",
    "forgot-password",
    "verify-email",
    "ops-portal-x992b",
    "api",
  ];

  if (reservedSlugs.includes(slug.toLowerCase())) {
    notFound();
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://blipzy-api.onrender.com/api/v1";

  // 1. Vérifier en priorité s'il s'agit d'un lien court (ex: blipzy.com/slug)
  try {
    const linkRes = await fetch(`${apiUrl}/links/r/${slug}`, {
      method: "GET",
      redirect: "manual",
      cache: "no-store",
    });

    const destination = linkRes.headers.get("location");
    if (destination) {
      redirect(destination);
    }
  } catch (rawError) {
   const err = asCaughtError(rawError);
    // Si redirection Next.js, la laisser se propager
    if (err?.digest?.startsWith("NEXT_REDIRECT")) {
      throw err;
    }
    // Sinon continuer vers la recherche de workspace
  }

  // 2. Récupérer les données de l'espace de travail
  const data = await workspaceApi.getPublicWorkspace(slug);

  // Formatage du nom d'espace par défaut si l'API est en démarrage
  const formattedName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const workspaceName = data?.workspace?.name || formattedName;
  const links = data?.links || [];
  const forms = data?.forms || [];
  const files = data?.files || [];

  const initials = workspaceName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "BZ";

  const brandColor = data?.workspace?.brandColor || "#2F6FFF";
  const logoUrl = data?.workspace?.logoUrl;
  const hideBranding = !!data?.workspace?.hideBranding;
  const footerText = data?.workspace?.footerText;

  return (
    <div
      style={{
        "--workspace-accent": brandColor,
        "--color-neon-lime": brandColor,
      } as React.CSSProperties}
      className="min-h-screen bg-[#080B12] text-[#F5F7FA] selection:bg-neon-lime selection:text-obsidian flex flex-col justify-between"
    >
      {/* Top Header */}
      <header className="border-b border-[#1B2535] bg-[#080B12]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            {hideBranding && logoUrl ? (
              <img
                src={logoUrl}
                alt={workspaceName}
                className="w-8 h-8 rounded-xl object-contain bg-white/5 p-1 border border-white/10"
              />
            ) : (
              <div className="w-8 h-8 rounded-xl bg-neon-lime flex items-center justify-center text-obsidian font-heading font-black text-base shadow-sm group-hover:scale-105 transition-transform">
                B
              </div>
            )}
            <span className="font-heading font-black text-lg tracking-wider text-[#F5F7FA]">
              {hideBranding ? workspaceName : "BLIPZY"}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/app/dashboard"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <span>Accéder au Dashboard</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neon-lime" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        {/* Workspace Identity Card */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] overflow-hidden shadow-2xl text-center space-y-4">
          {/* Subtle background glow */}
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: brandColor }}
          />

          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#151C2B] to-[#1E293B] border-2 border-neon-lime/30 flex items-center justify-center text-2xl font-heading font-extrabold text-neon-lime mx-auto shadow-lg overflow-hidden">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={workspaceName}
                className="w-full h-full object-contain p-2"
              />
            ) : (
              initials
            )}
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Espace Officiel Vérifié</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              {workspaceName}
            </h1>

            <p className="text-xs sm:text-sm text-[#94A3B8] font-mono">
              blipzy.com/{slug}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Bienvenue sur le portail public de cet espace. Retrouvez ci-dessous les liens, formulaires et documents partagés.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/app/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-lg"
            >
              <span>Gérer cet espace (Membres)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {!hideBranding && (
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs font-heading font-semibold text-[#F5F7FA] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-signal-cyan" />
                <span>Créer mon propre espace Blipzy</span>
              </Link>
            )}
          </div>
        </div>

        {/* Section: Liens partagés */}
        {links.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#94A3B8] px-1">
              <Link2 className="w-4 h-4 text-neon-lime" />
              <span>Liens courts actifs ({links.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {links.map((linkItem) => (
                <a
                  key={linkItem.id}
                  href={`/r/${linkItem.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] hover:border-neon-lime/40 transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-[#F5F7FA] group-hover:text-neon-lime transition-colors truncate">
                      {linkItem.title || linkItem.slug}
                    </p>
                    <p className="text-[11px] text-[#64748B] font-mono mt-0.5 truncate">
                      /{linkItem.slug}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#64748B] group-hover:text-neon-lime transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Section: Formulaires */}
        {forms.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#94A3B8] px-1">
              <FileSpreadsheet className="w-4 h-4 text-purple-400" />
              <span>Formulaires en ligne ({forms.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {forms.map((formItem) => (
                <Link
                  key={formItem.id}
                  href={`/forms/${formItem.slug}`}
                  className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] hover:border-purple-400/40 transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-[#F5F7FA] group-hover:text-purple-300 transition-colors truncate">
                      {formItem.title}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {formItem.submissionsCount} réponses enregistrées
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-purple-300 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Section: Fichiers partagés */}
        {files.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#94A3B8] px-1">
              <Files className="w-4 h-4 text-signal-cyan" />
              <span>Fichiers &amp; Documents ({files.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {files.map((fileItem) => (
                <Link
                  key={fileItem.id}
                  href={`/f/${fileItem.slug}`}
                  className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] hover:border-signal-cyan/40 transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-[#F5F7FA] group-hover:text-signal-cyan transition-colors truncate">
                      {fileItem.title}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {fileItem.downloadsCount} téléchargements
                    </p>
                  </div>
                  <Download className="w-4 h-4 text-[#64748B] group-hover:text-signal-cyan transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Empty State when no public items */}
        {links.length === 0 && forms.length === 0 && files.length === 0 && (
          <div className="p-6 rounded-2xl bg-[#0D1320]/60 border border-[#263247] text-center space-y-2">
            <Building className="w-8 h-8 text-[#64748B] mx-auto opacity-50" />
            <p className="text-xs font-semibold text-[#94A3B8]">
              Aucune ressource publique disponible pour le moment
            </p>
            <p className="text-[11px] text-[#64748B] max-w-sm mx-auto">
              Les liens courts, formulaires et fichiers créés par cet espace apparaîtront ici lorsqu&apos;ils seront activés.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1B2535] py-6 text-center text-xs text-[#64748B]">
        <div className="max-w-4xl mx-auto px-4 space-y-1">
          {hideBranding ? (
            <p>{footerText || workspaceName}</p>
          ) : (
            <p>
              Propulsé par <Link href="/" className="text-neon-lime hover:underline font-semibold">Blipzy</Link> • One link. More possibilities.
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
