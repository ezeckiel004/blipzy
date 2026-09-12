const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || 'https://blipzy-ecru.vercel.app';
}

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormFieldDefinition {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'email' | 'phone' | 'select' | 'radio' | 'checkbox' | 'file';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  helpText?: string;
}

export interface FormItem {
  id: string;
  title: string;
  description: string | null;
  slug: string;
  fieldsConfig: FormFieldDefinition[];
  submitButtonText: string;
  successMessage: string;
  redirectUrl: string | null;
  isPublished: boolean;
  viewsCount: number;
  submissionsCount: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    submissions: number;
  };
}

export interface FormSubmissionItem {
  id: string;
  formId: string;
  data: Record<string, any>;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

export interface FormDetailResponse {
  form: FormItem;
  stats: {
    totalViews: number;
    totalSubmissions: number;
    completionRate: number;
    submissionsOverTime: { date: string; count: number }[];
    recentSubmissions: FormSubmissionItem[];
  };
}

export interface UserFormQuotas {
  plan: 'FREE' | 'STARTER' | 'PRO';
  role: 'USER' | 'ADMIN';
  usedForms: number;
  maxForms: number;
}

export interface PublicFormInfo {
  id: string;
  title: string;
  description: string | null;
  slug: string;
  fieldsConfig: FormFieldDefinition[];
  submitButtonText: string;
  isPublished: boolean;
  creatorName: string;
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const formsApi = {
  /**
   * Lister tous les formulaires de l'utilisateur
   */
  async getAll(): Promise<FormItem[]> {
    try {
      const res = await fetch(`${API_URL}/forms`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        credentials: 'include',
      });

      if (!res.ok) return [];

      const body = await res.json();
      const data = body.data || body;
      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.forms)) return data.forms;
      return [];
    } catch (err) {
      console.warn('Erreur chargement formulaires:', err);
      return [];
    }
  },

  /**
   * Récupérer les quotas de formulaires
   */
  async getQuotas(): Promise<UserFormQuotas> {
    const res = await fetch(`${API_URL}/forms/quotas`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Impossible de charger les quotas.');
    }
    return body.data || body;
  },

  /**
   * Détail d'un formulaire et ses réponses
   */
  async getOne(id: string): Promise<FormDetailResponse> {
    const res = await fetch(`${API_URL}/forms/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Formulaire introuvable.');
    }
    return body.data || body;
  },

  /**
   * Créer un nouveau formulaire
   */
  async create(payload: {
    title: string;
    description?: string;
    slug?: string;
    fieldsConfig: FormFieldDefinition[];
    submitButtonText?: string;
    successMessage?: string;
    redirectUrl?: string;
    isPublished?: boolean;
  }): Promise<{ form: FormItem; id: string; slug: string }> {
    const res = await fetch(`${API_URL}/forms`, {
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
      throw new Error(body?.message || 'Erreur lors de la création du formulaire.');
    }
    const data = body.data || body;
    return {
      form: data.form || data,
      id: data.id || data.form?.id,
      slug: data.slug || data.form?.slug,
    };
  },

  /**
   * Mettre à jour un formulaire
   */
  async update(
    id: string,
    payload: {
      title?: string;
      description?: string;
      fieldsConfig?: FormFieldDefinition[];
      submitButtonText?: string;
      successMessage?: string;
      redirectUrl?: string;
      isPublished?: boolean;
    },
  ): Promise<FormItem> {
    const res = await fetch(`${API_URL}/forms/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la mise à jour.');
    }
    const data = body.data || body;
    return data.form || data;
  },

  /**
   * Supprimer un formulaire
   */
  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/forms/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.message || 'Erreur lors de la suppression.');
    }
  },

  /**
   * Récupérer les données publiques d'un formulaire pour les répondants
   */
  async getPublic(slug: string): Promise<PublicFormInfo> {
    const res = await fetch(`${API_URL}/forms/public/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Formulaire introuvable ou indisponible.');
    }
    return body.data || body;
  },

  /**
   * Soumettre les réponses à un formulaire public
   */
  async submit(
    slug: string,
    data: Record<string, any>,
  ): Promise<{ success: boolean; message: string; redirectUrl?: string | null }> {
    const res = await fetch(`${API_URL}/forms/public/${slug}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data }),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de l’envoi de votre réponse.');
    }
    return body.data || body;
  },

  /**
   * URL de téléchargement du CSV des réponses
   */
  getExportCsvUrl(id: string): string {
    return `${API_URL}/forms/${id}/export`;
  },
};
