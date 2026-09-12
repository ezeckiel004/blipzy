import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.100.23", "192.168.100.23:3000", "localhost"],
  async redirects() {
    return [
      {
        source: "/app/qrcodes",
        destination: "/app/qr-codes",
        permanent: true,
      },
      {
        source: "/app/qrcodes/:path*",
        destination: "/app/qr-codes/:path*",
        permanent: true,
      },
      {
        source: "/app/qrcode",
        destination: "/app/qr-codes",
        permanent: true,
      },
      {
        source: "/qrcodes",
        destination: "/app/qr-codes",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
