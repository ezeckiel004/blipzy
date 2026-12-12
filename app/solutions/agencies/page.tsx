"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function AgenciesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Liens illimités", desc: "Un lien de marque par client et par campagne, sans compter les clics ni craindre le plafond." },
        { title: "QR codes vectoriels SVG", desc: "Exports nets pour l'impression grand format : affichage, vitrine, signalétique d'événement." },
        { title: "Fichiers jusqu'à 1 Go", desc: "Livrez les assets créatifs lourds sans dépendre d'un service de transfert tiers." },
        { title: "Attribution sur 90 jours", desc: "Analysez la conversion d'une campagne sur trois mois et démontrez le ROI à vos clients." },
      ]
    : [
        { title: "Unlimited links", desc: "One branded link per client and per campaign, with no click ceilings to worry about." },
        { title: "Vector SVG QR codes", desc: "Crisp exports for large-format print: billboards, windows, event signage." },
        { title: "Files up to 1 GB", desc: "Deliver heavy creative assets without depending on a third-party transfer service." },
        { title: "90-day attribution", desc: "Analyze campaign conversion across three months and prove ROI to your clients." },
      ];

  const useCases = isFr
    ? [
        { title: "Campagnes client", desc: "Un jeu de liens et de QR codes par lancement, chaque clic attribué à la bonne campagne." },
        { title: "Événements & activations", desc: "Une signalétique imprimée une fois, une destination modifiable jusqu'au jour J." },
        { title: "Livraison créative", desc: "Maquettes, vidéos et dossiers de presse transmis dans un espace propre et daté." },
      ]
    : [
        { title: "Client campaigns", desc: "A set of links and QR codes per launch, with every click attributed to the right campaign." },
        { title: "Events & activations", desc: "Signage printed once, with a destination you can still change on the day." },
        { title: "Creative delivery", desc: "Mockups, videos and press kits handed over in a tidy, timestamped space." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "AGENCES DIGITALES" : "DIGITAL AGENCIES"}
      icon={Building2}
      accent="var(--pz-cyan)"
      title={isFr ? "Gérez les flux de partage de tous vos clients." : "Manage digital sharing workflows for growing client needs."}
      subtitle={isFr
        ? "Centralisez les liens de campagnes, les QR codes d'événements et les documents de marque de vos clients dans un environnement collaboratif Pro."
        : "Centralize campaign URLs, event QR assets and brand deliverables across client accounts within structured team workspaces."}
      ctaLabel={isFr ? "Tester le forfait Pro 30 jours" : "Start 30-day Pro trial"}
      ctaHref="/register?plan=pro"
      problem={{
        tag: isFr ? "LE CASSE-TÊTE DES ABONNEMENTS" : "SUBSCRIPTION SPRAWL",
        title: isFr ? "Trois outils, trois factures, zéro vue d'ensemble" : "Three tools, three invoices, no overview",
        text: isFr
          ? "Payer Bitly pour les liens, QR Tiger pour les QR codes et WeTransfer pour les livrables représente plus de 100 $/mois par collaborateur sans tableau de bord central."
          : "Paying separately for URL shorteners, dynamic QR services and file transfer platforms costs agencies hundreds in redundant monthly SaaS bills.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Une seule plateforme pour le forfait Pro" : "One platform on a single Pro plan",
        text: isFr
          ? "Un forfait Pro ou Business unique avec liens illimités, QR codes vectoriels SVG, partage de fichiers lourds (500 Mo sur Pro, 1 Go sur Business) et analytique de conversion sur 90 jours."
          : "A unified Pro or Business plan offering unlimited links, vector SVG exports, heavy file transfers (500 MB on Pro, 1 GB on Business), and 90-day+ conversion attribution.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "L'ARSENAL DE L'AGENCE" : "THE AGENCY TOOLKIT"}
      useCases={useCases}
      useCasesTitle={isFr ? "VOS MISSIONS AU QUOTIDIEN" : "YOUR DAY-TO-DAY WORK"}
      bottomTitle={isFr ? "Consolidez vos outils, pas vos factures." : "Consolidate your tools, not your invoices."}
      bottomText={isFr ? "30 jours sur le forfait Pro, sans engagement." : "30 days on the Pro plan, no commitment."}
      bottomCta={isFr ? "Tester le forfait Pro" : "Start the Pro trial"}
      bottomHref="/register?plan=pro"
    />
  );
}
