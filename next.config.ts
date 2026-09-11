import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.100.23", "192.168.100.23:3000", "localhost"],
};

export default nextConfig;

