"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BlipzyLogo } from "@/components/marketing/BlipzyLogo";
import { ScrollAnimations } from "@/components/public/ScrollAnimations";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";

const NAV_LINKS = [
  { href: "/products", fr: "Produits", en: "Products" },
  { href: "/solutions", fr: "Solutions", en: "Solutions" },
  { href: "/features", fr: "Fonctionnalités", en: "Features" },
  { href: "/pricing", fr: "Tarifs", en: "Pricing" },
  { href: "/resources", fr: "Ressources", en: "Resources" },
];

const MOBILE_NAV_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } },
};

const MOBILE_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function Aurora() {
  return (
    <>
      <div className="pz-aurora" aria-hidden="true">
        <span className="pz-aurora-3" />
      </div>
      <div className="pz-grid-bg" aria-hidden="true" />
    </>
  );
}

function PublicNav() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const isFr = language === "fr";

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 10);
      setHidden(y > 240 && y > lastY + 4);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
      lastY = y;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header
        className={`pz-nav ${scrolled ? "is-scrolled" : ""} ${
          hidden && !open ? "is-hidden" : ""
        }`}
      >
        <div className="pz-container pz-nav-inner">
          <BlipzyLogo size="md" href="/" />

          <nav
            className="pz-nav-links"
            aria-label={isFr ? "Navigation principale" : "Primary navigation"}
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`pz-nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="pz-nav-active"
                      className="pz-nav-indicator"
                      aria-hidden="true"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="pz-nav-link-label">
                    {isFr ? link.fr : link.en}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="pz-nav-actions">
            <button
              type="button"
              className="pz-lang-btn"
              onClick={toggleLanguage}
              aria-label={isFr ? "Changer de langue" : "Switch language"}
            >
              {isFr ? "FR" : "EN"}
            </button>
            <button
              type="button"
              className="pz-icon-btn"
              onClick={toggleTheme}
              aria-label={isFr ? "Basculer le thème" : "Toggle theme"}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {isAuthenticated ? (
              <Link
                href="/app/dashboard"
                className="pz-btn pz-btn--primary pz-nav-cta-desktop"
              >
                {isFr ? "Ouvrir l'app" : "Open app"}
                <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="pz-btn pz-btn--ghost pz-nav-cta-desktop"
                >
                  {isFr ? "Se connecter" : "Log in"}
                </Link>
                <Link
                  href="/register"
                  className="pz-btn pz-btn--primary pz-nav-cta-desktop"
                >
                  {isFr ? "Essai gratuit" : "Free trial"}
                  <ArrowRight size={15} />
                </Link>
              </>
            )}

            <button
              type="button"
              className="pz-icon-btn pz-nav-toggle"
              onClick={() => {
                setHidden(false);
                setOpen((v) => !v);
              }}
              aria-expanded={open}
              aria-controls="pz-mobile-menu"
              aria-label={isFr ? "Ouvrir le menu" : "Open menu"}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <span ref={progressRef} className="pz-nav-progress" aria-hidden="true" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="pz-mobile-menu"
            className="pz-mobile-overlay"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <motion.nav
              aria-label={isFr ? "Navigation mobile" : "Mobile navigation"}
              variants={MOBILE_NAV_VARIANTS}
              initial={reduce ? false : "hidden"}
              animate="visible"
              style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <motion.div key={link.href} variants={MOBILE_ITEM_VARIANTS}>
                    <Link
                      href={link.href}
                      className={`pz-nav-link ${active ? "is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {isFr ? link.fr : link.en}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                variants={MOBILE_ITEM_VARIANTS}
                className="pz-mobile-overlay-foot"
              >
                {!isAuthenticated && (
                  <Link
                    href="/login"
                    className="pz-btn pz-btn--ghost pz-btn--block"
                    onClick={() => setOpen(false)}
                  >
                    {isFr ? "Se connecter" : "Log in"}
                  </Link>
                )}
                <Link
                  href={isAuthenticated ? "/app/dashboard" : "/register"}
                  className="pz-btn pz-btn--primary pz-btn--block"
                  onClick={() => setOpen(false)}
                >
                  {isAuthenticated
                    ? isFr
                      ? "Ouvrir l'app"
                      : "Open app"
                    : isFr
                      ? "Commencer gratuitement"
                      : "Start free"}
                  <ArrowRight size={15} />
                </Link>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    paddingTop: "0.4rem",
                  }}
                >
                  <button
                    type="button"
                    className="pz-lang-btn"
                    onClick={toggleLanguage}
                    aria-label={isFr ? "Changer de langue" : "Switch language"}
                  >
                    {isFr ? "FR" : "EN"}
                  </button>
                  <button
                    type="button"
                    className="pz-icon-btn"
                    onClick={toggleTheme}
                    aria-label={isFr ? "Basculer le thème" : "Toggle theme"}
                  >
                    {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                  </button>
                </div>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PublicFooter() {
  const { language } = useLanguage();
  const isFr = language === "fr";
  const year = new Date().getFullYear();

  const columns = [
    {
      title: isFr ? "Produits" : "Products",
      links: [
        { href: "/products/short-links", label: isFr ? "Liens courts" : "Short links" },
        { href: "/products/qr-codes", label: isFr ? "QR codes dynamiques" : "Dynamic QR codes" },
        { href: "/products/file-sharing", label: isFr ? "Partage de fichiers" : "File sharing" },
        { href: "/products/forms", label: isFr ? "Formulaires" : "Forms" },
        { href: "/products/exam-mode", label: isFr ? "Mode Examen" : "Exam Mode" },
      ],
    },
    {
      title: isFr ? "Solutions" : "Solutions",
      links: [
        { href: "/solutions/small-businesses", label: isFr ? "Petites entreprises" : "Small businesses" },
        { href: "/solutions/whatsapp-merchants", label: isFr ? "Commerçants WhatsApp" : "WhatsApp merchants" },
        { href: "/solutions/freelancers", label: isFr ? "Indépendants" : "Freelancers" },
        { href: "/solutions/agencies", label: isFr ? "Agences" : "Agencies" },
        { href: "/solutions/education", label: isFr ? "Éducation" : "Education" },
      ],
    },
    {
      title: isFr ? "Entreprise" : "Company",
      links: [
        { href: "/resources/help-center", label: isFr ? "Centre d'aide" : "Help center" },
        { href: "/resources/guides", label: isFr ? "Guides" : "Guides" },
        { href: "/resources/blog", label: isFr ? "Blog" : "Blog" },
        { href: "/pricing", label: isFr ? "Tarifs" : "Pricing" },
        { href: "/register", label: isFr ? "Créer un compte" : "Create account" },
      ],
    },
  ];

  return (
    <footer className="pz-footer">
      <div className="pz-container">
        <div className="pz-footer-grid">
          <div className="pz-footer-brand">
            <BlipzyLogo size="md" href="/" />
            <p>
              {isFr
                ? "La plateforme tout-en-un pour créer, partager, collecter et mesurer. Liens courts, QR dynamiques, fichiers sécurisés et formulaires — une seule onde."
                : "The all-in-one platform to create, share, collect and measure. Short links, dynamic QR codes, secure files and forms — one single wave."}
            </p>
            <Link href="/register" className="pz-btn pz-btn--primary">
              {isFr ? "Commencer gratuitement" : "Start for free"}
              <ArrowRight size={15} />
            </Link>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="pz-footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pz-footer-bottom">
          <span>
            © {year} Blipzy. {isFr ? "Tous droits réservés." : "All rights reserved."}
          </span>
          <span
            className="pz-mono"
            style={{ fontSize: "0.7rem", letterSpacing: "0.08em" }}
          >
            {isFr ? "CONÇU POUR L'AFRIQUE · DISPONIBLE MONDIALEMENT" : "BUILT FOR AFRICA · AVAILABLE WORLDWIDE"}
          </span>
        </div>
      </div>
    </footer>
  );
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="pz">
      <Aurora />
      <PublicNav />
      <main>{children}</main>
      <ScrollAnimations />
      <PublicFooter />
    </div>
  );
}
