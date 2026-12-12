"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { DetailPage } from "@/components/public/DetailPage";
import { useLanguage } from "@/lib/LanguageContext";

export default function EducationPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const benefits = isFr
    ? [
        { title: "Mode examen sécurisé", desc: "Détection de changement d'onglet, minuteur strict et verrouillage de session." },
        { title: "QR codes pour amphithéâtres", desc: "Affichez un QR sur vos diapositives pour distribuer instantanément vos polycopiés à 300 étudiants." },
        { title: "Collecte des travaux sans papier", desc: "Récupérez devoirs, présences et avis étudiants dans un tableau central." },
        { title: "Aucun compte pour les étudiants", desc: "Un lien suffit pour consulter un cours, s'inscrire ou rendre un devoir." },
      ]
    : [
        { title: "Proctored exam mode", desc: "Enforce fullscreen, track tab-blur events and set unalterable timers." },
        { title: "Lecture hall QR codes", desc: "Display a code on slides so 300+ students can scan and download the syllabus instantly." },
        { title: "Paperless submissions", desc: "Collect homework, attendance logs and student feedback in one place." },
        { title: "No student accounts needed", desc: "A single link is enough to read a syllabus, register or submit work." },
      ];

  const useCases = isFr
    ? [
        { title: "Amphithéâtres", desc: "Projetez un QR code pour que toute la salle accède au support du cours en une seconde." },
        { title: "Évaluations à distance", desc: "Un examen chronométré et surveillé (dès le forfait Pro), avec journal d'infractions et export CSV." },
        { title: "Vie de campus", desc: "Inscriptions aux ateliers, sondages de satisfaction et formulaires administratifs." },
      ]
    : [
        { title: "Lecture halls", desc: "Project one QR code so the whole room reaches the class material in a second." },
        { title: "Remote assessments", desc: "A timed, proctored exam (from Pro plan), with violation logs and CSV export." },
        { title: "Campus life", desc: "Workshop sign-ups, satisfaction surveys and administrative forms." },
      ];

  return (
    <DetailPage
      eyebrow={isFr ? "ÉDUCATION & UNIVERSITÉS" : "SCHOOLS & EDUCATORS"}
      icon={GraduationCap}
      accent="var(--pz-emerald)"
      title={isFr ? "Partagez vos cours et sécurisez vos évaluations." : "Share learning resources and run secure assessments."}
      subtitle={isFr
        ? "Des supports pédagogiques lourds accessibles via QR codes aux formulaires d'inscription et évaluations surveillées avec le Mode Examen."
        : "Distribute course syllabi, collect student assignments, and conduct locked assessments with BLIPZY's integrated Exam Mode."}
      ctaLabel={isFr ? "Créer un compte enseignant" : "Get started for education"}
      problem={{
        tag: isFr ? "LES CONTRAINTES ACADÉMIQUES" : "ACADEMIC BOTTLENECKS",
        title: isFr ? "Des portails lourds, des fichiers bloqués" : "Heavy portals, blocked files",
        text: isFr
          ? "Les plateformes universitaires traditionnelles sont complexes, les fichiers de cours volumineux bloquent sur WhatsApp, et les évaluations à distance manquent cruellement de garanties d'intégrité."
          : "Legacy campus portals are difficult to navigate on mobile, syllabus files exceed chat attachment limits, and remote quizzes suffer from uncontrolled browser tab switching.",
      }}
      solution={{
        tag: isFr ? "LA SOLUTION BLIPZY" : "THE BLIPZY SOLUTION",
        title: isFr ? "Un campus léger, du QR code à l'examen" : "A light campus, from QR code to exam",
        text: isFr
          ? "Un écosystème rapide : QR codes projetés en amphi pour télécharger les cours, formulaires réactifs pour les devoirs et Mode Examen avec verrouillage du plein écran pour des contrôles transparents."
          : "A lightweight campus hub: dynamic QR codes projected in lecture halls, responsive form submissions for homework, and anti-cheating Exam Mode with fullscreen lockdown.",
      }}
      benefits={benefits}
      benefitsTitle={isFr ? "OUTILS PENSÉS POUR LE CORPS ENSEIGNANT" : "TAILORED FOR FACULTY & STUDENTS"}
      useCases={useCases}
      useCasesTitle={isFr ? "SUR LE TERRAIN" : "IN THE FIELD"}
      bottomTitle={isFr ? "Un semestre plus simple commence ici." : "A simpler semester starts here."}
      bottomText={isFr ? "Compte enseignant gratuit, sans installation pour les étudiants." : "Free educator account, nothing for students to install."}
      bottomCta={isFr ? "Créer un compte enseignant" : "Get started for education"}
    />
  );
}
