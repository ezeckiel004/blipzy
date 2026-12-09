"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhatsAppMerchantsPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Catalogue PDF allégé", desc: "Un seul lien qui remplace les dizaines de photos compressées envoyées à chaque conversation." },
        { title: "Formulaire de commande", desc: "L'acheteur confirme nom, ville, téléphone et articles en quelques secondes, sans vocal." },
        { title: "Liens courts de marque", desc: "Une adresse propre à copier en un geste dans vos messages et vos statuts WhatsApp." },
        { title: "Suivi des ouvertures", desc: "Voyez combien de clients ont réellement ouvert votre catalogue avant de relancer." },
      ]
    : [
        { title: "Lightweight PDF catalog", desc: "One link replaces the dozens of compressed photos pasted into every conversation." },
        { title: "Order intake form", desc: "Buyers confirm name, city, phone and items in seconds, no voice notes needed." },
        { title: "Branded short links", desc: "A clean address you can paste into chats and status updates with one tap." },
        { title: "Open tracking", desc: "See how many customers actually opened your catalog before you follow up." },
      ];

  const useCases = isFr
    ? [
        { title: "Vendeur de vêtements", desc: "Envoyez le catalogue, recevez la commande structurée, relancez uniquement les indécis." },
        { title: "Vente de repas", desc: "Un formulaire avec choix du plat, quantité et adresse de livraison pour chaque service." },
        { title: "Cosmétiques & accessoires", desc: "Un lien unique par collection, réutilisé dans vos statuts et vos groupes clients." },
      ]
    : [
        { title: "Clothing reseller", desc: "Send the catalog, receive a structured order, follow up only with the undecided." },
        { title: "Food sales", desc: "One form with dish choice, quantity and delivery address for every service." },
        { title: "Cosmetics & accessories", desc: "One link per collection, reused across statuses and customer groups." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "COMMERÇANTS WHATSAPP" : "WHATSAPP MERCHANTS"}
      icon={MessageCircle}
      accent="var(--pz-emerald)"
      title={isFr ? "Organisez vos liens et simplifiez vos ventes WhatsApp." : "Organize links and simplify sales through WhatsApp."}
      subtitle={isFr
        ? "Transformez vos échanges WhatsApp en un canal de vente rapide et structuré grâce aux formulaires de commande et aux catalogues allégés."
        : "Transform WhatsApp chats into a structured, high-conversion sales channel with mobile-first order forms and lightweight catalog links."}
      ctaLabel={isFr ? "Tester gratuitement 30 jours" : "Start 30-day free trial"}
      problem={{
        tag: isFr ? "LA FRICTION DES MESSAGES" : "THE CHAT FRICTION",
        title: isFr ? "Dix questions pour une seule commande" : "Ten questions for a single order",
        text: isFr
          ? "Les clients posent 10 questions sur le prix, demandent des photos, envoient des adresses incomplètes dans des messages vocaux inaudibles et abandonnent la commande."
          : "Customers ask endless pricing questions, receive compressed photos, and send voice notes with incomplete addresses, resulting in lost sales.",
      }}
      solution={{
        tag: isFr ? "LE FLUX DE VENTE BLIPZY" : "THE BLIPZY WORKFLOW",
        title: isFr ? "Catalogue + commande en deux liens" : "Catalog plus order in two links",
        text: isFr
          ? "Envoyez 1 lien vers votre catalogue PDF et 1 lien vers un formulaire de commande où l'acheteur saisit son nom, sa ville, son téléphone et ses articles choisis."
          : "Send 1 clean link to your PDF lookbook and 1 order intake form where buyers confirm address, phone and items in seconds.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "PENSÉ POUR VENDRE EN CHAT" : "BUILT FOR SELLING IN CHAT"}
      useCases={useCases}
      useCasesTitle={isFr ? "PROFILS QUI EN PROFITENT" : "WHO BENEFITS MOST"}
      bottomTitle={isFr ? "Arrêtez de vendre au message près." : "Stop selling message by message."}
      bottomText={isFr ? "Votre boutique WhatsApp structurée en moins de 10 minutes." : "Your structured WhatsApp store in under 10 minutes."}
      bottomCta={isFr ? "Tester gratuitement 30 jours" : "Start 30-day free trial"}
    />
  );
}
