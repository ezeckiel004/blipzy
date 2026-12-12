import { asCaughtError } from "@/lib/errors";
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('blipzy_token');
    const wsId = localStorage.getItem('blipzy_active_workspace_id');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    if (wsId) headers['x-workspace-id'] = wsId;
  }
  return headers;
}

export interface AiAssistantStatus {
  hasProAccess: boolean;
  plan: string;
  role: string;
  message: string;
}

export interface AiGeneratedForm {
  title: string;
  description: string;
  slug: string;
  submitButtonText: string;
  successMessage: string;
  isExamMode: boolean;
  timeLimitMinutes: number | null;
  blockCopyPaste: boolean;
  fieldsConfig: Array<{
    id: string;
    label: string;
    type: string;
    required: boolean;
    placeholder?: string;
    options?: string[];
  }>;
}

export interface AiGeneratedQr {
  title: string;
  slug: string;
  type: string;
  content: string;
  destinationUrl: string | null;
  isDynamic: boolean;
  foreground: string;
  background: string;
  dotStyle: string;
  cornerStyle: string;
}

export interface AiGeneratedLink {
  title: string;
  originalUrl: string;
  slug: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
}

export interface AiGenerationResult {
  type: 'chat' | 'form' | 'qr' | 'link';
  summary: string;
  data?: AiGeneratedForm | AiGeneratedQr | AiGeneratedLink | Record<string, unknown>;
}

export const aiAssistantApi = {
  /**
   * Vérifie le statut d'éligibilité (Plan Pro / Business / Admin)
   */
  async getStatus(): Promise<AiAssistantStatus> {
    // Lecture de secours depuis le stockage local si l'API est injoignable
    const getLocalFallback = (): AiAssistantStatus => {
      if (typeof window !== 'undefined') {
        try {
          const raw = localStorage.getItem('blipzy_user');
          if (raw) {
            const u = JSON.parse(raw);
            const plan = (u?.plan || 'FREE').toUpperCase();
            const role = (u?.role || 'USER').toUpperCase();
            const isPro = plan === 'PRO' || plan === 'BUSINESS' || role === 'ADMIN';
            return {
              hasProAccess: isPro,
              plan,
              role,
              message: isPro
                ? 'Assistant IA actif pour votre compte Pro.'
                : 'Fonctionnalité réservée aux forfaits Pro.',
            };
          }
        } catch {}
      }
      return {
        hasProAccess: false,
        plan: 'FREE',
        role: 'USER',
        message: 'Fonctionnalité réservée aux forfaits Pro.',
      };
    };

    try {
      const res = await fetch(`${API_URL}/ai-assistant/status`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });
      if (!res.ok) {
        return getLocalFallback();
      }
      const json = await res.json();
      return json?.data || json;
    } catch {
      return getLocalFallback();
    }
  },

  /**
   * Génère un actif structuré (form, qr, link) ou engage une conversation naturelle avec l'IA
   */
  async generate(
    prompt: string,
    mode: 'auto' | 'chat' | 'form' | 'qr' | 'link' = 'auto',
    language: string = 'fr',
    history?: Array<{ role: 'user' | 'assistant'; content: string }>,
  ): Promise<{
    success: boolean;
    result: AiGenerationResult;
  }> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    let res: Response;
    try {
      res = await fetch(`${API_URL}/ai-assistant/generate`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ prompt, mode, language, history }),
        signal: controller.signal,
      });
    } catch (rawError) {
   const err = asCaughtError(rawError);
      if (err?.name === 'AbortError') {
        throw new Error("Le serveur met trop de temps à répondre. Veuillez réessayer.");
      }
      throw rawError;
    } finally {
      clearTimeout(timeoutId);
    }

    const json = await res.json();

    if (!res.ok) {
      if (res.status === 403) {
        const error = new Error(json?.message || "L'Assistant IA est exclusivement réservé aux forfaits Pro et Business.") as Error & {
          isPlanRestricted?: boolean;
          currentPlan?: string;
        };
        error.isPlanRestricted = true;
        error.currentPlan = json?.currentPlan;
        throw error;
      }
      throw new Error(json?.message || "Erreur lors de la génération avec l'IA.");
    }

    // Déballage robuste qu'il y ait TransformInterceptor (NestJS data: {...}) ou non
    const rawData = json?.data || json;
    const rawResult = rawData?.result || rawData;

    let resolvedType: 'chat' | 'form' | 'qr' | 'link' = 'chat';
    if (rawResult?.type === 'form' || mode === 'form') resolvedType = 'form';
    else if (rawResult?.type === 'qr' || mode === 'qr') resolvedType = 'qr';
    else if (rawResult?.type === 'link' || mode === 'link') resolvedType = 'link';
    else resolvedType = 'chat';

    return {
      success: true,
      result: {
        type: resolvedType,
        summary: rawResult?.summary || rawResult?.message || (rawResult?.type === 'chat' ? rawResult?.text : "Ressource personnalisée conçue par l'IA"),
        data: rawResult?.data,
      },
    };
  },
};
