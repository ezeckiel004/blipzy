import { asCaughtError } from "@/lib/errors";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

  // Extraction d'adresse IP multi-sources (Vercel, Cloudflare, Standard)
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("cf-connecting-ip") ||
    "127.0.0.1";

  const userAgent = request.headers.get("user-agent") || "";
  const referer = request.headers.get("referer") || "";

  try {
    // Redirection via le backend NestJS avec transmission fidèle de l'IP du visiteur
    const res = await fetch(`${apiUrl}/links/r/${slug}`, {
      method: "GET",
      headers: {
        "x-forwarded-for": ip,
        "x-real-ip": ip,
        "user-agent": userAgent,
        referer: referer,
      },
      redirect: "manual",
      cache: "no-store",
    });

    // Si le backend renvoie un code de redirection 301/302 avec le header Location
    const redirectLocation = res.headers.get("location");
    if (redirectLocation) {
      // S'assurer que l'URL a bien un protocole valide
      const destination = redirectLocation.startsWith("http://") || redirectLocation.startsWith("https://")
        ? redirectLocation
        : `https://${redirectLocation}`;
      return NextResponse.redirect(new URL(destination), 302);
    }

    if (res.status === 404) {
      return new NextResponse("Lien introuvable, expiré ou inactif sur Blipzy.", {
        status: 404,
      });
    }

    return new NextResponse("Lien inaccessible.", { status: 500 });
  } catch (rawError) {
   const err = asCaughtError(rawError);
    console.error(`[Redirection Error] Échec de l'appel vers ${apiUrl}/links/r/${slug}:`, err?.message || err);
    return new NextResponse(
      `Service de redirection temporairement indisponible.\nDétail: Impossible de joindre l'API sur ${apiUrl}. Vérifiez que le backend Render est actif et bien configuré.`,
      {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }
    );
  }
}
