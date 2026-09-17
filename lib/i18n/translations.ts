export type Language = "fr" | "en";

export interface TranslationSchema {
  common: {
    backToHome: string;
    loading: string;
    or: string;
  };
  nav: {
    home: string;
    features: string;
    solutions: string;
    pricing: string;
    login: string;
    signup: string;
    myAccount: string;
    language: string;
    switchLanguage: string;
  };
  hero: {
    badge: string;
    headline_1: string;
    headline_2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
    mockupProPlan: string;
    mockupTotalInteractions: string;
    mockupMonthlyGrowth: string;
    mockupTrafficSources: string;
    mockupLive: string;
    mockupQrScans: string;
    mockupDirect: string;
    mockupDemoEvent: string;
    mockupTabRegister: string;
    mockupTabPdf: string;
    mockupTabBadge: string;
    mockupStatusOpen: string;
    mockupStatusActive: string;
    mockupPoweredBy: string;
    mockupDynamicQr: string;
    mockupDynamicQrDesc: string;
    mockupDownloadQr: string;
    mockupExpressCreate: string;
    mockupExpressCreateDesc: string;
  };
  featuresPillars: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    card1Badge: string;
    card1Title: string;
    card1Desc: string;
    card1LongUrl: string;
    card1Ready: string;
    card1Footer: string;
    card2Badge: string;
    card2Title: string;
    card2Desc: string;
    card2DemoName: string;
    card2DemoSub: string;
    card2Footer: string;
    card3Badge: string;
    card3Title: string;
    card3Desc: string;
    card3DemoName: string;
    card3DemoSub: string;
    card3Protected: string;
    card3Footer: string;
    card4Badge: string;
    card4Title: string;
    card4Desc: string;
    card4DemoField1: string;
    card4DemoType1: string;
    card4DemoField2: string;
    card4Footer: string;
    learnMore: string;
  };
  workflow: {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Headline: string;
    step1Desc: string;
    step2Title: string;
    step2Headline: string;
    step2Desc: string;
    step3Title: string;
    step3Headline: string;
    step3Desc: string;
    step4Title: string;
    step4Headline: string;
    step4Desc: string;
    stepIndicator: (step: number) => string;
    activeBadge: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    faqBadge: string;
    faqTitle: string;
    plans: {
      free: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        cta: string;
        features: string[];
      };
      starter: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        cta: string;
        features: string[];
      };
      pro: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        cta: string;
        features: string[];
      };
      business: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        cta: string;
        features: string[];
      };
    };
    faqs: Array<{ q: string; a: string }>;
  };
  finalCta: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    guarantee: string;
  };
  footer: {
    brandDesc: string;
    tagline: string;
    colProduct: string;
    shortLinks: string;
    qrCodes: string;
    fileSharing: string;
    onlineForms: string;
    pricingPlans: string;
    colSolutions: string;
    localBusiness: string;
    eventsCommunities: string;
    agenciesCreators: string;
    schoolsNGOs: string;
    colCompany: string;
    about: string;
    contactSupport: string;
    privacy: string;
    terms: string;
    allRightsReserved: string;
    designedFor: string;
    goToApp: string;
  };
  featuresPage: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    cta: string;
  };
  solutionsPage: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaCard: string;
    items: Array<{
      title: string;
      desc: string;
      badge: string;
    }>;
  };
  login: {
    title: string;
    noAccount: string;
    signUpFree: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    forgotPassword: string;
    submit: string;
    submitting: string;
    legalNote: string;
    invalidCredentials: string;
  };
  register: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordMinLength: string;
    freeBenefit: string;
    submit: string;
    submitting: string;
    hasAccount: string;
    logIn: string;
    errorGeneric: string;
  };
  forgotPassword: {
    backToLogin: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: (email: string) => string;
    backToLoginBtn: string;
    errorGeneric: string;
  };
  verifyEmail: {
    backToLogin: string;
    title: string;
    subtitle: (email: string) => string;
    emailLabel: string;
    codeLabel: string;
    codePlaceholder: string;
    submit: string;
    submitting: string;
    noCodeReceived: string;
    resend: string;
    resending: string;
    resendSuccess: string;
    verifySuccess: string;
    codeLengthError: string;
    codeInvalidError: string;
  };

  // Dashboard Translations
  dashboardNav: {
    overview: string;
    links: string;
    qrCodes: string;
    files: string;
    forms: string;
    analytics: string;
    team: string;
    workspaceSettings: string;
    billing: string;
    help: string;
    sectionMain: string;
    sectionWorkspace: string;
    sectionAccount: string;
    searchPlaceholder: string;
    searchHint: string;
    searchEmpty: string;
    searchSearching: string;
    searchPages: string;
    searchActions: string;
    searchLinks: string;
    searchQr: string;
    searchFiles: string;
    searchForms: string;
    quickActions: string;
    newLink: string;
    newQr: string;
    uploadFile: string;
    newForm: string;
    notifications: string;
    noNotifications: string;
    profile: string;
    logout: string;
    workspace: (name: string) => string;
    planTag: (plan: string) => string;
    upgradeTitle: (plan: string) => string;
    upgradeDesc: (plan: string) => string;
    upgradeBtn: string;
    lockedAlert: (label: string, badge: string) => string;
    expandSidebar: string;
    collapseSidebar: string;
    createAction: string;
    viewAllResults: string;
    recentSearches: string;
    userGreeting: string;
  };
  dashboardOverview: {
    greeting: (name: string) => string;
    subtitle: string;
    today: string;
    days7: string;
    days30: string;
    createBtn: string;
    totalInteractions: string;
    activeLinks: string;
    activeQr: string;
    sharedFiles: string;
    onlineForms: string;
    timelineTitle: string;
    timelineSubtitle: string;
    tabAll: string;
    tabClicks: string;
    tabScans: string;
    tabDownloads: string;
    tabSubmissions: string;
    recentActivity: string;
    recentActivitySubtitle: string;
    viewAll: string;
    noRecentActivity: string;
    growthVsLastMonth: string;
    copySuccess: string;
    quickCreate: string;
    quickCreateDesc: string;
    copyLink: string;
  };
  dashboardBilling: {
    title: string;
    subtitle: string;
    whatsappSupport: string;
    activeFormula: string;
    planPrefix: string;
    activeBadge: string;
    realTimeQuotas: string;
    quotasSubtitle: string;
    availablePlans: string;
    availablePlansSubtitle: string;
    currentPlanBtn: string;
    choosePlanBtn: string;
    popularBadge: string;
    recommendedBadge: string;
    upgradeModalTitle: (plan: string) => string;
    upgradeModalDesc: string;
    paymentMethodLabel: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    submitRequest: string;
    submittingRequest: string;
    requestSuccess: (plan: string) => string;
    requestError: string;
    close: string;
    seats: string;
    unlimited: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  fr: {
    common: {
      backToHome: "Retour à l'accueil",
      loading: "Chargement...",
      or: "ou",
    },
    nav: {
      home: "Accueil",
      features: "Fonctionnalités",
      solutions: "Solutions",
      pricing: "Tarifs",
      login: "Connexion",
      signup: "S'inscrire",
      myAccount: "Mon compte",
      language: "Langue",
      switchLanguage: "Passer en anglais",
    },
    hero: {
      badge: "SaaS de partage & collecte",
      headline_1: "One link.",
      headline_2: "More possibilities.",
      subtitle:
        "Liens courts ultra-rapides, QR codes dynamiques modifiables, partage de fichiers et formulaires sans code — réunis dans un espace de travail simple et sans superflu.",
      ctaPrimary: "Commencer gratuitement",
      ctaSecondary: "Explorer les fonctionnalités",
      benefit1: "Plan gratuit sans CB",
      benefit2: "Redirection < 200 ms",
      benefit3: "Optimisé WhatsApp & mobile",
      mockupProPlan: "PLAN PRO",
      mockupTotalInteractions: "Total Interactions",
      mockupMonthlyGrowth: "+24.6% ce mois",
      mockupTrafficSources: "Sources de trafic",
      mockupLive: "En direct",
      mockupQrScans: "QR Scans (Physique)",
      mockupDirect: "Direct / Bio",
      mockupDemoEvent: "Festival AfroBeat 2026",
      mockupTabRegister: "Inscription & Pass",
      mockupTabPdf: "Programme PDF",
      mockupTabBadge: "Mon E-Badge QR",
      mockupStatusOpen: "Ouvert",
      mockupStatusActive: "Actif",
      mockupPoweredBy: "Propulsé par",
      mockupDynamicQr: "QR Code Dynamique",
      mockupDynamicQrDesc: "Modifiez la destination sans jamais réimprimer vos supports.",
      mockupDownloadQr: "Télécharger SVG / PNG",
      mockupExpressCreate: "Création Express",
      mockupExpressCreateDesc: "Générez un lien court, QR code, formulaire ou fichier en 20 secondes chrono.",
    },
    featuresPillars: {
      badge: "Fonctionnalités clés",
      title: "Quatre capacités fondamentales.",
      titleHighlight: "Un seul abonnement.",
      subtitle:
        "Raccourcisseur d'URL, QR codes dynamiques, partage de fichiers volumineux et création de formulaires sans code.",
      card1Badge: "Raccourcisseur Intelligent",
      card1Title: "Des liens mémorables et ultra-rapides",
      card1Desc:
        "Transformez vos URL à rallonge en liens courts personnalisés (ex: blipzy.com/mon-offre). Redirection instantanée garantie en moins de 200 ms, sans page intermédiaire publicitaire.",
      card1LongUrl: "URL Longue",
      card1Ready: "Prêt à partager",
      card1Footer: "Aperçus soignés sur WhatsApp & SMS",
      card2Badge: "QR Codes Dynamiques",
      card2Title: "Reliez le monde physique et le digital",
      card2Desc:
        "Imprimez vos flyers, cartes de visite, affiches ou menus en toute sérénité. Modifiez la destination du QR code à tout moment sans jamais réimprimer vos supports.",
      card2DemoName: "Menu Restaurant Le Terroir",
      card2DemoSub: "✓ Modifiable 24/7 en 1 clic",
      card2Footer: "Export haute résolution SVG & PNG",
      card3Badge: "Partage de Fichiers Pro",
      card3Title: "Partagez catalogues et documents en toute clarté",
      card3Desc:
        "Uploadez vos PDF, présentations, menus ou visuels. Vos destinataires accèdent à une page épurée, rapide, protégée par mot de passe si vous le souhaitez, sans pub ni pop-up intrusif.",
      card3DemoName: "Catalogue_Collection_2026.pdf",
      card3DemoSub: "18.4 Mo • Expire dans 14 jours",
      card3Protected: "Protégé",
      card3Footer: "Lien de téléchargement direct & traçable",
      card4Badge: "Formulaires Sans Code",
      card4Title: "Collectez des informations sans complexité",
      card4Desc:
        "Créez des fiches d'inscription, formulaires de commande ou sondages en quelques clics. Collectez les réponses en temps réel et exportez-les facilement en CSV/Excel.",
      card4DemoField1: "Nom & Prénom",
      card4DemoType1: "Champ texte",
      card4DemoField2: "Numéro WhatsApp",
      card4Footer: "Export CSV instantané en 1 clic",
      learnMore: "En savoir plus",
    },
    workflow: {
      badge: "Workflow Blipzy",
      title: "Create. Share. Collect. Track.",
      subtitle:
        "Un cheminement en 4 étapes simples pour transformer n'importe quel contenu en ressource traçable.",
      step1Title: "Create",
      step1Headline: "Créez en 20 secondes",
      step1Desc:
        "Collez une URL longue, uploadez un fichier ou composez un formulaire avec nos blocs intuitifs.",
      step2Title: "Share",
      step2Headline: "Partagez n'importe où",
      step2Desc:
        "Diffusez votre lien court sur WhatsApp, imprimez le QR code haute définition sur vos supports.",
      step3Title: "Collect",
      step3Headline: "Collectez les réponses",
      step3Desc:
        "Recevez les soumissions de formulaires, distribuez vos fichiers et enregistrez chaque interaction.",
      step4Title: "Track",
      step4Headline: "Suivez en temps réel",
      step4Desc:
        "Mesurez vos clics, scans QR et téléchargements depuis un tableau de bord lisible et sans jargon.",
      stepIndicator: (step: number) => `Étape ${step} sur 4`,
      activeBadge: "● Actif",
    },
    pricing: {
      badge: "Tarifs clairs en USD",
      title: "Des tarifs adaptés, sans engagement.",
      subtitle: "Commencez gratuitement. Évoluez au rythme de votre activité.",
      popularBadge: "Le plus populaire",
      faqBadge: "Questions fréquentes",
      faqTitle: "Tout ce que vous devez savoir",
      plans: {
        free: {
          name: "Free",
          price: "$0",
          period: "gratuit à vie",
          tagline: "Idéal pour tester la plateforme sans aucun engagement ni carte bancaire.",
          cta: "Commencer gratuitement",
          features: [
            "10 liens courts par mois",
            "10 QR codes dynamiques",
            "1 formulaire actif",
            "5 fichiers partagés (max 25 Mo / fichier)",
            "Rétention des fichiers 7 jours",
            "Statistiques de base (7 jours)",
            "Badge Blipzy discret",
          ],
        },
        starter: {
          name: "Starter",
          price: "$4",
          period: "par mois",
          tagline: "Pour les indépendants, commerçants locaux et professionnels actifs.",
          cta: "Démarrer avec Starter",
          features: [
            "100 liens courts par mois",
            "100 QR codes dynamiques modifiables",
            "5 formulaires en ligne actifs",
            "50 fichiers (max 100 Mo / fichier)",
            "Rétention des fichiers 30 jours",
            "Historique statistique 30 jours",
            "Suppression de la marque Blipzy",
            "Support prioritaire WhatsApp",
          ],
        },
        pro: {
          name: "Pro",
          price: "$12",
          period: "par mois",
          tagline: "Pour les organisateurs réguliers d'événements, créateurs et PME en croissance.",
          cta: "Passer au plan Pro",
          features: [
            "Liens courts ILLIMITÉS",
            "QR codes dynamiques ILLIMITÉS",
            "Formulaires ILLIMITÉS",
            "200 fichiers (max 500 Mo / fichier)",
            "Rétention des fichiers 90 jours",
            "Historique complet + Export CSV",
            "Personnalisation du logo sur QR",
            "Pages de téléchargement personnalisées",
          ],
        },
        business: {
          name: "Business",
          price: "$35",
          period: "par mois",
          tagline: "Pour les agences, associations d'envergure, écoles et structures exigeantes.",
          cta: "Découvrir Business",
          features: [
            "Tout ce qui est dans le plan Pro",
            "3 sièges utilisateurs inclus",
            "Fichiers jusqu'à 1 Go par envoi",
            "Rétention fichiers prolongée",
            "Domaine personnalisé inclus",
            "Statistiques avancées & Export multi-comptes",
            "Support dédié & Onboarding personnalisé",
          ],
        },
      },
      faqs: [
        {
          q: "Pourquoi les prix sont-ils en dollars ($ USD) ?",
          a: "Blipzy utilise le dollar américain comme référence universelle. Vous pouvez payer en toute sécurité avec vos cartes bancaires locales ou internationales et comptes mobiles, avec conversion automatique sans frais cachés.",
        },
        {
          q: "Qu'est-ce qu'un QR code dynamique ?",
          a: "Contrairement à un QR code statique dont le contenu est figé lors de l'impression, un QR code dynamique Blipzy vous permet de modifier l'adresse ou le fichier de destination à tout moment sans réimprimer vos supports.",
        },
        {
          q: "Puis-je changer de formule à tout moment ?",
          a: "Oui, vous pouvez passer d'un forfait Free à un forfait Starter ou Pro à tout instant, ou annuler votre abonnement sans condition.",
        },
        {
          q: "Que se passe-t-il si un fichier expire ?",
          a: "Sur le plan gratuit, les fichiers sont conservés 7 jours avant suppression automatique pour optimiser le stockage. Sur les plans Pro et Business, les durées de rétention sont considérablement étendues.",
        },
      ],
    },
    finalCta: {
      badge: "Prêt à démarrer ?",
      title1: "Ready to share",
      title2: "smarter?",
      subtitle:
        "Rejoignez des centaines de créateurs, commerçants et organisateurs qui simplifient leurs partages et collectes au quotidien.",
      ctaPrimary: "Commencer gratuitement",
      ctaSecondary: "Voir les tarifs",
      guarantee: "Aucune carte bancaire requise • Configuration en 30 secondes",
    },
    footer: {
      brandDesc:
        "La plateforme intelligente pour raccourcir des liens, générer des QR codes dynamiques, partager des fichiers et collecter des formulaires en toute simplicité.",
      tagline: "Infrastructure haute vitesse & anti-fraude",
      colProduct: "Produit",
      shortLinks: "Liens courts",
      qrCodes: "QR codes dynamiques",
      fileSharing: "Partage de fichiers",
      onlineForms: "Formulaires en ligne",
      pricingPlans: "Tarifs & Plans",
      colSolutions: "Solutions",
      localBusiness: "Commerces & PME",
      eventsCommunities: "Événements & Communautés",
      agenciesCreators: "Agences & Créateurs",
      schoolsNGOs: "Écoles & ONG",
      colCompany: "Compagnie",
      about: "À propos",
      contactSupport: "Contact & Support",
      privacy: "Confidentialité",
      terms: "Conditions générales",
      allRightsReserved: "Blipzy Inc. Tous droits réservés.",
      designedFor: "Conçu pour l'Afrique & le monde entier",
      goToApp: "Accéder à l'App",
    },
    featuresPage: {
      badge: "Fonctionnalités complètes",
      title1: "Quatre outils essentiels.",
      title2: "Une seule interface fluide.",
      subtitle:
        "Découvrez en détail comment Blipzy remplace vos multiples abonnements pour partager, collecter et analyser vos contenus.",
      cta: "Créer un compte gratuit",
    },
    solutionsPage: {
      badge: "Cas d'usage",
      title1: "Conçu pour votre activité,",
      title2: "quelle que soit votre échelle.",
      subtitle:
        "Découvrez comment des organisations de toutes tailles utilisent Blipzy pour simplifier leurs partages quotidiens.",
      ctaCard: "Démarrer avec ce cas d'usage",
      items: [
        {
          title: "Commerces & Restaurants",
          desc: "Partagez votre menu via un QR code élégant sans réimpression, recevez des commandes WhatsApp et lancez des offres éphémères.",
          badge: "Commerce local",
        },
        {
          title: "Événements & Communautés",
          desc: "Générez des badges d'accès QR, distribuez le programme PDF et collectez les inscriptions en ligne en quelques minutes.",
          badge: "Événementiel",
        },
        {
          title: "Agences & Créateurs",
          desc: "Suivez précisément les clics de vos campagnes multi-canaux et offrez des redirections ultrarapides à vos clients.",
          badge: "Marketing",
        },
        {
          title: "Écoles, Formations & ONG",
          desc: "Partagez les cours et supports de formation, recueillez les signatures de présence et organisez vos sondages sans friction.",
          badge: "Éducation & Associatif",
        },
      ],
    },
    login: {
      title: "Connexion à Blipzy",
      noAccount: "Pas encore de compte ?",
      signUpFree: "Inscrivez-vous gratuitement",
      emailLabel: "Adresse email",
      emailPlaceholder: "vous@exemple.com",
      passwordLabel: "Mot de passe",
      forgotPassword: "Mot de passe oublié ?",
      submit: "Se connecter",
      submitting: "Connexion en cours...",
      legalNote: "En vous connectant, vous acceptez nos CGU et Politique de confidentialité.",
      invalidCredentials: "Identifiants de connexion invalides.",
    },
    register: {
      title: "Créez votre compte Blipzy",
      subtitle: "Démarrez gratuitement en 30 secondes, sans carte bancaire.",
      nameLabel: "Nom complet ou organisation",
      namePlaceholder: "Ex: Sophie Laurent",
      emailLabel: "Adresse email",
      emailPlaceholder: "vous@exemple.com",
      passwordLabel: "Mot de passe (8+ caractères)",
      passwordMinLength: "Le mot de passe doit contenir au moins 8 caractères.",
      freeBenefit: "Forfait gratuit à vie (10 liens & QR/mois, 1 formulaire)",
      submit: "Créer mon compte",
      submitting: "Création du compte...",
      hasAccount: "Déjà inscrit ?",
      logIn: "Se connecter",
      errorGeneric: "Une erreur est survenue lors de la création du compte.",
    },
    forgotPassword: {
      backToLogin: "Retour à la connexion",
      title: "Mot de passe oublié ?",
      subtitle: "Entrez votre adresse email pour recevoir un lien de réinitialisation sécurisé.",
      emailLabel: "Adresse email",
      emailPlaceholder: "vous@exemple.com",
      submit: "Envoyer le lien",
      submitting: "Envoi en cours...",
      successTitle: "Email envoyé !",
      successDesc: (email: string) =>
        `Si un compte existe pour ${email}, vous recevrez un lien de réinitialisation d'ici quelques instants.`,
      backToLoginBtn: "Revenir à la page de connexion",
      errorGeneric: "Impossible d'envoyer les instructions. Veuillez réessayer.",
    },
    verifyEmail: {
      backToLogin: "Retour à la connexion",
      title: "Vérification de l'email",
      subtitle: (email: string) =>
        `Nous avons envoyé un code de confirmation à 6 chiffres à ${email || "votre adresse"}.`,
      emailLabel: "Adresse email",
      codeLabel: "Code de vérification (6 chiffres)",
      codePlaceholder: "123456",
      submit: "Confirmer et accéder au dashboard",
      submitting: "Validation en cours...",
      noCodeReceived: "Vous n'avez rien reçu ?",
      resend: "Renvoyer un code",
      resending: "Envoi...",
      resendSuccess: "Un nouveau code à 6 chiffres vient d'être envoyé dans votre boîte mail.",
      verifySuccess: "Email validé avec succès ! Redirection vers votre dashboard...",
      codeLengthError: "Veuillez saisir le code complet à 6 chiffres.",
      codeInvalidError: "Code de validation invalide ou expiré.",
    },

    // Dashboard FR
    dashboardNav: {
      overview: "Vue d'ensemble",
      links: "Liens courts",
      qrCodes: "QR Codes",
      files: "Fichiers & Albums",
      forms: "Formulaires",
      analytics: "Statistiques",
      team: "Membres d'équipe",
      workspaceSettings: "Paramètres Workspace",
      billing: "Facturation & Plans",
      help: "Centre d'aide",
      sectionMain: "Principal",
      sectionWorkspace: "Espace de travail",
      sectionAccount: "Compte",
      searchPlaceholder: "Rechercher partout (liens, QR, fichiers, formulaires)...",
      searchHint: "Appuyez sur ⌘K pour rechercher",
      searchEmpty: "Aucun résultat trouvé pour votre recherche.",
      searchSearching: "Recherche en cours...",
      searchPages: "Pages & Navigation",
      searchActions: "Actions Rapides",
      searchLinks: "Liens Courts",
      searchQr: "QR Codes",
      searchFiles: "Fichiers & Albums",
      searchForms: "Formulaires",
      quickActions: "Actions rapides",
      newLink: "Nouveau lien court",
      newQr: "Nouveau QR Code",
      uploadFile: "Partager un fichier / album",
      newForm: "Nouveau formulaire",
      notifications: "Notifications",
      noNotifications: "Aucune notification pour le moment.",
      profile: "Mon profil",
      logout: "Déconnexion",
      workspace: (name: string) => `Espace ${name}`,
      planTag: (plan: string) => `Plan ${plan}`,
      upgradeTitle: (plan: string) =>
        plan === "PRO" ? "Passez à Business" : plan === "STARTER" ? "Passez à Pro" : "Passez à Starter ou Pro",
      upgradeDesc: (plan: string) =>
        plan === "PRO"
          ? "Débloquez le nom de domaine personnalisé et 3 sièges d'équipe."
          : plan === "STARTER"
          ? "Accédez aux membres d'équipe, analytics illimités et QR sans branding."
          : "Débloquez plus de liens, QR dynamiques et la collaboration d'équipe.",
      upgradeBtn: "Mettre à niveau",
      lockedAlert: (label: string, badge: string) =>
        `Le module "${label}" est verrouillé. Passez au forfait ${badge} pour le débloquer.`,
      expandSidebar: "Agrandir le menu",
      collapseSidebar: "Réduire le menu",
      createAction: "Créer",
      viewAllResults: "Voir tous les résultats",
      recentSearches: "Raccourcis suggérés",
      userGreeting: "Connecté",
    },
    dashboardOverview: {
      greeting: (name: string) => `Bonjour, ${name}`,
      subtitle: "Voici l'activité en temps réel de vos liens, QR codes, fichiers et formulaires.",
      today: "Aujourd'hui",
      days7: "7 jours",
      days30: "30 jours",
      createBtn: "Créer",
      totalInteractions: "Total Interactions",
      activeLinks: "Liens Actifs",
      activeQr: "QR Codes",
      sharedFiles: "Fichiers Partagés",
      onlineForms: "Formulaires",
      timelineTitle: "Évolution du trafic",
      timelineSubtitle: "Clics, scans, téléchargements et soumissions",
      tabAll: "Tout",
      tabClicks: "Clics",
      tabScans: "Scans",
      tabDownloads: "Fichiers",
      tabSubmissions: "Formulaires",
      recentActivity: "Dernières créations & partages",
      recentActivitySubtitle: "Vos éléments les plus récents sur Blipzy",
      viewAll: "Tout voir",
      noRecentActivity: "Aucun élément créé pour le moment. Commencez par créer un lien ou un QR code !",
      growthVsLastMonth: "ce mois",
      copySuccess: "Lien copié !",
      quickCreate: "Création Express",
      quickCreateDesc: "Générez une ressource en quelques secondes.",
      copyLink: "Copier le lien",
    },
    dashboardBilling: {
      title: "Facturation & Forfaits",
      subtitle: "Gérez votre abonnement, consultez vos quotas réels et passez au forfait supérieur en toute simplicité.",
      whatsappSupport: "Assistance WhatsApp",
      activeFormula: "Votre formule active",
      planPrefix: "Plan",
      activeBadge: "Actif",
      realTimeQuotas: "Vos quotas d'utilisation en temps réel",
      quotasSubtitle: "Consommation enregistrée sur votre compte ce mois-ci",
      availablePlans: "Choisir un forfait supérieur",
      availablePlansSubtitle: "Débloquez tout le potentiel de Blipzy pour votre activité",
      currentPlanBtn: "Votre formule actuelle",
      choosePlanBtn: "Sélectionner ce forfait",
      popularBadge: "Populaire",
      recommendedBadge: "Recommandé",
      upgradeModalTitle: (plan: string) => `Passer au forfait ${plan}`,
      upgradeModalDesc:
        "Sélectionnez votre mode de paiement préféré. Dès validation, vos quotas seront débloqués instantanément.",
      paymentMethodLabel: "Moyen de paiement",
      whatsappLabel: "Votre numéro WhatsApp (pour confirmation rapide)",
      whatsappPlaceholder: "Ex: +229 97 00 00 00",
      noteLabel: "Message ou demande particulière (optionnel)",
      notePlaceholder: "Précisez toute information utile...",
      submitRequest: "Envoyer ma demande d'activation",
      submittingRequest: "Envoi en cours...",
      requestSuccess: (plan: string) =>
        `Votre demande pour le plan ${plan} a bien été envoyée à l'administrateur ! Vous serez contacté très rapidement.`,
      requestError: "Erreur lors de l'envoi de votre demande. Veuillez réessayer.",
      close: "Fermer",
      seats: "sièges inclus",
      unlimited: "Illimité",
    },
  },

  en: {
    common: {
      backToHome: "Back to Home",
      loading: "Loading...",
      or: "or",
    },
    nav: {
      home: "Home",
      features: "Features",
      solutions: "Solutions",
      pricing: "Pricing",
      login: "Log in",
      signup: "Sign up",
      myAccount: "My account",
      language: "Language",
      switchLanguage: "Switch to French",
    },
    hero: {
      badge: "Smart Share & Collect Suite",
      headline_1: "One link.",
      headline_2: "More possibilities.",
      subtitle:
        "Lightning-fast short links, editable dynamic QR codes, secure file sharing, and no-code forms — united in one clean, clutter-free workspace.",
      ctaPrimary: "Get started — for free!",
      ctaSecondary: "Explore features",
      benefit1: "Free plan, no credit card",
      benefit2: "Redirection < 200 ms",
      benefit3: "Optimized for WhatsApp & mobile",
      mockupProPlan: "PRO PLAN",
      mockupTotalInteractions: "Total Interactions",
      mockupMonthlyGrowth: "+24.6% this month",
      mockupTrafficSources: "Traffic Sources",
      mockupLive: "Live",
      mockupQrScans: "QR Scans (Physical)",
      mockupDirect: "Direct / Bio",
      mockupDemoEvent: "AfroBeat Festival 2026",
      mockupTabRegister: "Registration & Pass",
      mockupTabPdf: "Schedule PDF",
      mockupTabBadge: "My QR E-Badge",
      mockupStatusOpen: "Open",
      mockupStatusActive: "Active",
      mockupPoweredBy: "Powered by",
      mockupDynamicQr: "Dynamic QR Code",
      mockupDynamicQrDesc: "Update the destination anytime without reprinting your materials.",
      mockupDownloadQr: "Download SVG / PNG",
      mockupExpressCreate: "Express Creation",
      mockupExpressCreateDesc: "Generate a short link, QR code, form or file share in under 20 seconds.",
    },
    featuresPillars: {
      badge: "Core Features",
      title: "Four essential capabilities.",
      titleHighlight: "One single subscription.",
      subtitle:
        "URL shortener, dynamic QR codes, high-capacity file sharing, and no-code form builder.",
      card1Badge: "Intelligent Short Links",
      card1Title: "Memorable, lightning-fast links",
      card1Desc:
        "Turn lengthy URLs into clean, branded links (e.g. blipzy.com/my-offer). Guaranteed sub-200ms redirects without intrusive intermediate ad screens.",
      card1LongUrl: "Long URL",
      card1Ready: "Ready to share",
      card1Footer: "Polished rich previews on WhatsApp & SMS",
      card2Badge: "Dynamic QR Codes",
      card2Title: "Bridge the physical and digital worlds",
      card2Desc:
        "Print flyers, business cards, posters, or restaurant menus with total peace of mind. Change the target destination anytime without reprinting anything.",
      card2DemoName: "Bistro Menu Summer 2026",
      card2DemoSub: "✓ Editable 24/7 in 1 click",
      card2Footer: "High-resolution SVG & PNG exports",
      card3Badge: "Pro File Sharing",
      card3Title: "Share catalogs and documents with clarity",
      card3Desc:
        "Upload PDFs, decks, media, or menus. Recipients enjoy a sleek, ultra-fast download page, optionally password-protected, completely free of ads.",
      card3DemoName: "Product_Catalog_2026.pdf",
      card3DemoSub: "18.4 MB • Expires in 14 days",
      card3Protected: "Protected",
      card3Footer: "Direct & trackable download link",
      card4Badge: "No-Code Forms",
      card4Title: "Collect information without friction",
      card4Desc:
        "Build registration sheets, order forms, or feedback surveys in seconds. Receive responses in real time and easily export to CSV or Excel.",
      card4DemoField1: "Full Name",
      card4DemoType1: "Text input",
      card4DemoField2: "WhatsApp Number",
      card4Footer: "Instant 1-click CSV export",
      learnMore: "Learn more",
    },
    workflow: {
      badge: "Blipzy Workflow",
      title: "Create. Share. Collect. Track.",
      subtitle:
        "A seamless 4-step journey turning any content into an actionable, measurable asset.",
      step1Title: "Create",
      step1Headline: "Create in 20 seconds",
      step1Desc:
        "Paste a long URL, upload a file, or craft a smart form using intuitive drag-and-drop blocks.",
      step2Title: "Share",
      step2Headline: "Share anywhere",
      step2Desc:
        "Broadcast your branded short link across social channels and print sharp QR codes on any surface.",
      step3Title: "Collect",
      step3Headline: "Gather responses",
      step3Desc:
        "Capture form submissions, distribute documents securely, and log every meaningful interaction.",
      step4Title: "Track",
      step4Headline: "Track in real time",
      step4Desc:
        "Analyze clicks, QR scans, and downloads inside a crisp, jargon-free analytics dashboard.",
      stepIndicator: (step: number) => `Step ${step} of 4`,
      activeBadge: "● Active",
    },
    pricing: {
      badge: "Transparent USD Pricing",
      title: "Flexible pricing, no commitments.",
      subtitle: "Start for free. Scale smoothly as your business grows.",
      popularBadge: "Most Popular",
      faqBadge: "Frequently Asked Questions",
      faqTitle: "Everything you need to know",
      plans: {
        free: {
          name: "Free",
          price: "$0",
          period: "free forever",
          tagline: "Perfect to explore the platform with no commitment or credit card required.",
          cta: "Get started free",
          features: [
            "10 short links per month",
            "10 dynamic QR codes",
            "1 active form",
            "5 shared files (max 25 MB / file)",
            "7-day file retention",
            "Basic analytics (7 days)",
            "Subtle Blipzy badge",
          ],
        },
        starter: {
          name: "Starter",
          price: "$4",
          period: "per month",
          tagline: "For freelancers, local businesses and active solo professionals.",
          cta: "Start with Starter",
          features: [
            "100 short links per month",
            "100 editable dynamic QR codes",
            "5 active online forms",
            "50 files (max 100 MB / file)",
            "30-day file retention",
            "30-day analytics history",
            "Remove Blipzy branding",
            "Priority WhatsApp support",
          ],
        },
        pro: {
          name: "Pro",
          price: "$12",
          period: "per month",
          tagline: "For regular event organizers, creators, and growing commercial teams.",
          cta: "Upgrade to Pro",
          features: [
            "UNLIMITED short links",
            "UNLIMITED dynamic QR codes",
            "UNLIMITED forms",
            "200 files (max 500 MB / file)",
            "90-day file retention",
            "Full history + CSV export",
            "Custom logo on QR codes",
            "Branded download pages",
          ],
        },
        business: {
          name: "Business",
          price: "$35",
          period: "per month",
          tagline: "For agencies, large organizations, schools and demanding workflows.",
          cta: "Get Business",
          features: [
            "Everything in Pro plan",
            "3 user seats included",
            "Files up to 1 GB per upload",
            "Extended file retention",
            "Custom domain included",
            "Advanced analytics & multi-account export",
            "Dedicated support & custom onboarding",
          ],
        },
      },
      faqs: [
        {
          q: "Why are prices in US Dollars ($ USD)?",
          a: "Blipzy uses the US Dollar as a universal pricing currency. You can pay securely with international bank cards, local cards, or mobile money with automated instant conversion and zero hidden fees.",
        },
        {
          q: "What is a dynamic QR code?",
          a: "Unlike a static QR code where the target destination is permanently fixed upon printing, a Blipzy dynamic QR code allows you to modify the destination link or file anytime without reprinting your flyers or materials.",
        },
        {
          q: "Can I upgrade or downgrade anytime?",
          a: "Yes, you can upgrade from Free to Starter, Pro, or Business at any time, or cancel your subscription with zero lock-in or cancellation fees.",
        },
        {
          q: "What happens when a shared file expires?",
          a: "On the Free plan, files are kept for 7 days before automated cleanup to optimize server storage. Pro and Business plans offer extended retention durations.",
        },
      ],
    },
    finalCta: {
      badge: "Ready to launch?",
      title1: "Ready to share",
      title2: "smarter?",
      subtitle:
        "Join hundreds of creators, merchants, and organizers simplifying their sharing and lead collection every single day.",
      ctaPrimary: "Get started — for free!",
      ctaSecondary: "View pricing plans",
      guarantee: "No credit card required • Set up in under 30 seconds",
    },
    footer: {
      brandDesc:
        "The smart all-in-one suite to shorten links, generate dynamic QR codes, share files and build interactive forms with ease.",
      tagline: "High-speed infrastructure & fraud protection",
      colProduct: "Product",
      shortLinks: "Short Links",
      qrCodes: "Dynamic QR Codes",
      fileSharing: "File Sharing",
      onlineForms: "Online Forms",
      pricingPlans: "Pricing & Plans",
      colSolutions: "Solutions",
      localBusiness: "Retail & Local Businesses",
      eventsCommunities: "Events & Communities",
      agenciesCreators: "Agencies & Creators",
      schoolsNGOs: "Schools & Non-Profits",
      colCompany: "Company",
      about: "About",
      contactSupport: "Contact & Support",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      allRightsReserved: "Blipzy Inc. All rights reserved.",
      designedFor: "Engineered for Africa & the world",
      goToApp: "Launch App",
    },
    featuresPage: {
      badge: "Complete Feature Set",
      title1: "Four essential tools.",
      title2: "One seamless interface.",
      subtitle:
        "Discover how Blipzy replaces multiple fragmented subscriptions to share, collect, and track your business assets.",
      cta: "Create a free account",
    },
    solutionsPage: {
      badge: "Use Cases",
      title1: "Designed for your activity,",
      title2: "no matter your scale.",
      subtitle:
        "Explore how organizations of all sizes leverage Blipzy to streamline daily links, files, and audience engagements.",
      ctaCard: "Get started with this use case",
      items: [
        {
          title: "Retail & Restaurants",
          desc: "Share your menu with an elegant QR code without reprinting, receive WhatsApp orders, and roll out flash offers.",
          badge: "Local Business",
        },
        {
          title: "Events & Communities",
          desc: "Generate QR access passes, distribute PDF programs, and collect attendee registrations in minutes.",
          badge: "Events",
        },
        {
          title: "Agencies & Creators",
          desc: "Track marketing campaigns accurately across multiple channels with instant, zero-delay redirects.",
          badge: "Marketing",
        },
        {
          title: "Schools, Training & NGOs",
          desc: "Share coursework and training decks, collect attendance check-ins, and run frictionless feedback surveys.",
          badge: "Education & Non-Profit",
        },
      ],
    },
    login: {
      title: "Log in to Blipzy",
      noAccount: "Don't have an account?",
      signUpFree: "Sign up for free",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      passwordLabel: "Password",
      forgotPassword: "Forgot password?",
      submit: "Log in",
      submitting: "Signing in...",
      legalNote: "By logging in, you agree to our Terms of Service and Privacy Policy.",
      invalidCredentials: "Invalid email or password.",
    },
    register: {
      title: "Create your Blipzy account",
      subtitle: "Get started for free in 30 seconds. No credit card required.",
      nameLabel: "Full name or organization",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      passwordLabel: "Password (8+ characters)",
      passwordMinLength: "Password must be at least 8 characters long.",
      freeBenefit: "Free forever plan (10 links & QR/mo, 1 form)",
      submit: "Create my account",
      submitting: "Creating account...",
      hasAccount: "Already registered?",
      logIn: "Log in",
      errorGeneric: "An error occurred while creating your account.",
    },
    forgotPassword: {
      backToLogin: "Back to login",
      title: "Forgot your password?",
      subtitle: "Enter your email address to receive a secure password reset link.",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      submit: "Send reset link",
      submitting: "Sending...",
      successTitle: "Email sent!",
      successDesc: (email: string) =>
        `If an account exists for ${email}, you will receive a reset link within a few moments.`,
      backToLoginBtn: "Back to login page",
      errorGeneric: "Unable to send reset instructions. Please try again.",
    },
    verifyEmail: {
      backToLogin: "Back to login",
      title: "Verify your email",
      subtitle: (email: string) =>
        `We sent a 6-digit confirmation code to ${email || "your address"}.`,
      emailLabel: "Email address",
      codeLabel: "Verification code (6 digits)",
      codePlaceholder: "123456",
      submit: "Confirm and enter dashboard",
      submitting: "Verifying...",
      noCodeReceived: "Didn't receive the code?",
      resend: "Resend code",
      resending: "Sending...",
      resendSuccess: "A fresh 6-digit code has been sent to your inbox.",
      verifySuccess: "Email verified successfully! Redirecting to dashboard...",
      codeLengthError: "Please enter the full 6-digit code.",
      codeInvalidError: "Invalid or expired verification code.",
    },

    // Dashboard EN
    dashboardNav: {
      overview: "Overview",
      links: "Short Links",
      qrCodes: "QR Codes",
      files: "Files & Albums",
      forms: "Forms",
      analytics: "Analytics",
      team: "Team Members",
      workspaceSettings: "Workspace Settings",
      billing: "Billing & Plans",
      help: "Help Center",
      sectionMain: "Main",
      sectionWorkspace: "Workspace",
      sectionAccount: "Account",
      searchPlaceholder: "Search everywhere (links, QR, files, forms)...",
      searchHint: "Press ⌘K to search",
      searchEmpty: "No results found for your search.",
      searchSearching: "Searching...",
      searchPages: "Pages & Navigation",
      searchActions: "Quick Actions",
      searchLinks: "Short Links",
      searchQr: "QR Codes",
      searchFiles: "Files & Albums",
      searchForms: "Forms",
      quickActions: "Quick actions",
      newLink: "New short link",
      newQr: "New QR Code",
      uploadFile: "Share file or album",
      newForm: "New form",
      notifications: "Notifications",
      noNotifications: "No notifications right now.",
      profile: "My Profile",
      logout: "Log out",
      workspace: (name: string) => `${name}'s Workspace`,
      planTag: (plan: string) => `${plan} Plan`,
      upgradeTitle: (plan: string) =>
        plan === "PRO" ? "Upgrade to Business" : plan === "STARTER" ? "Upgrade to Pro" : "Upgrade to Starter or Pro",
      upgradeDesc: (plan: string) =>
        plan === "PRO"
          ? "Unlock custom domains and 3 team seats."
          : plan === "STARTER"
          ? "Access team members, unlimited analytics and white-label QR codes."
          : "Unlock more links, dynamic QR codes, and team collaboration.",
      upgradeBtn: "Upgrade plan",
      lockedAlert: (label: string, badge: string) =>
        `The module "${label}" is locked. Upgrade to ${badge} to unlock it.`,
      expandSidebar: "Expand sidebar",
      collapseSidebar: "Collapse sidebar",
      createAction: "Create",
      viewAllResults: "View all results",
      recentSearches: "Suggested shortcuts",
      userGreeting: "Connected",
    },
    dashboardOverview: {
      greeting: (name: string) => `Welcome, ${name}`,
      subtitle: "Here is live real-time activity for your links, QR codes, files, and forms.",
      today: "Today",
      days7: "7 days",
      days30: "30 days",
      createBtn: "Create",
      totalInteractions: "Total Interactions",
      activeLinks: "Active Links",
      activeQr: "QR Codes",
      sharedFiles: "Shared Files",
      onlineForms: "Forms",
      timelineTitle: "Traffic Dynamics",
      timelineSubtitle: "Clicks, scans, downloads, and form submissions",
      tabAll: "All",
      tabClicks: "Clicks",
      tabScans: "Scans",
      tabDownloads: "Files",
      tabSubmissions: "Forms",
      recentActivity: "Recent creations & shares",
      recentActivitySubtitle: "Your most recently generated Blipzy assets",
      viewAll: "View all",
      noRecentActivity: "No assets created yet. Get started by generating a link or QR code!",
      growthVsLastMonth: "this month",
      copySuccess: "Link copied!",
      quickCreate: "Quick Create",
      quickCreateDesc: "Generate an asset in just a few seconds.",
      copyLink: "Copy link",
    },
    dashboardBilling: {
      title: "Billing & Plans",
      subtitle: "Manage your subscription, inspect real-time quotas, and seamlessly upgrade your plan.",
      whatsappSupport: "WhatsApp Support",
      activeFormula: "Your Active Subscription",
      planPrefix: "Plan",
      activeBadge: "Active",
      realTimeQuotas: "Your real-time usage quotas",
      quotasSubtitle: "Usage tracked across your workspace this billing cycle",
      availablePlans: "Choose an upgraded plan",
      availablePlansSubtitle: "Unlock the full potential of Blipzy for your brand and team",
      currentPlanBtn: "Current plan",
      choosePlanBtn: "Select this plan",
      popularBadge: "Popular",
      recommendedBadge: "Recommended",
      upgradeModalTitle: (plan: string) => `Upgrade to ${plan} Plan`,
      upgradeModalDesc:
        "Select your preferred payment method. Upon validation, your higher quotas and features unlock immediately.",
      paymentMethodLabel: "Payment Method",
      whatsappLabel: "Your WhatsApp number (for swift confirmation)",
      whatsappPlaceholder: "e.g. +1 555 000 0000",
      noteLabel: "Message or special instructions (optional)",
      notePlaceholder: "Any specific notes or details...",
      submitRequest: "Send upgrade request",
      submittingRequest: "Sending request...",
      requestSuccess: (plan: string) =>
        `Your request for ${plan} has been sent to the team! We will reach out very shortly.`,
      requestError: "Error sending request. Please try again.",
      close: "Close",
      seats: "seats included",
      unlimited: "Unlimited",
    },
  },
};
