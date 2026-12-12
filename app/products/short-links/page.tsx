"use client";

import React from "react";
import { Link2 } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function ShortLinksProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Confiance & clics accrus", desc: "Un lien propre de type blipzy.link/votre-nom inspire confiance sur WhatsApp et Instagram, augmentant le taux de clic de +35 %." },
        { title: "Analytique précise en direct", desc: "Suivez le volume de clics, la provenance géographique, les systèmes d'exploitation et les plateformes référentes." },
        { title: "Paramètres UTM & campagnes", desc: "Ajoutez automatiquement des balises UTM pour mesurer précisément le retour de vos publicités et partenariats." },
        { title: "Protection par mot de passe", desc: "Verrouillez l'accès à vos liens confidentiels par un code secret réservé à vos clients ou membres VIP." },
      ]
    : [
        { title: "Higher trust & conversion", desc: "A clean link like blipzy.link/your-brand builds instant credibility on chat apps and social profiles, boosting CTR by +35%." },
        { title: "Real-time actionable analytics", desc: "Track click volume, country breakdowns, operating systems and referral channels with precise time filters." },
        { title: "UTM parameters & campaigns", desc: "Append marketing tracking tags effortlessly to attribute traffic from creators, Facebook ads or WhatsApp broadcasts." },
        { title: "Password protection", desc: "Secure sensitive destinations behind a custom passcode for VIP clients or internal team access." },
      ];

  const useCases = isFr
    ? [
        { title: "Boutiques WhatsApp", desc: "Remplacez les longs liens de catalogues ou formulaires par un lien court facile à retenir et à partager en statut." },
        { title: "Bio Instagram & TikTok", desc: "Dirigez vos abonnés vers votre offre phare avec un lien court net qui ne distrait pas l'utilisateur." },
        { title: "Campagnes SMS & newsletters", desc: "Économisez les caractères dans vos SMS marketing tout en suivant le taux d'ouverture et d'action." },
      ]
    : [
        { title: "WhatsApp merchants", desc: "Replace messy catalog URLs with memorable short links that customers actually tap in chat statuses." },
        { title: "Instagram & TikTok bios", desc: "Direct your followers to your core product with a minimalist URL that builds strong brand identity." },
        { title: "SMS marketing campaigns", desc: "Save character limits on SMS messaging while tracking exact click-through rates across segments." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "LIENS COURTS DE MARQUE" : "BRANDED SHORT LINKS"}
      icon={Link2}
      accent="var(--pz-cyan)"
      title={isFr ? "Des liens nets. Des clics mesurables." : "Clean links. Measurable clicks."}
      subtitle={isFr
        ? "Transformez les URLs brutes et suspectes en liens professionnels mémorables. Suivez chaque clic avec précision et optimisez votre visibilité en ligne."
        : "Transform messy raw URLs into clean, high-converting branded links. Track every interaction in real time and optimize your distribution."}
      ctaLabel={isFr ? "Créer un lien gratuit" : "Create a short link free"}
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Les liens longs font chuter la conversion" : "Messy long links kill click confidence",
        text: isFr
          ? "Sur WhatsApp, Telegram ou SMS, un lien brut de 150 caractères ressemble à du spam. Vos clients hésitent à cliquer et vous n'avez aucune donnée sur l'efficacité de vos partages."
          : "Raw 150-character URLs look suspicious on chat apps and social profiles. Prospective clients hesitate to tap, and you lack reliable metrics on traffic sources.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un slug personnalisé et une analytique intégrée" : "Custom slugs with built-in attribution",
        text: isFr
          ? "Obtenez une redirection instantanée ultra-rapide (< 200 ms) avec votre propre identifiant personnalisé. Chaque clic est journalisé avec son heure, son pays et son type d'appareil."
          : "Enjoy ultra-fast redirection (< 200ms) with clean branded slugs. Every interaction is mapped with geolocation, device breakdown and referral logs.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "POURQUOI CHOISIR LES LIENS COURTS BLIPZY" : "WHY CHOOSE BLIPZY SHORT LINKS"}
      useCases={useCases}
      useCasesTitle={isFr ? "CAS D'USAGE CONCRETS" : "REAL-WORLD APPLICATIONS"}
      bottomTitle={isFr ? "Prêt à créer votre premier lien court ?" : "Ready to launch your first short link?"}
      bottomText={isFr ? "Inclus gratuitement jusqu'à 10 liens, 100 liens avec Starter ou illimité dès Pro." : "Included free up to 10 links, 100 links on Starter, or unlimited from Pro."}
      bottomCta={isFr ? "Commencer gratuitement" : "Get started free"}
    />
  );
}
