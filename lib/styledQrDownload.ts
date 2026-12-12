"use client";

import type {
  DotType,
  CornerSquareType,
  CornerDotType,
  ErrorCorrectionLevel,
} from "qr-code-styling";

export interface DownloadStyledQrOptions {
  title: string;
  data: string;
  foreground?: string;
  background?: string;
  dotStyle?: string;
  cornerStyle?: string;
  logoUrl?: string | null;
  errorCorrection?: string;
  format?: "png" | "svg";
  size?: number;
}

export async function downloadStyledQr(options: DownloadStyledQrOptions): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const imported = await import("qr-code-styling");
    const QRCodeStyling =
      imported.default ||
      (imported as unknown as { QRCodeStyling?: typeof imported.default }).QRCodeStyling ||
      imported.default;

    const size = options.size || 1024;
    const format = options.format || "png";

    const lowerDot = (options.dotStyle || "square").toLowerCase().replace(/_/g, "-");
    const mappedDotType: DotType = [
      "square",
      "dots",
      "rounded",
      "classy",
      "classy-rounded",
      "extra-rounded",
    ].includes(lowerDot)
      ? (lowerDot as DotType)
      : "square";

    const lowerCorner = (options.cornerStyle || "square").toLowerCase().replace(/_/g, "-");
    const mappedCornerSquare: CornerSquareType = (() => {
      if (lowerCorner === "extra-rounded" || lowerCorner === "rounded") return "extra-rounded";
      if (lowerCorner === "dot" || lowerCorner === "dots") return "dot";
      return "square";
    })();

    const mappedCornerDot: CornerDotType = (() => {
      if (
        lowerCorner === "dot" ||
        lowerCorner === "dots" ||
        lowerCorner === "rounded" ||
        lowerCorner === "extra-rounded"
      ) {
        return "dot";
      }
      return "square";
    })();

    const cleanName = (options.title || "blipzy-qr").toLowerCase().replace(/[^a-z0-9]/g, "-");

    const qrCode = new QRCodeStyling({
      width: size,
      height: size,
      data: options.data || "https://blipzy-ecru.vercel.app",
      dotsOptions: {
        color: options.foreground || "#080B12",
        type: mappedDotType,
      },
      backgroundOptions: {
        color: options.background || "#FFFFFF",
      },
      cornersSquareOptions: {
        color: options.foreground || "#080B12",
        type: mappedCornerSquare,
      },
      cornersDotOptions: {
        color: options.foreground || "#080B12",
        type: mappedCornerDot,
      },
      image: options.logoUrl || undefined,
      imageOptions: {
        crossOrigin: "anonymous",
        margin: Math.round(size * 0.015),
        imageSize: 0.3,
        hideBackgroundDots: true,
      },
      qrOptions: {
        errorCorrectionLevel: (options.errorCorrection || (options.logoUrl ? "H" : "M")) as ErrorCorrectionLevel,
      },
    });

    await qrCode.download({
      extension: format,
      name: `${cleanName}-${size}px`,
    });
  } catch (err) {
    console.error("Erreur lors du téléchargement du QR code stylisé:", err);
    throw err;
  }
}
