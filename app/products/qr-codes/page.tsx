"use client";

import React from "react";
import { QrCode } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function QrCodesProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Génération instantanée HD", desc: "Créez des QR codes vectoriels en haute résolution prêts pour l'impression (flyers, vitrines, packaging) ou le digital." },
        { title: "Destinations modifiables à vie", desc: "Changez l'URL cible de votre QR code à tout moment sans réimprimer vos supports physiques." },
        { title: "Personnalisation de marque", desc: "Ajoutez votre logo, choisissez vos couleurs et des motifs pour un QR code qui ne ressemble pas à un code générique." },
        { title: "Statistiques de scan", desc: "Suivez le nombre de scans par jour, l'appareil utilisé et la zone géographique pour mesurer l'impact réel de vos supports." },
      ]
    : [
        { title: "Instant HD generation", desc: "Generate crisp vector QR codes ready for print (flyers, shop windows, packaging) or digital display." },
        { title: "Editable destinations", desc: "Change the destination URL anytime without reprinting your physical marketing materials." },
        { title: "Branded customization", desc: "Embed your logo, pick brand colors and patterns so the code feels like part of your identity." },
        { title: "Scan analytics", desc: "Track scans by day, device type and country to measure the real performance of printed assets." },
      ];

  const useCases = isFr
    ? [
        { title: "Restaurants & menus", desc: "Affichez un QR code à table pour ouvrir votre menu digital ou votre page de commande WhatsApp." },
        { title: "Commerce physique", desc: "Placez un QR code en caisse pour diriger les clients vers votre boutique en ligne ou votre programme fidélité." },
        { title: "Événements", desc: "Badges, tickets et roll-ups : un scan pour l'inscription, l'accès au programme ou le feedback." },
      ]
    : [
        { title: "Restaurants & menus", desc: "Put a QR code on tables to open your digital menu or a WhatsApp ordering flow instantly." },
        { title: "Retail stores", desc: "Place codes at checkout to send customers to your online store or loyalty program." },
        { title: "Events", desc: "Badges, tickets and banners: one scan for registration, agenda access or feedback forms." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "QR CODES DYNAMIQUES" : "DYNAMIC QR CODES"}
      icon={QrCode}
      accent="var(--pz-violet)"
      title={isFr ? "Le pont entre le monde physique et le digital." : "The bridge between physical and digital."}
      subtitle={isFr
        ? "Transformez chaque support imprimé en point de contact intelligent. Créez, personnalisez et suivez vos QR codes sans jamais réimprimer."
        : "Turn every printed asset into a smart touchpoint. Create, brand and track QR codes without ever reprinting a flyer."}
      ctaLabel={isFr ? "Créer un QR code gratuit" : "Create a QR code free"}
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Une URL imprimée ne change plus jamais" : "Printed URLs are frozen forever",
        text: isFr
          ? "Vous imprimez 5 000 flyers avec une adresse et, six mois plus tard, la campagne change. Sans QR code dynamique, tout le stock part à la poubelle."
          : "You print 5,000 flyers with one address, then the campaign changes six months later. Without dynamic codes, the whole batch goes in the bin.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un code, une infinité de destinations" : "One code, unlimited destinations",
        text: isFr
          ? "Le QR code pointe vers une redirection Blipzy que vous contrôlez. Changez la cible, activez une campagne saisonnière ou coupez un lien expiré, sans toucher à vos supports."
          : "The code points to a Blipzy redirect you control. Swap the target, launch a seasonal campaign or retire an expired link without reprinting anything.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "TOUT CE QU'IL FAUT POUR VOS SCANS" : "EVERYTHING YOUR SCANS NEED"}
      useCases={useCases}
      useCasesTitle={isFr ? "OÙ L'UTILISER" : "WHERE IT WORKS"}
      bottomTitle={isFr ? "Vos supports méritent mieux qu'un code pixélisé." : "Your print deserves better than a blurry code."}
      bottomText={isFr ? "Générez vos premiers QR codes en moins d'une minute." : "Generate your first QR codes in under a minute."}
      bottomCta={isFr ? "Créer mon QR code" : "Create my QR code"}
    />
  );
}
