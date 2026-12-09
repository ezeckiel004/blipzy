"use client";

import React from "react";
import { Calendar } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function EventsCommunitiesPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Signalétique intelligente", desc: "Mettez à jour la destination du QR code en coulisses pendant que les visiteurs scannent." },
        { title: "Inscriptions & émargement", desc: "Formulaires fluides sur smartphone pour valider les présences et collecter les emails." },
        { title: "Partage de fichiers & slides", desc: "Distribuez les présentations PDF des conférenciers et les photos via des liens protégés." },
        { title: "Zéro réimpression", desc: "Un seul code imprimé sur badges et affiches, réutilisé avant, pendant et après l'événement." },
      ]
    : [
        { title: "Dynamic venue signage", desc: "Update the destination link behind physical banners in real time as stages change." },
        { title: "RSVP & check-in forms", desc: "Mobile-optimized forms to confirm attendance, dietary preferences and contact details." },
        { title: "High-speed asset sharing", desc: "Distribute speaker decks, photo galleries and certificates securely." },
        { title: "Zero reprints", desc: "One code printed on badges and signage, reused before, during and after the event." },
      ];

  const useCases = isFr
    ? [
        { title: "Conférences", desc: "Programme en direct, accès aux slides et collecte de feedback depuis un seul QR code." },
        { title: "Meetups & communautés", desc: "Un formulaire d'inscription réutilisé à chaque édition, avec un lien court mémorable." },
        { title: "Festivals & salons", desc: "Billetterie, plan du site et galerie photo accessibles au scan, sans application." },
      ]
    : [
        { title: "Conferences", desc: "Live agenda, slide access and feedback collection from a single QR code." },
        { title: "Meetups & communities", desc: "One registration form reused every edition, behind a memorable short link." },
        { title: "Festivals & expos", desc: "Ticketing, site map and photo gallery available on scan, with no app." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "ÉVÉNEMENTS & COMMUNAUTÉS" : "EVENTS & COMMUNITIES"}
      icon={Calendar}
      accent="var(--pz-amber)"
      title={isFr ? "Distribuez vos programmes et facilitez vos inscriptions." : "Distribute event information, resources and registration forms."}
      subtitle={isFr
        ? "Connectez vos participants en temps réel : QR codes dynamiques sur vos roll-ups, formulaires de billetterie et partage des présentations post-événement."
        : "Engage attendees seamlessly: editable banner QR codes, quick RSVP forms, and downloadable keynote slides accessible in one click."}
      ctaLabel={isFr ? "Créer un événement avec Blipzy" : "Launch your event with Blipzy"}
      problem={{
        tag: isFr ? "LE CHAOS ORGANISATIONNEL" : "EVENT COORDINATION HEADACHES",
        title: isFr ? "Un changement de speaker et tout est périmé" : "One speaker change and everything is stale",
        text: isFr
          ? "Les programmes imprimés deviennent obsolètes au premier changement de speaker, les files d'attente à l'entrée s'allongent et les participants perdent les liens dispersés dans les chats."
          : "Static printed banners turn useless when schedules shift, manual entry desks create long queues, and presentation links get lost across messaging channels.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un QR code, trois vies" : "One QR code, three lives",
        text: isFr
          ? "Un QR code unique imprimé sur vos badges et affiches : redirigez vers l'inscription avant l'événement, le programme en direct pendant, et les photos et slides après l'événement sans rien réimprimer."
          : "A single dynamic QR code printed on badges and signage: route to ticketing beforehand, live agenda during the show, and slides & photos afterward without reprinting.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "CONÇU POUR ANIMER VOS RASSEMBLEMENTS" : "BUILT FOR MEMORABLE GATHERINGS"}
      useCases={useCases}
      useCasesTitle={isFr ? "FORMATS QUI MARCHENT" : "FORMATS THAT WORK"}
      bottomTitle={isFr ? "Votre prochain événement, sans file d'attente." : "Your next event, without the queue."}
      bottomText={isFr ? "Prêt en quelques minutes, même à 48 h du jour J." : "Set up in minutes, even 48 hours before the doors open."}
      bottomCta={isFr ? "Créer un événement avec Blipzy" : "Launch your event with Blipzy"}
    />
  );
}
