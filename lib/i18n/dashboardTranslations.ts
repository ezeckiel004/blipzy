export type Language = "fr" | "en";

export interface DashboardTranslationsSchema {
  common: {
    back: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    deleteConfirm: string;
    copied: string;
    copy: string;
    search: string;
    filterAll: string;
    filterActive: string;
    filterPaused: string;
    loading: string;
    error: string;
    success: string;
    active: string;
    paused: string;
    expired: string;
    created: string;
    viewAll: string;
    status: string;
    actions: string;
    download: string;
    details: string;
    edit: string;
    share: string;
    close: string;
    or: string;
    optional: string;
    required: string;
  };
  links: {
    title: string;
    subtitle: string;
    newLinkBtn: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    createFirst: string;
    clicks: string;
    directRedirect: string;
    hasPasswordBadge: string;
    expiresOn: (date: string) => string;
    maxClicksReached: string;
    editModalTitle: string;
    destinationLabel: string;
    titleLabel: string;
    slugLabel: string;
    statusLabel: string;
    passwordProtection: string;
    passwordHint: string;
    passwordPlaceholder: string;
    saveSuccess: string;
    deleteSuccess: string;
    detailTitle: string;
    detailClicksTotal: string;
    detailCreatedOn: string;
    detailDestination: string;
    detailAnalyticsTitle: string;
    devices: string;
    browsers: string;
    locations: string;
  };
  qr: {
    title: string;
    subtitle: string;
    newQrBtn: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    createFirst: string;
    scans: string;
    dynamic: string;
    static: string;
    downloadSvg: string;
    downloadPng: string;
    editModalTitle: string;
    designOptions: string;
    foregroundLabel: string;
    backgroundLabel: string;
    dotStyleLabel: string;
    cornerStyleLabel: string;
    saveSuccess: string;
    deleteSuccess: string;
  };
  files: {
    title: string;
    subtitle: string;
    uploadBtn: string;
    searchPlaceholder: string;
    filterFiles: string;
    filterAlbums: string;
    emptyTitle: string;
    emptyDesc: string;
    uploadFirst: string;
    downloads: string;
    itemsCount: (n: number) => string;
    expiresIn: (days: number) => string;
    size: string;
    editModalTitle: string;
    saveSuccess: string;
    deleteSuccess: string;
    uploadPageTitle: string;
    uploadPageSubtitle: string;
    dragDropText: string;
    browseFiles: string;
    albumMode: string;
    albumTitleLabel: string;
    filePassword: string;
  };
  forms: {
    title: string;
    subtitle: string;
    newFormBtn: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    createFirst: string;
    responsesCount: (n: number) => string;
    responses: string;
    viewResponses: string;
    editForm: string;
    copyLink: string;
    saveSuccess: string;
    deleteSuccess: string;
    newFormTitle: string;
    newFormSubtitle: string;
    builderFields: string;
    addField: string;
    formTitleLabel: string;
    formDescLabel: string;
    exportCsv: string;
  };
  analytics: {
    title: string;
    subtitle: string;
    today: string;
    days7: string;
    days30: string;
    days90: string;
    clicksOverview: string;
    scansOverview: string;
    downloadsOverview: string;
    submissionsOverview: string;
    geographicTitle: string;
    devicesTitle: string;
    referrersTitle: string;
    exportReport: string;
    noData: string;
  };
  team: {
    title: string;
    subtitle: string;
    membersCount: (used: number, max: number) => string;
    inviteMemberBtn: string;
    roleOwner: string;
    roleAdmin: string;
    roleMember: string;
    lockedTitle: string;
    lockedDesc: string;
    upgradeBtn: string;
  };
  settings: {
    profileTitle: string;
    profileSubtitle: string;
    workspaceTitle: string;
    workspaceSubtitle: string;
    fullName: string;
    email: string;
    accountRole: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    changePasswordBtn: string;
    saveProfileBtn: string;
    workspaceName: string;
    customDomain: string;
    domainHint: string;
  };
  help: {
    title: string;
    subtitle: string;
    contactSupport: string;
    whatsappDirect: string;
    emailSupport: string;
    faqSectionTitle: string;
    searchDocPlaceholder: string;
  };
}

export const dashboardTranslations: Record<Language, DashboardTranslationsSchema> = {
  fr: {
    common: {
      back: "Retour",
      save: "Enregistrer",
      saving: "Enregistrement...",
      cancel: "Annuler",
      delete: "Supprimer",
      deleteConfirm: "Êtes-vous sûr de vouloir supprimer cet élément ?",
      copied: "Copié !",
      copy: "Copier",
      search: "Rechercher",
      filterAll: "Tous",
      filterActive: "Actifs",
      filterPaused: "En pause",
      loading: "Chargement en cours...",
      error: "Une erreur est survenue.",
      success: "Opération réussie !",
      active: "Actif",
      paused: "En pause",
      expired: "Expiré",
      created: "Créé le",
      viewAll: "Tout voir",
      status: "Statut",
      actions: "Actions",
      download: "Télécharger",
      details: "Détails & Statistiques",
      edit: "Modifier",
      share: "Partager",
      close: "Fermer",
      or: "ou",
      optional: "optionnel",
      required: "requis",
    },
    links: {
      title: "Liens Courts",
      subtitle: "Gérez, personnalisez et analysez toutes vos redirections en temps réel.",
      newLinkBtn: "Créer un lien",
      searchPlaceholder: "Rechercher par titre, URL ou slug...",
      emptyTitle: "Aucun lien trouvé",
      emptyDesc: "Créez votre premier lien court pour commencer à suivre votre audience.",
      createFirst: "Créer mon premier lien",
      clicks: "clics",
      directRedirect: "Redirection directe < 200 ms",
      hasPasswordBadge: "Protégé",
      expiresOn: (d: string) => `Expire le ${d}`,
      maxClicksReached: "Limite de clics atteinte",
      editModalTitle: "Modifier le lien court",
      destinationLabel: "URL de destination",
      titleLabel: "Titre interne (mémorisation)",
      slugLabel: "Slug personnalisé",
      statusLabel: "État du lien",
      passwordProtection: "Protection par mot de passe",
      passwordHint: "Laissez vide pour conserver le mot de passe actuel s'il existe.",
      passwordPlaceholder: "Nouveau mot de passe...",
      saveSuccess: "Lien mis à jour avec succès !",
      deleteSuccess: "Lien supprimé avec succès.",
      detailTitle: "Statistiques du lien court",
      detailClicksTotal: "Total de clics enregistrés",
      detailCreatedOn: "Date de création",
      detailDestination: "Destination",
      detailAnalyticsTitle: "Répartition des clics",
      devices: "Appareils",
      browsers: "Navigateurs",
      locations: "Pays & Villes",
    },
    qr: {
      title: "QR Codes",
      subtitle: "Créez des QR codes dynamiques modifiables, personnalisés avec vos couleurs et formes.",
      newQrBtn: "Nouveau QR Code",
      searchPlaceholder: "Rechercher un QR code...",
      emptyTitle: "Aucun QR code trouvé",
      emptyDesc: "Générez votre premier QR code pour vos flyers, cartes de visite et menus.",
      createFirst: "Créer mon premier QR Code",
      scans: "scans",
      dynamic: "Dynamique (modifiable 24/7)",
      static: "Statique",
      downloadSvg: "Télécharger SVG",
      downloadPng: "Télécharger PNG",
      editModalTitle: "Modifier le QR Code",
      designOptions: "Style & Couleurs",
      foregroundLabel: "Couleur principale (QR)",
      backgroundLabel: "Couleur de fond",
      dotStyleLabel: "Forme des points",
      cornerStyleLabel: "Forme des coins",
      saveSuccess: "QR code mis à jour avec succès !",
      deleteSuccess: "QR code supprimé avec succès.",
    },
    files: {
      title: "Fichiers & Albums",
      subtitle: "Partagez des documents, PDF et galeries sans limite de bande passante.",
      uploadBtn: "Partager un fichier / album",
      searchPlaceholder: "Rechercher par nom de fichier ou album...",
      filterFiles: "Fichiers simples",
      filterAlbums: "Albums",
      emptyTitle: "Aucun fichier partagé",
      emptyDesc: "Téléversez des fichiers volumineux pour générer des liens de téléchargement rapides et épurés.",
      uploadFirst: "Uploader mon premier fichier",
      downloads: "téléchargements",
      itemsCount: (n: number) => `${n} fichier(s)`,
      expiresIn: (d: number) => `Expire dans ${d} jours`,
      size: "Taille",
      editModalTitle: "Modifier le partage",
      saveSuccess: "Partage mis à jour avec succès !",
      deleteSuccess: "Fichier supprimé avec succès.",
      uploadPageTitle: "Partager un fichier ou un album",
      uploadPageSubtitle: "Hébergement ultra-rapide sur Cloudflare R2 avec page de téléchargement sécurisée.",
      dragDropText: "Glissez vos fichiers ici ou cliquez pour parcourir",
      browseFiles: "Parcourir mes documents",
      albumMode: "Créer un album (multiples fichiers)",
      albumTitleLabel: "Titre de l'album / dossier",
      filePassword: "Mot de passe de protection (optionnel)",
    },
    forms: {
      title: "Formulaires Interactifs",
      subtitle: "Collectez des leads, inscriptions et avis avec des formulaires performants sans code.",
      newFormBtn: "Créer un formulaire",
      searchPlaceholder: "Rechercher un formulaire...",
      emptyTitle: "Aucun formulaire créé",
      emptyDesc: "Construisez votre premier formulaire pour collecter des données simplement.",
      createFirst: "Créer mon premier formulaire",
      responsesCount: (n: number) => `${n} réponse(s)`,
      responses: "Réponses",
      viewResponses: "Voir les réponses",
      editForm: "Modifier les champs",
      copyLink: "Copier le lien public",
      saveSuccess: "Formulaire mis à jour avec succès !",
      deleteSuccess: "Formulaire supprimé avec succès.",
      newFormTitle: "Créer un nouveau formulaire",
      newFormSubtitle: "Ajoutez des champs personnalisés et partagez le formulaire en 1 clic.",
      builderFields: "Champs du formulaire",
      addField: "+ Ajouter un champ",
      formTitleLabel: "Titre du formulaire",
      formDescLabel: "Description ou instructions",
      exportCsv: "Exporter en CSV",
    },
    analytics: {
      title: "Statistiques & Analytics",
      subtitle: "Suivez la performance globale de vos liens courts, QR codes, fichiers et formulaires.",
      today: "Aujourd'hui",
      days7: "7 derniers jours",
      days30: "30 derniers jours",
      days90: "3 derniers mois",
      clicksOverview: "Total Clics Liens",
      scansOverview: "Total Scans QR",
      downloadsOverview: "Téléchargements",
      submissionsOverview: "Réponses Formulaires",
      geographicTitle: "Origine géographique (Top Pays)",
      devicesTitle: "Types d'appareils (Mobile vs Desktop)",
      referrersTitle: "Sources de trafic & Référents",
      exportReport: "Exporter le rapport",
      noData: "Aucune donnée enregistrée sur cette période.",
    },
    team: {
      title: "Membres de l'Équipe",
      subtitle: "Collaborez sur vos liens, QR codes et formulaires au sein d'un même espace partagé.",
      membersCount: (u: number, m: number) => `${u} / ${m} sièges utilisés`,
      inviteMemberBtn: "Inviter un membre",
      roleOwner: "Propriétaire",
      roleAdmin: "Administrateur",
      roleMember: "Éditeur",
      lockedTitle: "Collaboration d'équipe verrouillée",
      lockedDesc: "Le module multi-utilisateurs est disponible sur les forfaits Pro (2 sièges) et Business (3 sièges).",
      upgradeBtn: "Passer à Pro ou Business",
    },
    settings: {
      profileTitle: "Mon Profil & Sécurité",
      profileSubtitle: "Mettez à jour vos coordonnées personnelles et votre mot de passe.",
      workspaceTitle: "Paramètres de l'Espace de Travail",
      workspaceSubtitle: "Personnalisez votre marque, vos options de notification et vos préférences globales.",
      fullName: "Nom complet",
      email: "Adresse email",
      accountRole: "Rôle",
      currentPassword: "Mot de passe actuel",
      newPassword: "Nouveau mot de passe",
      confirmPassword: "Confirmer le nouveau mot de passe",
      changePasswordBtn: "Modifier le mot de passe",
      saveProfileBtn: "Enregistrer les modifications",
      workspaceName: "Nom de l'espace de travail",
      customDomain: "Nom de domaine personnalisé",
      domainHint: "Ex: link.votre-marque.com (disponible sur le forfait Business)",
    },
    help: {
      title: "Centre d'Aide & Support",
      subtitle: "Trouvez des réponses à vos questions ou échangez directement avec notre équipe technique.",
      contactSupport: "Contacter le support",
      whatsappDirect: "Assistance rapide WhatsApp",
      emailSupport: "Nous contacter par Email",
      faqSectionTitle: "Foire aux questions (FAQ)",
      searchDocPlaceholder: "Rechercher dans la documentation...",
    },
  },

  en: {
    common: {
      back: "Back",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      delete: "Delete",
      deleteConfirm: "Are you sure you want to delete this item?",
      copied: "Copied!",
      copy: "Copy",
      search: "Search",
      filterAll: "All",
      filterActive: "Active",
      filterPaused: "Paused",
      loading: "Loading...",
      error: "An error occurred.",
      success: "Action completed successfully!",
      active: "Active",
      paused: "Paused",
      expired: "Expired",
      created: "Created on",
      viewAll: "View all",
      status: "Status",
      actions: "Actions",
      download: "Download",
      details: "Details & Analytics",
      edit: "Edit",
      share: "Share",
      close: "Close",
      or: "or",
      optional: "optional",
      required: "required",
    },
    links: {
      title: "Short Links",
      subtitle: "Manage, customize, and analyze all your redirects in real time.",
      newLinkBtn: "New Link",
      searchPlaceholder: "Search by title, URL or slug...",
      emptyTitle: "No links found",
      emptyDesc: "Create your first short link to start tracking your visitors.",
      createFirst: "Create my first link",
      clicks: "clicks",
      directRedirect: "Direct redirect < 200 ms",
      hasPasswordBadge: "Protected",
      expiresOn: (d: string) => `Expires on ${d}`,
      maxClicksReached: "Click limit reached",
      editModalTitle: "Edit short link",
      destinationLabel: "Destination URL",
      titleLabel: "Internal title (label)",
      slugLabel: "Custom slug",
      statusLabel: "Link status",
      passwordProtection: "Password protection",
      passwordHint: "Leave blank to preserve current password if set.",
      passwordPlaceholder: "New password...",
      saveSuccess: "Link updated successfully!",
      deleteSuccess: "Link deleted successfully.",
      detailTitle: "Short link analytics",
      detailClicksTotal: "Total recorded clicks",
      detailCreatedOn: "Created on",
      detailDestination: "Destination",
      detailAnalyticsTitle: "Click breakdown",
      devices: "Devices",
      browsers: "Browsers",
      locations: "Countries & Cities",
    },
    qr: {
      title: "QR Codes",
      subtitle: "Create dynamic editable QR codes, customized with your colors and styling.",
      newQrBtn: "New QR Code",
      searchPlaceholder: "Search QR codes...",
      emptyTitle: "No QR codes found",
      emptyDesc: "Generate your first QR code for flyers, business cards, and menus.",
      createFirst: "Create my first QR Code",
      scans: "scans",
      dynamic: "Dynamic (editable 24/7)",
      static: "Static",
      downloadSvg: "Download SVG",
      downloadPng: "Download PNG",
      editModalTitle: "Edit QR Code",
      designOptions: "Style & Colors",
      foregroundLabel: "Primary color (QR)",
      backgroundLabel: "Background color",
      dotStyleLabel: "Dot pattern style",
      cornerStyleLabel: "Corner square style",
      saveSuccess: "QR code updated successfully!",
      deleteSuccess: "QR code deleted successfully.",
    },
    files: {
      title: "Files & Albums",
      subtitle: "Share documents, PDFs and media collections without bandwidth bottlenecks.",
      uploadBtn: "Share a file or album",
      searchPlaceholder: "Search by file name or album...",
      filterFiles: "Single files",
      filterAlbums: "Albums",
      emptyTitle: "No shared files yet",
      emptyDesc: "Upload large files to create sleek, high-speed download links.",
      uploadFirst: "Upload my first file",
      downloads: "downloads",
      itemsCount: (n: number) => `${n} file(s)`,
      expiresIn: (d: number) => `Expires in ${d} days`,
      size: "Size",
      editModalTitle: "Edit file share",
      saveSuccess: "Share updated successfully!",
      deleteSuccess: "File deleted successfully.",
      uploadPageTitle: "Share a file or album",
      uploadPageSubtitle: "Lightning-fast hosting on Cloudflare R2 with an ad-free download experience.",
      dragDropText: "Drag & drop files here or click to browse",
      browseFiles: "Browse documents",
      albumMode: "Create album (multiple files)",
      albumTitleLabel: "Album / folder title",
      filePassword: "Protection password (optional)",
    },
    forms: {
      title: "Interactive Forms",
      subtitle: "Collect leads, signups, and feedback with high-performing no-code forms.",
      newFormBtn: "New Form",
      searchPlaceholder: "Search forms...",
      emptyTitle: "No forms created yet",
      emptyDesc: "Build your first form to start collecting structured data easily.",
      createFirst: "Create my first form",
      responsesCount: (n: number) => `${n} response(s)`,
      responses: "Responses",
      viewResponses: "View responses",
      editForm: "Edit form fields",
      copyLink: "Copy public link",
      saveSuccess: "Form updated successfully!",
      deleteSuccess: "Form deleted successfully.",
      newFormTitle: "Create a new form",
      newFormSubtitle: "Add custom questions and fields, then share with 1 click.",
      builderFields: "Form Fields",
      addField: "+ Add field",
      formTitleLabel: "Form title",
      formDescLabel: "Description or instructions",
      exportCsv: "Export CSV",
    },
    analytics: {
      title: "Analytics & Statistics",
      subtitle: "Monitor overall performance across all short links, QR codes, files and forms.",
      today: "Today",
      days7: "Last 7 days",
      days30: "Last 30 days",
      days90: "Last 90 days",
      clicksOverview: "Total Link Clicks",
      scansOverview: "Total QR Scans",
      downloadsOverview: "File Downloads",
      submissionsOverview: "Form Responses",
      geographicTitle: "Geographic origin (Top countries)",
      devicesTitle: "Device types (Mobile vs Desktop)",
      referrersTitle: "Traffic sources & Referrers",
      exportReport: "Export report",
      noData: "No data recorded for this selected time window.",
    },
    team: {
      title: "Team Members",
      subtitle: "Collaborate on your links, QR codes, files and forms in a unified workspace.",
      membersCount: (u: number, m: number) => `${u} / ${m} seats used`,
      inviteMemberBtn: "Invite member",
      roleOwner: "Owner",
      roleAdmin: "Administrator",
      roleMember: "Editor",
      lockedTitle: "Team collaboration is locked",
      lockedDesc: "Multi-user collaboration is available on Pro (2 seats) and Business (3 seats) plans.",
      upgradeBtn: "Upgrade to Pro or Business",
    },
    settings: {
      profileTitle: "Profile & Security",
      profileSubtitle: "Update your personal credentials and account password.",
      workspaceTitle: "Workspace Settings",
      workspaceSubtitle: "Customize branding, notifications, and global workspace defaults.",
      fullName: "Full name",
      email: "Email address",
      accountRole: "Role",
      currentPassword: "Current password",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      changePasswordBtn: "Change password",
      saveProfileBtn: "Save changes",
      workspaceName: "Workspace name",
      customDomain: "Custom domain",
      domainHint: "e.g. link.yourbrand.com (available on Business plan)",
    },
    help: {
      title: "Help Center & Support",
      subtitle: "Browse frequently asked questions or connect directly with our engineering team.",
      contactSupport: "Contact support",
      whatsappDirect: "Fast WhatsApp Support",
      emailSupport: "Email us directly",
      faqSectionTitle: "Frequently Asked Questions",
      searchDocPlaceholder: "Search guides and articles...",
    },
  },
};
