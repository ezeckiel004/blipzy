"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function ExamModeProductPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Minuteur & soumission d'office", desc: "Définissez une durée limite en minutes : à la fin du compte à rebours, la copie est envoyée automatiquement." },
        { title: "Verrouillage plein écran & onglets", desc: "Force le plein écran et détecte chaque sortie d'onglet ou perte de focus vers une autre fenêtre." },
        { title: "Blocage copier-coller & clic droit", desc: "Empêche la copie des énoncés et le collage de réponses externes pendant toute la durée de l'épreuve." },
        { title: "Journal d'infractions & export CSV", desc: "Consultez la durée réelle, le nombre de sorties d'onglet et les disqualifications automatiques pour chaque copie." },
      ]
    : [
        { title: "Timer & auto-submit", desc: "Set a strict minute countdown: when time expires, the participant's responses are submitted automatically." },
        { title: "Fullscreen & tab-switch detection", desc: "Enforces fullscreen mode and logs every tab switch or window blur event during the test." },
        { title: "Copy-paste & right-click lock", desc: "Prevents copying questions or pasting external answers throughout the assessment." },
        { title: "Violation logs & CSV export", desc: "Review exact completion duration, tab-switch counts and auto-disqualifications for every submission." },
      ];

  const useCases = isFr
    ? [
        { title: "Écoles & universités", desc: "Organisez des évaluations en ligne chronométrées avec un lien unique par classe." },
        { title: "Centres de formation", desc: "Certifiez vos apprenants avec un examen paramétré en quelques minutes." },
        { title: "Recrutement", desc: "Testez les compétences des candidats en amont avec un test technique ou logique." },
      ]
    : [
        { title: "Schools & universities", desc: "Run timed online assessments with a unique link per class." },
        { title: "Training centers", desc: "Certify your learners with an exam configured in minutes." },
        { title: "Recruiting", desc: "Screen candidates upfront with a technical or reasoning test." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "MODE EXAMEN" : "EXAM MODE"}
      icon={GraduationCap}
      accent="var(--pz-rose)"
      title={isFr ? "Évaluez en ligne, sans tricherie." : "Assess online, without the leaks."}
      subtitle={isFr
        ? "Transformez vos questionnaires en examens chronométrés et surveillés (inclus dès le forfait Pro). Partagez un lien, suivez les infractions et exportez les copies."
        : "Turn questionnaires into timed, proctored exams (included from Pro plan). Share one link, monitor violations and export submissions."}
      ctaLabel={isFr ? "Tester le Mode Examen (Pro)" : "Try Exam Mode (Pro)"}
      ctaHref="/register?plan=pro"
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Évaluer à distance est fragile" : "Remote assessment is fragile",
        text: isFr
          ? "Un PDF envoyé par email, des réponses qui arrivent en retard, aucune visibilité sur les recherches externes : l'épreuve est facile à contourner."
          : "A PDF sent by email, late submissions and zero visibility on tab switching: remote tests are easy to game.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un examen chronométré sous surveillance" : "A timed, proctored exam",
        text: isFr
          ? "Un minuteur démarre dès l'ouverture, le plein écran et le blocage copier-coller s'activent, et chaque sortie d'onglet est journalisée jusqu'à l'export CSV des résultats."
          : "A countdown starts immediately, fullscreen and copy-paste guards lock in, and every tab switch is logged right into your CSV export.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "UNE ÉVALUATION SOLIDE" : "A SOLID ASSESSMENT"}
      useCases={useCases}
      useCasesTitle={isFr ? "POUR QUI" : "WHO IT'S FOR"}
      bottomTitle={isFr ? "Organisez votre prochain examen en ligne." : "Run your next exam online."}
      bottomText={isFr ? "Inclus dès le forfait Pro (30 jours d'essai gratuit). Aucune installation pour les candidats." : "Included from the Pro plan (30-day free trial). No install for candidates."}
      bottomCta={isFr ? "Tester le forfait Pro" : "Start Pro trial"}
      bottomHref="/register?plan=pro"
    />
  );
}
