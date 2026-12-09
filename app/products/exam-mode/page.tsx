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
        { title: "Minuteur et verrouillage", desc: "Définissez une durée, bloquez la sortie d'onglet et empêchez les soumissions tardives automatiquement." },
        { title: "Banque de questions", desc: "Réutilisez vos questions d'une session à l'autre et générez des variantes pour limiter la triche." },
        { title: "Correction instantanée", desc: "Les QCM sont notés à la soumission ; les résultats sont disponibles immédiatement pour les étudiants." },
        { title: "Analyse par question", desc: "Repérez les questions trop difficiles ou ambiguës grâce aux taux de réussite détaillés." },
      ]
    : [
        { title: "Timer & tab lock", desc: "Set a duration, block tab switching and prevent late submissions automatically." },
        { title: "Question bank", desc: "Reuse your questions across sessions and generate variants to reduce cheating." },
        { title: "Instant grading", desc: "Multiple-choice questions are scored on submit, with results available immediately." },
        { title: "Per-question analytics", desc: "Spot questions that are too hard or ambiguous through detailed success rates." },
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
        ? "Transformez vos questionnaires en examens chronométrés et sécurisés. Partagez un lien, suivez la progression, corrigez automatiquement."
        : "Turn questionnaires into timed, secure exams. Share one link, monitor progress and grade automatically."}
      ctaLabel={isFr ? "Créer un examen" : "Create an exam"}
      problem={{
        tag: isFr ? "LE PROBLÈME" : "THE PROBLEM",
        title: isFr ? "Évaluer à distance est fragile" : "Remote assessment is fragile",
        text: isFr
          ? "Un PDF envoyé par email, des réponses qui arrivent en retard, des notes calculées à la main : le processus est lent et facile à contourner."
          : "A PDF sent by email, late submissions and hand-computed grades: the process is slow and easy to game.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un examen chronométré, une correction auto" : "A timed exam with automatic grading",
        text: isFr
          ? "Chaque candidat reçoit un lien unique, un minuteur démarre au premier affichage et les QCM sont notés instantanément. Vous récupérez les résultats prêts à publier."
          : "Each candidate gets a unique link, a timer starts on first view and multiple-choice answers are scored instantly. Results come out ready to publish.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "UNE ÉVALUATION SOLIDE" : "A SOLID ASSESSMENT"}
      useCases={useCases}
      useCasesTitle={isFr ? "POUR QUI" : "WHO IT'S FOR"}
      bottomTitle={isFr ? "Organisez votre prochain examen en ligne." : "Run your next exam online."}
      bottomText={isFr ? "Pas d'installation pour les candidats : un lien suffit." : "No install for candidates: a link is enough."}
      bottomCta={isFr ? "Créer mon examen" : "Create my exam"}
    />
  );
}
