"use client";

import React from "react";
import { FolderOpen } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function FileSharingProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Transferts volumineux", desc: "Envoyez des fichiers lourds sans passer par la messagerie : pas de limite de 25 Mo imposée par email." },
        { title: "Contrôle d'accès granulaire", desc: "Protégez chaque partage par mot de passe, date d'expiration et limite de téléchargements." },
        { title: "Lien court intégré", desc: "Chaque partage génère un lien Blipzy propre, facile à copier dans WhatsApp ou à dicter au téléphone." },
        { title: "Suivi des téléchargements", desc: "Sachez si votre client a réellement ouvert le dossier et quand il l'a téléchargé." },
      ]
    : [
        { title: "Large file transfers", desc: "Send heavy files outside your inbox: no 25 MB email attachment ceiling." },
        { title: "Granular access control", desc: "Protect every share with a password, expiry date and download limit." },
        { title: "Built-in short link", desc: "Every share gets a clean Blipzy link, easy to paste in WhatsApp or read over the phone." },
        { title: "Download tracking", desc: "Know whether your client actually opened the folder and when they downloaded it." },
      ];

  const useCases = isFr
    ? [
        { title: "Freelances & clients", desc: "Livrez vos maquettes, devis et factures dans un espace propre plutôt qu'en pièces jointes éparpillées." },
        { title: "Agences", desc: "Partagez des assets créatifs lourds avec vos clients et vos prestataires en gardant le contrôle." },
        { title: "Documents confidentiels", desc: "Envoyez un contrat ou un dossier RH protégé par mot de passe, avec expiration automatique." },
      ]
    : [
        { title: "Freelancers & clients", desc: "Deliver mockups, proposals and invoices in a tidy space instead of scattered attachments." },
        { title: "Agencies", desc: "Share heavy creative assets with clients and vendors while keeping full control." },
        { title: "Confidential documents", desc: "Send a contract or HR file behind a password, with automatic expiry." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "PARTAGE DE FICHIERS" : "FILE SHARING"}
      icon={FolderOpen}
      accent="var(--pz-amber)"
      title={isFr ? "Partagez lourd. Restez léger." : "Share heavy. Stay light."}
      subtitle={isFr
        ? "Envoyez des fichiers volumineux avec un lien court, sécurisé et mesurable. Fini les pièces jointes refusées et les transferts dans le vide."
        : "Send large files with a short, secure and measurable link. No more rejected attachments or transfers into the void."}
      ctaLabel={isFr ? "Partager un fichier" : "Share a file"}
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Les pièces jointes ont des limites" : "Attachments have hard limits",
        text: isFr
          ? "Email bloqué à 25 Mo, WeTransfer lent, liens qui traînent dans d'anciennes conversations : vous ne savez jamais si le client a ouvert le bon fichier."
          : "Email caps at 25 MB, transfers are slow, and links get buried in old threads: you never know if the client opened the right file.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un lien propre, un accès contrôlé" : "A clean link, controlled access",
        text: isFr
          ? "Déposez vos fichiers, récupérez un lien Blipzy court, fixez une expiration et suivez les téléchargements. Le tout depuis le même espace que vos liens et vos QR codes."
          : "Upload your files, get a short Blipzy link, set an expiry and track downloads — all from the same workspace as your links and QR codes.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "CE QUI CHANGE VRAIMENT" : "WHAT ACTUALLY CHANGES"}
      useCases={useCases}
      useCasesTitle={isFr ? "PENSÉ POUR VOS ENVOIS" : "BUILT FOR YOUR DELIVERIES"}
      bottomTitle={isFr ? "Votre prochain envoi peut être propre." : "Your next delivery can be clean."}
      bottomText={isFr ? "Créez un compte gratuit et partagez votre premier fichier aujourd'hui." : "Create a free account and share your first file today."}
      bottomCta={isFr ? "Commencer gratuitement" : "Get started free"}
    />
  );
}
