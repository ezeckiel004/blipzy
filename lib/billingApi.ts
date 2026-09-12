const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export interface PlanDetails {
  name: 'FREE' | 'STARTER' | 'PRO' | 'BUSINESS';
  label: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  popular?: boolean;
  limits: {
    links: number | string;
    qrCodes: number | string;
    forms: number | string;
    files: number | string;
    fileSizeMb: number;
    retentionDays: number;
  };
  features: string[];
}

export const BLIPZY_PLANS: Record<'FREE' | 'STARTER' | 'PRO' | 'BUSINESS', PlanDetails> = {
  FREE: {
    name: 'FREE',
    label: 'Gratuit',
    price: '0 FCFA',
    period: 'Gratuit à vie',
    description: 'Idéal pour tester la plateforme sans aucun engagement ni carte bancaire.',
    limits: {
      links: 10,
      qrCodes: 10,
      forms: 1,
      files: 5,
      fileSizeMb: 25,
      retentionDays: 7,
    },
    features: [
      '10 liens courts sécurisés',
      '10 QR codes dynamiques',
      '1 formulaire en ligne actif',
      '5 fichiers partagés (max 25 Mo / fichier)',
      'Rétention des fichiers 7 jours',
      'Statistiques de base (7 jours)',
      'Badge Blipzy discret',
    ],
  },
  STARTER: {
    name: 'STARTER',
    label: 'Starter',
    price: '2 500 FCFA',
    period: 'par mois (~4 €)',
    description: 'Pour les indépendants, commerçants locaux et professionnels actifs.',
    badge: 'Populaire',
    popular: true,
    limits: {
      links: 100,
      qrCodes: 100,
      forms: 5,
      files: 50,
      fileSizeMb: 100,
      retentionDays: 30,
    },
    features: [
      '100 liens courts par mois',
      '100 QR codes dynamiques modifiables',
      '5 formulaires en ligne actifs',
      '50 fichiers (max 100 Mo / fichier)',
      'Rétention des fichiers 30 jours',
      'Historique statistique 30 jours',
      'Suppression de la marque Blipzy',
      'Support prioritaire WhatsApp',
    ],
  },
  PRO: {
    name: 'PRO',
    label: 'Pro',
    price: '7 000 FCFA',
    period: 'par mois (~11 €)',
    description: 'Pour les créateurs, organisateurs réguliers d’événements et PME.',
    badge: 'Recommandé',
    limits: {
      links: 'Illimité',
      qrCodes: 'Illimité',
      forms: 'Illimité',
      files: 200,
      fileSizeMb: 500,
      retentionDays: 90,
    },
    features: [
      'Liens courts ILLIMITÉS',
      'QR codes dynamiques ILLIMITÉS',
      'Formulaires ILLIMITÉS',
      '200 fichiers (max 500 Mo / fichier)',
      'Rétention des fichiers 90 jours',
      'Historique complet + Export CSV',
      'Personnalisation du logo sur QR code',
      'Pages de téléchargement personnalisées',
    ],
  },
  BUSINESS: {
    name: 'BUSINESS',
    label: 'Business / Agence',
    price: '20 000 FCFA',
    period: 'par mois (~30 €)',
    description: 'Pour les agences, associations d’envergure, écoles et structures exigeantes.',
    limits: {
      links: 'Illimité',
      qrCodes: 'Illimité',
      forms: 'Illimité',
      files: 'Illimité',
      fileSizeMb: 1024,
      retentionDays: 365,
    },
    features: [
      'Tout ce qui est dans le plan Pro',
      'Jusqu’à 3 sièges utilisateurs inclus',
      'Fichiers jusqu’à 1 Go par envoi',
      'Rétention fichiers 1 an',
      'Nom de domaine personnalisé inclus',
      'Statistiques avancées & Export multi-comptes',
      'Support dédié & Onboarding personnalisé',
    ],
  },
};

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const billingApi = {
  /**
   * Demander un changement de plan (envoie un email à l'admin kantchiezeckiel@gmail.com)
   */
  async requestPlanChange(payload: {
    requestedPlan: string;
    note?: string;
    paymentMethod?: string;
    whatsappNumber?: string;
  }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_URL}/auth/request-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la demande de changement de plan.');
    }
    return body;
  },

  /**
   * Soumettre un ticket / message au support (envoie un email à l'admin kantchiezeckiel@gmail.com)
   */
  async submitSupportTicket(payload: {
    subject: string;
    message: string;
    category?: string;
  }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_URL}/auth/support-ticket`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de l’envoi de votre message.');
    }
    return body;
  },
};
