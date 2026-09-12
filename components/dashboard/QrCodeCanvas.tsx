"use client";

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import type QRCodeStyling from "qr-code-styling";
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
    const qrCodeInstanceRef = useRef<QRCodeStyling | null>(null);

    // Map Prisma enum styles to qr-code-styling accepted types
    const mappedDotType: DotType = (() => {
      const lower = dotStyle.toLowerCase().replace("_", "-");
      if (["square", "dots", "rounded", "classy", "classy-rounded", "extra-rounded"].includes(lower)) {
        return lower as DotType;
      }
      return "square";
    })();

    const mappedCornerSquare: CornerSquareType = (() => {
      const lower = cornerSquareStyle.toLowerCase().replace("_", "-");
      if (["square", "dot", "extra-rounded"].includes(lower)) {
        return lower as CornerSquareType;
      }
      return "square";
    })();

    const mappedCornerDot: CornerDotType = (() => {
      const lower = cornerDotStyle.toLowerCase().replace("_", "-");
      if (["square", "dot"].includes(lower)) {
        return lower as CornerDotType;
      }
      return "square";
    })();

    useImperativeHandle(ref, () => ({
      async download(format: "png" | "svg" = "png", name = "blipzy-qr-code") {
        if (qrCodeInstanceRef.current) {
          await qrCodeInstanceRef.current.download({
            extension: format,
            name,
          });
        }
      },
    }));

    useEffect(() => {
      let isMounted = true;

      const initOrUpdate = async () => {
        const QRCodeStylingLib = (await import("qr-code-styling")).default;

        if (!isMounted) return;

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
            errorCorrectionLevel: errorCorrection as ErrorCorrectionLevel,
          },
        };

        if (!qrCodeInstanceRef.current) {
          const qrCode = new QRCodeStylingLib(qrOptions);
          qrCodeInstanceRef.current = qrCode;

          if (containerRef.current) {
            containerRef.current.innerHTML = "";
            qrCode.append(containerRef.current);
          }
        } else {
          qrCodeInstanceRef.current.update(qrOptions);
        }
      };

      initOrUpdate();

      return () => {
        isMounted = false;
      };
    }, [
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

    return (
      <div
        ref={containerRef}
        className={`flex items-center justify-center overflow-hidden [&>canvas]:max-w-full [&>canvas]:h-auto ${className}`}
      />
    );
  }
);

QrCodeCanvas.displayName = "QrCodeCanvas";
