"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function FreelancersPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Un slug personnel", desc: "Un lien court unique à mettre en bio, en signature email et sur vos propositions commerciales." },
        { title: "Kits médias sous mot de passe", desc: "Livrez vos gros fichiers et vos assets à un sponsor sans exposer le lien publiquement." },
        { title: "Statistiques vérifiables", desc: "Prouvez votre audience avec des chiffres de clics réels, exportables dans un dossier commercial." },
        { title: "Expiration automatique", desc: "Un accès client qui se ferme tout seul une fois la mission terminée." },
      ]
    : [
        { title: "A personal slug", desc: "One short link for your bio, email signature and proposals." },
        { title: "Password-locked media kits", desc: "Deliver heavy files and assets to a sponsor without exposing the link publicly." },
        { title: "Auditable analytics", desc: "Prove your audience with real click numbers you can export into a pitch deck." },
        { title: "Automatic expiry", desc: "Client access that closes itself once the project is delivered." },
      ];

  const useCases = isFr
    ? [
        { title: "Créateurs de contenu", desc: "Un point d'entrée unique vers votre portfolio, vos tarifs et votre kit presse." },
        { title: "Designers & développeurs", desc: "Livrez les maquettes et les builds dans un espace propre, protégé et daté." },
        { title: "Consultants", desc: "Partagez études de cas et propositions avec un lien qui renvoie une image professionnelle." },
      ]
    : [
        { title: "Content creators", desc: "One entry point for your portfolio, rates and press kit." },
        { title: "Designers & developers", desc: "Deliver mockups and builds in a tidy, protected, timestamped space." },
        { title: "Consultants", desc: "Share case studies and proposals through a link that signals professionalism." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "INDÉPENDANTS & CRÉATEURS" : "FREELANCERS & CREATORS"}
      icon={Sparkles}
      accent="var(--pz-violet)"
      title={isFr ? "Centralisez vos ressources et distribuez votre contenu." : "Centralize resources and distribute content efficiently."}
      subtitle={isFr
        ? "Offrez à vos clients, partenaires et sponsors une interface épurée sans publicité pour accéder à vos portfolios et kits médias."
        : "Give sponsors, clients and collaborators a premium, ad-free experience for accessing your media kits, rate cards and deliverables."}
      ctaLabel={isFr ? "Démarrer gratuitement" : "Get started free"}
      problem={{
        tag: isFr ? "LA DISPERSION DES PLATEFORMES" : "TOOL FRAGMENTATION",
        title: isFr ? "Des outils lents, bardés de publicité" : "Slow tools buried in ads",
        text: isFr
          ? "Les outils de bio classiques sont lents, bardés de bannières publicitaires et ne permettent pas de transférer de gros fichiers de travail sous mot de passe."
          : "Generic bio link tools are slow, display third-party advertisements, and fail to support heavy password-locked project delivery.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Votre espace, sans distraction" : "Your space, without distractions",
        text: isFr
          ? "Un lien court personnel, des kits médias sécurisés par mot de passe et des statistiques vérifiables pour prouver votre audience à vos sponsors."
          : "A custom personal slug, password-locked deliverables, and auditable analytics to prove engagement to potential sponsors.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "VOTRE MARQUE PERSONNELLE, MIEUX SERVIE" : "YOUR PERSONAL BRAND, BETTER SERVED"}
      useCases={useCases}
      useCasesTitle={isFr ? "POUR VOTRE PROFIL" : "FOR YOUR PROFILE"}
      bottomTitle={isFr ? "Un seul lien pour tout votre travail." : "One link for all your work."}
      bottomText={isFr ? "Gratuit pour démarrer, prêt en deux minutes." : "Free to start, ready in two minutes."}
      bottomCta={isFr ? "Démarrer gratuitement" : "Get started free"}
    />
  );
}
