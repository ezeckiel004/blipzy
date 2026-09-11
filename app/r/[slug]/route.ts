import { NextRequest, NextResponse } from "next/server";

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
    });

    // Si le backend renvoie un code de redirection 301/302 avec le header Location
    const redirectLocation = res.headers.get("location");
    if (redirectLocation) {
      return NextResponse.redirect(redirectLocation, 302);
    }

    if (res.status === 404) {
      return new NextResponse("Lien introuvable, expiré ou inactif sur Blipzy.", {
        status: 404,
      });
    }

    return new NextResponse("Lien inaccessible.", { status: 500 });
  } catch {
    return new NextResponse("Service de redirection temporairement indisponible.", {
      status: 503,
    });
  }
}
