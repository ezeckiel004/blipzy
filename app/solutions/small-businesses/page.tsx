"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function SmallBusinessesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Catalogues PDF sans publicité", desc: "Vos lookbooks s'ouvrent immédiatement, en qualité originale, sur tous les téléphones." },
        { title: "QR codes en magasin", desc: "Imprimez vos codes sur vos comptoirs une seule fois et mettez les destinations à jour à distance." },
        { title: "Liens courts personnalisés", desc: "Partagez blipzy.com/votre-boutique sur vos réseaux : une adresse qui inspire confiance." },
        { title: "Zéro application à installer", desc: "Vos clients scannent ou cliquent, et c'est tout. Aucun compte requis pour consulter votre catalogue." },
      ]
    : [
        { title: "Ad-free PDF catalogs", desc: "Your lookbooks open instantly in original quality on every phone." },
        { title: "In-store QR codes", desc: "Print codes once for counters and shelves, then update destinations remotely." },
        { title: "Branded short URLs", desc: "Share blipzy.com/your-shop across channels with an address that builds trust." },
        { title: "Nothing for customers to install", desc: "They scan or tap and that's it. No account needed to browse your catalog." },
      ];

  const useCases = isFr
    ? [
        { title: "Boutique de proximité", desc: "Un QR code à l'entrée pour le catalogue du jour et les promotions en cours." },
        { title: "Vente sur WhatsApp", desc: "Un lien unique à envoyer à chaque nouveau client, au lieu de dizaines de photos." },
        { title: "Marché & pop-up", desc: "Distribuez un lien court sur vos flyers et suivez combien de visiteurs l'ont ouvert." },
      ]
    : [
        { title: "Neighborhood shop", desc: "A QR code at the door for today's catalog and current promotions." },
        { title: "WhatsApp selling", desc: "One clean link for every new customer instead of dozens of photos." },
        { title: "Markets & pop-ups", desc: "Put a short link on flyers and see exactly how many visitors opened it." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "PETITES ENTREPRISES" : "SMALL BUSINESSES"}
      icon={ShoppingBag}
      accent="var(--pz-indigo)"
      title={isFr ? "Partagez vos catalogues et promotions simplement." : "Share catalogs, promotions and product resources."}
      subtitle={isFr
        ? "Donnez à votre commerce de proximité ou votre boutique en ligne une image de marque irréprochable avec des QR codes imprimables et des catalogues PDF sans compression."
        : "Help local shops and retail brands deliver flawless customer experiences with editable QR codes and lightweight digital catalogs."}
      ctaLabel={isFr ? "Commencer avec Blipzy" : "Get started with Blipzy"}
      problem={{
        tag: isFr ? "LE DÉFI QUOTIDIEN" : "THE DAILY CHALLENGE",
        title: isFr ? "Envoyer vos articles un par un épuise vos équipes" : "Sending products one by one drains your team",
        text: isFr
          ? "Envoyer manuellement des dizaines de photos d'articles par client prend des heures et sature la mémoire des téléphones. Réimprimer des catalogues papier à chaque changement de tarif est ruineux."
          : "Manually sending product photos across chats clogs phones and wastes hours. Meanwhile, reprinting paper brochures each time pricing changes drains profits.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un catalogue à jour, un seul lien" : "One link, always up to date",
        text: isFr
          ? "Hébergez vos brochures PDF en haute définition, distribuez un lien court de marque et placez des QR codes en magasin pour que vos clients accèdent instantanément à votre inventaire à jour."
          : "Host high-definition PDF lookbooks, share clean branded URLs and place editable QR codes in-store so shoppers scan to browse your up-to-date catalog.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "FONCTIONNALITÉS CLÉS POUR VOTRE ENTREPRISE" : "PRACTICAL FEATURES FOR RETAILERS"}
      useCases={useCases}
      useCasesTitle={isFr ? "COMMENT NOS CLIENTS L'UTILISENT" : "HOW OUR CUSTOMERS USE IT"}
      bottomTitle={isFr ? "Votre vitrine mérite une adresse propre." : "Your storefront deserves a clean address."}
      bottomText={isFr ? "Créez votre espace en quelques minutes, sans carte bancaire." : "Set up your workspace in minutes, no credit card required."}
      bottomCta={isFr ? "Commencer avec Blipzy" : "Get started with Blipzy"}
    />
  );
}
