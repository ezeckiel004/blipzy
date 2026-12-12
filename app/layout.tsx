import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { AuthProvider } from "@/lib/AuthContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import { ScrollToTop } from "@/components/marketing/ScrollToTop";
import "./globals.css";
import "./public.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Blipzy — One link. More possibilities.",
    template: "%s | Blipzy",
  },
  description:
    "Plateforme tout-en-un pour créateurs et entreprises : réduisez vos liens, générez des QR codes dynamiques personnalisés, partagez des fichiers et collectez des leads avec des formulaires performants.",
  keywords: [
    "raccourcisseur de lien",
    "short links",
    "QR code dynamique",
    "partage de fichiers",
    "formulaires interactifs",
    "analytics liens",
    "link management",
    "blipzy",
  ],
  authors: [{ name: "Blipzy Team" }],
  creator: "Blipzy",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://blipzy-ecru.vercel.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/blipzy-icon.png", type: "image/png" },
      { url: "/blipzy.png", type: "image/png" },
    ],
    shortcut: "/blipzy-icon.png",
    apple: [
      { url: "/blipzy-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Blipzy — One link. More possibilities.",
    description:
      "Réduisez vos liens, générez des QR codes dynamiques, partagez des fichiers et créez des formulaires sur une plateforme ultra-rapide.",
    url: "https://blipzy-ecru.vercel.app",
    siteName: "Blipzy",
    images: [
      {
        url: "/blipzy-logo.png",
        width: 1200,
        height: 630,
        alt: "Blipzy — One link. More possibilities.",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blipzy — One link. More possibilities.",
    description:
      "La suite moderne pour vos liens courts, QR codes et formulaires avec statistiques détaillées.",
    images: ["/blipzy-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var savedTheme = localStorage.getItem('blipzy_theme');
                if (savedTheme === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                  document.documentElement.style.colorScheme = 'light';
                } else {
                  document.documentElement.classList.remove('light');
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                }
              } catch (e) {}
            `,
          }}
        />
        <noscript>
          <style>{`
            /* Without JavaScript, motion initial states keep the hero hidden. */
            .pz-reveal { opacity: 1 !important; transform: none !important; }
            path.pz-reveal { stroke-dasharray: none !important; stroke-dashoffset: 0 !important; }
          `}</style>
        </noscript>
        <link rel="icon" href="/blipzy-icon.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/blipzy-icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/blipzy-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-obsidian text-[#F5F7FA] font-sans selection:bg-neon-lime selection:text-obsidian">
        <ThemeProvider>
          <AuthProvider>
            <LanguageProvider>
              <LoadingOverlay />
              {children}
              <ScrollToTop />
            </LanguageProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
