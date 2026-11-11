const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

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
  type: 'form' | 'qr' | 'link';
  summary: string;
  data: AiGeneratedForm | AiGeneratedQr | AiGeneratedLink;
}

export const aiAssistantApi = {
  /**
   * Vérifie le statut d'éligibilité (Plan Pro / Business / Admin)
   */
  async getStatus(): Promise<AiAssistantStatus> {
    try {
      const res = await fetch(`${API_URL}/ai-assistant/status`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });
      if (!res.ok) {
        return {
          hasProAccess: false,
          plan: 'FREE',
          role: 'USER',
          message: 'Fonctionnalité réservée aux forfaits Pro.',
        };
      }
      return await res.json();
    } catch {
      return {
        hasProAccess: false,
        plan: 'FREE',
        role: 'USER',
        message: 'Impossible de vérifier le statut de votre forfait.',
      };
    }
  },

  /**
   * Génère un actif structuré (form, qr, link) via l'IA
   */
  async generate(prompt: string, mode: 'auto' | 'form' | 'qr' | 'link' = 'auto'): Promise<{
    success: boolean;
    result: AiGenerationResult;
  }> {
    const res = await fetch(`${API_URL}/ai-assistant/generate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ prompt, mode }),
    });

    const json = await res.json();

    if (!res.ok) {
      if (res.status === 403) {
        const error = new Error(json?.message || "L'Assistant IA est exclusivement réservé aux forfaits Pro et Business.");
        (error as any).isPlanRestricted = true;
        (error as any).currentPlan = json?.currentPlan;
        throw error;
      }
      throw new Error(json?.message || "Erreur lors de la génération avec l'IA.");
    }

    return json;
  },
};
