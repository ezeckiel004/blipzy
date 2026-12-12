import { asCaughtError } from "@/lib/errors";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://blipzy-api.onrender.com/api/v1";

  // Extraction d'adresse IP multi-sources
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("cf-connecting-ip") ||
    "127.0.0.1";

  const userAgent = request.headers.get("user-agent") || "";
  const referer = request.headers.get("referer") || "";

  try {
    const res = await fetch(`${apiUrl}/qr-codes/scan/${slug}`, {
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

    const redirectLocation = res.headers.get("location");
    if (redirectLocation) {
      const destination =
        redirectLocation.startsWith("http://") || redirectLocation.startsWith("https://")
          ? redirectLocation
          : redirectLocation.startsWith("/")
          ? new URL(redirectLocation, request.url).toString()
          : `https://${redirectLocation}`;

      return NextResponse.redirect(new URL(destination), 302);
    }

    if (res.status === 404) {
      return new NextResponse("QR Code introuvable, expiré ou inactif sur Blipzy.", {
        status: 404,
      });
    }

    return new NextResponse("QR Code inaccessible.", { status: 500 });
  } catch (rawError) {
   const err = asCaughtError(rawError);
    console.error(`[QR Scan Error] Appel vers ${apiUrl}/qr-codes/scan/${slug}:`, err?.message || err);
    return new NextResponse(
      `Service de redirection QR temporairement indisponible.`,
      {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }
    );
  }
}
