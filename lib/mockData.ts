export interface AssetStats {
  totalClicks: number;
  totalScans: number;
  totalDownloads: number;
  totalResponses: number;
  clicksGrowth: number;
  scansGrowth: number;
  downloadsGrowth: number;
  responsesGrowth: number;
}

export interface ActivityItem {
  id: string;
  type: "link" | "qr" | "file" | "form";
  title: string;
  target: string;
  timestamp: string;
  status: "active" | "completed" | "expired" | "processing";
  actor: {
    name: string;
    avatar: string;
    role: string;
  };
  metric: string;
}

export interface ShortLink {
  id: string;
  title: string;
  slug: string;
  destination: string;
  clicks: number;
  createdAt: string;
  status: "active" | "paused" | "expired";
  hasPassword?: boolean;
  domain: string;
  tags: string[];
}

export interface QRCodeItem {
  id: string;
  name: string;
  destination: string;
  scans: number;
  createdAt: string;
  status: "active" | "paused";
  qrType: "url" | "vcard" | "wifi" | "text";
  foreground: string;
  background: string;
}

export interface SharedFile {
  id: string;
  name: string;
  size: string;
  type: string;
  downloads: number;
  downloadLimit?: number;
  createdAt: string;
  status: "active" | "expired";
  isPasswordProtected: boolean;
  shareUrl: string;
}

export interface FormItem {
  id: string;
  title: string;
  responsesCount: number;
  completionRate: number;
  createdAt: string;
  lastResponseAt: string;
  status: "published" | "draft" | "closed";
  fieldsCount: number;
  fields: FormField[];
}

export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "number" | "select" | "textarea" | "radio";
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export interface FormResponseEntry {
  id: string;
  formId: string;
  submittedAt: string;
  ipAddress: string;
  device: string;
  answers: Record<string, string>;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "active" | "invited";
  avatar: string;
  lastActive: string;
  joinedAt: string;
}

export const mockStats: AssetStats = {
  totalClicks: 24892,
  totalScans: 8421,
  totalDownloads: 3284,
  totalResponses: 1248,
  clicksGrowth: 14.8,
  scansGrowth: 28.4,
  downloadsGrowth: -3.2,
  responsesGrowth: 9.6,
};

export const mockPerformanceData = [
  { day: "01", clicks: 1240, scans: 430, downloads: 180, responses: 64, date: "01 Sep 2026" },
  { day: "02", clicks: 1480, scans: 510, downloads: 210, responses: 88, date: "02 Sep 2026" },
  { day: "03", clicks: 2120, scans: 740, downloads: 340, responses: 142, date: "03 Sep 2026" },
  { day: "04", clicks: 1890, scans: 680, downloads: 290, responses: 110, date: "04 Sep 2026" },
  { day: "05", clicks: 2450, scans: 920, downloads: 410, responses: 168, date: "05 Sep 2026" },
  { day: "06", clicks: 3100, scans: 1180, downloads: 520, responses: 215, date: "06 Sep 2026" },
  { day: "07", clicks: 2880, scans: 1040, downloads: 480, responses: 194, date: "07 Sep 2026" },
];

export const mockRecentActivities: ActivityItem[] = [
  {
    id: "act-1",
    type: "link",
    title: "Campagne Promo Été 2026",
    target: "blipzy-ecru.vercel.app/promo-ete",
    timestamp: "Il y a 12 min",
    status: "active",
    actor: { name: "Ezeckiel K.", avatar: "EK", role: "Owner" },
    metric: "+148 clics",
  },
  {
    id: "act-2",
    type: "qr",
    title: "Menu Resto Paris 11e",
    target: "blipzy-ecru.vercel.app/menu-terroir",
    timestamp: "Il y a 43 min",
    status: "active",
    actor: { name: "Sophie D.", avatar: "SD", role: "Admin" },
    metric: "+82 scans",
  },
  {
    id: "act-3",
    type: "form",
    title: "Candidatures Beta Testeur",
    target: "blipzy-ecru.vercel.app/f/beta-testers",
    timestamp: "Il y a 2 h",
    status: "completed",
    actor: { name: "Alexandre M.", avatar: "AM", role: "Editor" },
    metric: "+15 réponses",
  },
  {
    id: "act-4",
    type: "file",
    title: "Kit_Presse_Blipzy_v2.zip",
    target: "blipzy-ecru.vercel.app/file/kit-presse",
    timestamp: "Il y a 5 h",
    status: "active",
    actor: { name: "Ezeckiel K.", avatar: "EK", role: "Owner" },
    metric: "34 téléch.",
  },
  {
    id: "act-5",
    type: "link",
    title: "Lien Bio Instagram Creator",
    target: "blipzy-ecru.vercel.app/bio-creator",
    timestamp: "Hier à 18:24",
    status: "active",
    actor: { name: "Sophie D.", avatar: "SD", role: "Admin" },
    metric: "+512 clics",
  },
];

export const mockLinks: ShortLink[] = [
  {
    id: "link-1",
    title: "Campagne Promo Été 2026",
    slug: "promo-ete",
    destination: "https://myshop.com/fr/collections/summer-deals?utm_source=blipzy",
    clicks: 14890,
    createdAt: "2026-08-15",
    status: "active",
    domain: "blipzy-ecru.vercel.app",
    tags: ["marketing", "summer"],
  },
  {
    id: "link-2",
    title: "Lien Bio Instagram Creator",
    slug: "bio-creator",
    destination: "https://linktree.blipzy.me/creators-hub",
    clicks: 5240,
    createdAt: "2026-08-28",
    status: "active",
    domain: "blipzy-ecru.vercel.app",
    tags: ["social", "instagram"],
  },
  {
    id: "link-3",
    title: "Webinar SaaS Automation Replay",
    slug: "webinar-replay",
    destination: "https://youtube.com/watch?v=saas-automation-growth",
    clicks: 3120,
    createdAt: "2026-09-02",
    status: "active",
    domain: "blipzy-ecru.vercel.app",
    hasPassword: true,
    tags: ["video", "leads"],
  },
  {
    id: "link-4",
    title: "Catalogue Produits Automne",
    slug: "catalogue-automne",
    destination: "https://cdn.myshop.com/catalogues/autumn-2026.pdf",
    clicks: 1642,
    createdAt: "2026-09-05",
    status: "paused",
    domain: "blipzy-ecru.vercel.app",
    tags: ["pdf", "b2b"],
  },
];

export const mockQRCodes: QRCodeItem[] = [
  {
    id: "qr-1",
    name: "Menu Resto Paris 11e",
    destination: "https://restaurant-terroir.com/carte-septembre",
    scans: 4892,
    createdAt: "2026-08-10",
    status: "active",
    qrType: "url",
    foreground: "#C7FF00",
    background: "#080B12",
  },
  {
    id: "qr-2",
    name: "Stand Salon Tech Paris 2026",
    destination: "https://blipzy-ecru.vercel.app/contact-tech-salon",
    scans: 2310,
    createdAt: "2026-08-25",
    status: "active",
    qrType: "vcard",
    foreground: "#F5F7F2",
    background: "#0D1321",
  },
  {
    id: "qr-3",
    name: "Affiche Boutique Bastille",
    destination: "https://myshop.com/store-bastille",
    scans: 1219,
    createdAt: "2026-09-01",
    status: "active",
    qrType: "url",
    foreground: "#38BDF8",
    background: "#080B12",
  },
];

export const mockFiles: SharedFile[] = [
  {
    id: "file-1",
    name: "Kit_Presse_Blipzy_2026_HD.zip",
    size: "42.8 Mo",
    type: "zip",
    downloads: 1420,
    createdAt: "2026-08-20",
    status: "active",
    isPasswordProtected: false,
    shareUrl: "blipzy-ecru.vercel.app/f/press-kit",
  },
  {
    id: "file-2",
    name: "Deck_Investisseurs_Serie_A.pdf",
    size: "8.4 Mo",
    type: "pdf",
    downloads: 312,
    downloadLimit: 500,
    createdAt: "2026-09-03",
    status: "active",
    isPasswordProtected: true,
    shareUrl: "blipzy-ecru.vercel.app/f/pitch-deck-a",
  },
  {
    id: "file-3",
    name: "Catalogue_Design_Tokens_v4.fig",
    size: "18.2 Mo",
    type: "fig",
    downloads: 854,
    createdAt: "2026-09-07",
    status: "active",
    isPasswordProtected: false,
    shareUrl: "blipzy-ecru.vercel.app/f/tokens-figma",
  },
];

export const mockForms: FormItem[] = [
  {
    id: "form-1",
    title: "Candidatures Beta Testeur Blipzy",
    responsesCount: 842,
    completionRate: 88.5,
    createdAt: "2026-08-18",
    lastResponseAt: "Il y a 8 min",
    status: "published",
    fieldsCount: 5,
    fields: [
      { id: "f1", label: "Nom complet", type: "text", required: true, placeholder: "Jean Dupont" },
      { id: "f2", label: "Email professionnel", type: "email", required: true, placeholder: "jean@entreprise.com" },
      { id: "f3", label: "Rôle dans l'organisation", type: "select", required: true, options: ["Fondateur", "Marketeur", "Développeur", "Autre"] },
      { id: "f4", label: "Volume de liens mensuels", type: "number", required: false, placeholder: "100" },
      { id: "f5", label: "Pourquoi souhaitez-vous tester ?", type: "textarea", required: false },
    ],
  },
  {
    id: "form-2",
    title: "Enquête Satisfaction Client Q3",
    responsesCount: 406,
    completionRate: 94.2,
    createdAt: "2026-08-30",
    lastResponseAt: "Hier à 14:15",
    status: "published",
    fieldsCount: 3,
    fields: [
      { id: "q1", label: "Votre note globale (1-10)", type: "number", required: true },
      { id: "q2", label: "Fonctionnalité préférée", type: "select", required: true, options: ["Liens courts", "QR codes", "Fichiers", "Formulaires"] },
      { id: "q3", label: "Commentaires ou suggestions", type: "textarea", required: false },
    ],
  },
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: "usr-1",
    name: "Ezeckiel K.",
    email: "ezeckiel@blipzy.com",
    role: "Owner",
    status: "active",
    avatar: "EK",
    lastActive: "En ligne",
    joinedAt: "Jan 2026",
  },
  {
    id: "usr-2",
    name: "Sophie Delorme",
    email: "sophie@blipzy.com",
    role: "Admin",
    status: "active",
    avatar: "SD",
    lastActive: "Il y a 14 min",
    joinedAt: "Mar 2026",
  },
  {
    id: "usr-3",
    name: "Alexandre Mercier",
    email: "alexandre@blipzy.com",
    role: "Editor",
    status: "active",
    avatar: "AM",
    lastActive: "Il y a 2 h",
    joinedAt: "Mai 2026",
  },
  {
    id: "usr-4",
    name: "Nathalie Morin",
    email: "nathalie@blipzy.com",
    role: "Viewer",
    status: "invited",
    avatar: "NM",
    lastActive: "En attente",
    joinedAt: "Sep 2026",
  },
];
