import { asCaughtError } from "@/lib/errors";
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

export type FormFieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'phone'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'rating'
  | 'opinion_scale'
  | 'yes_no'
  | 'date'
  | 'time'
  | 'url'
  | 'file'
  | 'audio'
  | 'signature'
  | 'section';

const FORM_FIELD_TYPES: FormFieldType[] = [
  'text',
  'textarea',
  'email',
  'phone',
  'number',
  'select',
  'radio',
  'checkbox',
  'rating',
  'opinion_scale',
  'yes_no',
  'date',
  'time',
  'url',
  'file',
  'audio',
  'signature',
  'section',
];

/** Map any incoming field type string to a supported field type. */
export function normalizeFieldType(type: string): FormFieldType {
  return FORM_FIELD_TYPES.includes(type as FormFieldType) ? (type as FormFieldType) : 'text';
}

export interface FormFieldDefinition {
  id: string;
  label: string;
  type: FormFieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  helpText?: string;
  min?: number;
  max?: number;
  accept?: string;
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
  isExamMode?: boolean;
  timeLimitMinutes?: number | null;
  maxViolations?: number;
  blockCopyPaste?: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    submissions: number;
  };
}

export interface FormSubmissionItem {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  ipAddress: string | null;
  userAgent: string | null;
  tabSwitchCount?: number;
  isDisqualified?: boolean;
  durationSeconds?: number;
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
  isExamMode?: boolean;
  timeLimitMinutes?: number | null;
  maxViolations?: number;
  blockCopyPaste?: boolean;
  creatorName: string;
  workspace?: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    brandColor: string | null;
    hideBranding: boolean;
    footerText: string | null;
  } | null;
}

function getAuthHeader(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('blipzy_token');
  const activeWsId = localStorage.getItem('blipzy_active_workspace_id');
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (activeWsId) headers['x-workspace-id'] = activeWsId;
  return headers;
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
    isExamMode?: boolean;
    timeLimitMinutes?: number | null;
    maxViolations?: number;
    blockCopyPaste?: boolean;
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
      isExamMode?: boolean;
      timeLimitMinutes?: number | null;
      maxViolations?: number;
      blockCopyPaste?: boolean;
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
    const cleanSlug = (slug || '').trim();

    try {
      const res = await fetch(`${API_URL}/forms/public/${encodeURIComponent(cleanSlug)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      });

      if (res.ok) {
        const body = await res.json();
        const data = body.data || body;

        let fieldsConfig = data.fieldsConfig;
        if (typeof fieldsConfig === 'string') {
          try {
            fieldsConfig = JSON.parse(fieldsConfig);
          } catch {
            fieldsConfig = [];
          }
        }
        if (!Array.isArray(fieldsConfig)) {
          fieldsConfig = [];
        }

        return {
          id: data.id,
          title: data.title,
          description: data.description || null,
          slug: data.slug,
          fieldsConfig,
          submitButtonText: data.submitButtonText || 'Envoyer',
          isPublished: data.isPublished !== false,
          isExamMode: Boolean(data.isExamMode),
          timeLimitMinutes: data.timeLimitMinutes ?? null,
          maxViolations: data.maxViolations ?? 3,
          blockCopyPaste: Boolean(data.blockCopyPaste),
          creatorName: data.creatorName || 'Blipzy',
          workspace: data.workspace || null,
        };
      }
    } catch (err) {
      console.warn('Erreur API backend pour formulaire public, tentative fallback mock:', err);
    }

    // Fallback Mock Forms si introuvable dans l'API backend
    const { mockForms } = await import('@/lib/mockData');
    const lower = cleanSlug.toLowerCase();
    const mock = mockForms.find(
      (m) =>
        m.id.toLowerCase() === lower ||
        m.title.toLowerCase().replace(/[^a-z0-9]/g, '-').includes(lower) ||
        lower.includes(m.id.toLowerCase()),
    );

    if (mock) {
      const adaptedFields: FormFieldDefinition[] = (mock.fields || []).map((f) => ({
        id: f.id,
        label: f.label,
        type: normalizeFieldType(f.type),
        required: f.required,
        placeholder: f.placeholder,
        options: f.options,
      }));

      return {
        id: mock.id,
        title: mock.title,
        description: 'Formulaire de démonstration Blipzy pour tester la collecte de réponses.',
        slug: mock.id,
        fieldsConfig: adaptedFields,
        submitButtonText: 'Envoyer ma réponse',
        isPublished: true,
        isExamMode: false,
        timeLimitMinutes: null,
        maxViolations: 3,
        blockCopyPaste: false,
        creatorName: 'Équipe Blipzy',
      };
    }

    throw new Error('Ce formulaire est introuvable ou n’accepte plus de réponses.');
  },

  /**
   * Soumettre les réponses à un formulaire public
   */
  async submit(
    slug: string,
    data: Record<string, unknown>,
    examMetrics?: {
      tabSwitchCount?: number;
      isDisqualified?: boolean;
      durationSeconds?: number;
      violations?: Array<{ type: string; timestamp: string; message?: string }>;
    },
  ): Promise<{ success: boolean; message: string; redirectUrl?: string | null }> {
    const cleanSlug = (slug || '').trim();

    try {
      const res = await fetch(`${API_URL}/forms/public/${encodeURIComponent(cleanSlug)}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data, examMetrics }),
      });

      if (res.ok) {
        const body = await res.json();
        const payload = body.data || body;
        return {
          success: true,
          message: payload.message || 'Votre réponse a été enregistrée avec succès !',
          redirectUrl: payload.redirectUrl || null,
        };
      }

      const body = await res.json().catch(() => ({}));
      if (res.status !== 404) {
        throw new Error(body?.message || 'Erreur lors de l’envoi de votre réponse.');
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      if (err.message && !err.message.includes('404') && !err.message.includes('Failed to fetch')) {
        throw rawError;
      }
    }

    // Fallback Mock Form submission
    const { mockForms } = await import('@/lib/mockData');
    const lower = cleanSlug.toLowerCase();
    const isMock = mockForms.some(
      (m) =>
        m.id.toLowerCase() === lower ||
        m.title.toLowerCase().replace(/[^a-z0-9]/g, '-').includes(lower),
    );

    if (isMock) {
      return {
        success: true,
        message: 'Merci ! Votre réponse de test a bien été enregistrée avec succès.',
        redirectUrl: null,
      };
    }

    throw new Error('Erreur lors de l’envoi. Veuillez réessayer.');
  },

  /**
   * Upload d'un fichier média (audio/document) pour un formulaire public sur Cloudflare R2
   */
  async uploadPublicMedia(
    slug: string,
    file: File | Blob,
    fileName?: string,
  ): Promise<{ url: string; key: string; name: string; size: number; mimeType: string; type: string }> {
    const formData = new FormData();
    const nameToUse = fileName || (file as File).name || `audio-recording-${Date.now()}.webm`;
    formData.append('file', file, nameToUse);

    const res = await fetch(`${API_URL}/forms/public/${encodeURIComponent(slug)}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.message || 'Erreur lors de l’upload du fichier audio.');
    }

    const body = await res.json();
    return body.data || body;
  },

  /**
   * URL de téléchargement du CSV des réponses
   */
  getExportCsvUrl(id: string): string {
    return `${API_URL}/forms/${id}/export`;
  },
};
