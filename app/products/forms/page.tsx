"use client";

import React from "react";
import { ClipboardList } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function FormsProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Constructeur par blocs", desc: "Champs texte, choix multiples, upload, notation : composez votre formulaire par glisser-déposer." },
        { title: "Un lien court par formulaire", desc: "Partagez un lien Blipzy court sur WhatsApp, en bio ou en QR code, et collectez des réponses immédiatement." },
        { title: "Réponses en temps réel", desc: "Consultez les soumissions dans un tableau clair, exportez-les en CSV et recevez une notification à chaque envoi." },
        { title: "Anti-spam inclus", desc: "Protection par honeypot, limitation de débit et champs obligatoires pour des données propres." },
      ]
    : [
        { title: "Block-based builder", desc: "Text, multiple choice, file upload, rating: compose your form with drag and drop." },
        { title: "A short link per form", desc: "Share a compact Blipzy link in WhatsApp, bios or QR codes and start collecting answers instantly." },
        { title: "Live responses", desc: "Browse submissions in a clean table, export to CSV and get notified on every new entry." },
        { title: "Spam protection built in", desc: "Honeypot guards, rate limiting and required fields keep your data clean." },
      ];

  const useCases = isFr
    ? [
        { title: "Prise de commande", desc: "Un formulaire simple partagé sur WhatsApp pour enregistrer produits, tailles et adresses de livraison." },
        { title: "Sondages & feedback", desc: "Collectez la satisfaction client après une livraison avec un lien court facile à envoyer." },
        { title: "Inscriptions", desc: "Gérez les inscriptions à un atelier, une formation ou un événement sans tableur manuel." },
      ]
    : [
        { title: "Order intake", desc: "A simple form shared on WhatsApp to capture products, sizes and delivery addresses." },
        { title: "Surveys & feedback", desc: "Collect post-delivery satisfaction with a short link that's effortless to send." },
        { title: "Registrations", desc: "Handle workshop, course or event sign-ups without a messy manual spreadsheet." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "FORMULAIRES INTELLIGENTS" : "SMART FORMS"}
      icon={ClipboardList}
      accent="var(--pz-emerald)"
      title={isFr ? "Collectez sans friction." : "Collect without friction."}
      subtitle={isFr
        ? "Créez des formulaires élégants, partagez-les avec un lien court et recevez des réponses structurées, prêtes à exploiter."
        : "Build elegant forms, share them with a short link and collect structured answers that are ready to use."}
      ctaLabel={isFr ? "Créer un formulaire" : "Create a form"}
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Les réponses arrivent en désordre" : "Answers arrive messy",
        text: isFr
          ? "Entre les messages vocaux, les captures d'écran et les réponses éparpillées dans plusieurs conversations, reconstituer une commande devient un casse-tête."
          : "Between voice notes, screenshots and replies scattered across chats, rebuilding a single order turns into a puzzle.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Une structure claire dès la collecte" : "Structure from the very first field",
        text: isFr
          ? "Chaque formulaire impose le bon format à la source. Vous récupérez des données homogènes, exportables et reliées à votre analyse de clics."
          : "Every form enforces the right format at the source. You get consistent data, exportable and connected to your click analytics.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "UN FORMULAIRE QUI TRAVAILLE POUR VOUS" : "A FORM THAT WORKS FOR YOU"}
      useCases={useCases}
      useCasesTitle={isFr ? "CAS D'USAGE" : "USE CASES"}
      bottomTitle={isFr ? "Votre premier formulaire est à un clic." : "Your first form is one click away."}
      bottomText={isFr ? "Gratuit, sans carte bancaire, prêt en quelques minutes." : "Free, no credit card, ready in a few minutes."}
      bottomCta={isFr ? "Créer mon formulaire" : "Create my form"}
    />
  );
}
