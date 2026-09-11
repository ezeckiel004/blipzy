import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import "./globals.css";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blipzy — One link. More possibilities.",
  description:
    "Create short links, dynamic QR codes, shareable files, and powerful forms — all from one simple, high-performance workspace.",
  icons: {
    icon: "/blipzy.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${sora.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-[#F5F7FA] font-sans selection:bg-neon-lime selection:text-obsidian">
        <LoadingOverlay />
        {children}
      </body>
    </html>
  );
}
