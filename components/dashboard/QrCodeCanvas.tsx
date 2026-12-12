"use client";

import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react";
import type {
  DotType,
  CornerSquareType,
  CornerDotType,
  ErrorCorrectionLevel,
} from "qr-code-styling";

export interface QrCodeCanvasHandle {
  download: (format?: "png" | "svg", name?: string) => Promise<void>;
}

export interface QrCodeCanvasProps {
  data: string;
  size?: number;
  foreground?: string;
  background?: string;
  dotStyle?: string;
  cornerSquareStyle?: string;
  cornerDotStyle?: string;
  logoUrl?: string;
  errorCorrection?: "L" | "M" | "Q" | "H";
  className?: string;
}

export const QrCodeCanvas = forwardRef<QrCodeCanvasHandle, QrCodeCanvasProps>(
  (
    {
      data,
      size = 240,
      foreground = "#080B12",
      background = "#FFFFFF",
      dotStyle = "square",
      cornerSquareStyle = "square",
      cornerDotStyle = "square",
      logoUrl,
      errorCorrection = "M",
      className = "",
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const qrCodeInstanceRef = useRef<{
      download?: (options: { extension: "png" | "svg"; name: string }) => Promise<void>;
      update?: (options: Record<string, unknown>) => void;
    } | null>(null);
    const [mounted, setMounted] = useState(false);

    // Map Prisma enum styles to qr-code-styling accepted types
    const mappedDotType: DotType = (() => {
      const lower = (dotStyle || "square").toLowerCase().replace(/_/g, "-");
      if (["square", "dots", "rounded", "classy", "classy-rounded", "extra-rounded"].includes(lower)) {
        return lower as DotType;
      }
      return "square";
    })();

    const mappedCornerSquare: CornerSquareType = (() => {
      const lower = (cornerSquareStyle || "square").toLowerCase().replace(/_/g, "-");
      if (lower === "extra-rounded" || lower === "rounded") return "extra-rounded";
      if (lower === "dot" || lower === "dots") return "dot";
      return "square";
    })();

    const mappedCornerDot: CornerDotType = (() => {
      const lower = (cornerDotStyle || "square").toLowerCase().replace(/_/g, "-");
      if (
        lower === "dot" ||
        lower === "dots" ||
        lower === "rounded" ||
        lower === "extra-rounded"
      ) {
        return "dot";
      }
      return "square";
    })();

    useImperativeHandle(ref, () => ({
      async download(format: "png" | "svg" = "png", name = "blipzy-qr-code") {
        if (qrCodeInstanceRef.current && typeof qrCodeInstanceRef.current.download === "function") {
          try {
            await qrCodeInstanceRef.current.download({
              extension: format,
              name,
            });
          } catch (e) {
            console.warn("Client QR download error, fallback to data url", e);
          }
        }
      },
    }));

    useEffect(() => {
      setMounted(true);
    }, []);

    useEffect(() => {
      if (!mounted) return;
      let isMounted = true;

      const initOrUpdate = async () => {
        try {
          if (typeof window === "undefined") return;

          const imported = await import("qr-code-styling");
          const QRCodeStylingClass =
            imported.default ||
            (imported as unknown as { QRCodeStyling?: typeof imported.default }).QRCodeStyling;

          if (!isMounted || !QRCodeStylingClass) return;

          const qrOptions = {
            width: size,
            height: size,
            data: data || "https://blipzy-ecru.vercel.app",
            dotsOptions: {
              color: foreground || "#080B12",
              type: mappedDotType,
            },
            backgroundOptions: {
              color: background || "#FFFFFF",
            },
            cornersSquareOptions: {
              color: foreground || "#080B12",
              type: mappedCornerSquare,
            },
            cornersDotOptions: {
              color: foreground || "#080B12",
              type: mappedCornerDot,
            },
            image: logoUrl || undefined,
            imageOptions: {
              crossOrigin: "anonymous",
              margin: 4,
              imageSize: 0.3,
            },
            qrOptions: {
              errorCorrectionLevel: (errorCorrection || "M") as ErrorCorrectionLevel,
            },
          };

          if (!qrCodeInstanceRef.current) {
            const qrCode = new QRCodeStylingClass(qrOptions);
            qrCodeInstanceRef.current = qrCode;

            if (containerRef.current) {
              containerRef.current.innerHTML = "";
              qrCode.append(containerRef.current);
            }
          } else {
            qrCodeInstanceRef.current.update?.(qrOptions);
          }
        } catch (err) {
          console.warn("Erreur lors de l'initialisation de QrCodeCanvas:", err);
        }
      };

      initOrUpdate();

      return () => {
        isMounted = false;
      };
    }, [
      mounted,
      data,
      size,
      foreground,
      background,
      mappedDotType,
      mappedCornerSquare,
      mappedCornerDot,
      logoUrl,
      errorCorrection,
    ]);

    if (!mounted) {
      return (
        <div
          style={{ width: size, height: size, backgroundColor: background }}
          className={`flex items-center justify-center rounded-xl animate-pulse ${className}`}
        >
          <div className="w-10 h-10 rounded border-2 border-dashed border-gray-400/40" />
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        className={`flex items-center justify-center overflow-hidden [&>canvas]:max-w-full [&>canvas]:h-auto ${className}`}
      />
    );
  }
);

QrCodeCanvas.displayName = "QrCodeCanvas";
