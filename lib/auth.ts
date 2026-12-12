const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: string;
  plan: string;
  planStatus?: string;
  trialEndsAt?: string | null;
  subscriptionEndsAt?: string | null;
  hasUsedTrial?: boolean;
  isEmailVerified: boolean;
  avatarUrl: string | null;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user?: User;
  accessToken?: string;
  tokens?: {
    accessToken: string;
    refreshToken: string;
  };
  requiresVerification?: boolean;
  email?: string;
}

export const authApi = {
  async register(data: { email: string; password: string; name?: string }): Promise<AuthResponse> {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Une erreur est survenue lors de l'inscription.");
    }
    return body.data || body;
  },

  async verifyEmail(data: { email: string; code: string }): Promise<AuthResponse> {
    const res = await fetch(`${API_URL}/auth/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Code de vérification invalide.');
    }
    return body.data || body;
  },

  async resendCode(data: { email: string }): Promise<{ message: string }> {
    const res = await fetch(`${API_URL}/auth/resend-code`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Impossible de renvoyer le code.");
    }
    return body.data || body;
  },

  async login(data: { email: string; password: string }): Promise<AuthResponse> {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      // Détecter si le compte nécessite la vérification email
      if (res.status === 403 && (body?.requiresVerification || body?.message?.includes('valider votre adresse email'))) {
        const error = new Error(body?.message || 'Vérification email requise.') as Error & {
          requiresVerification?: boolean;
          email?: string;
        };
        error.requiresVerification = true;
        error.email = data.email;
        throw error;
      }
      throw new Error(body?.message || 'Identifiants invalides.');
    }
    return body.data || body;
  },

  async logout(): Promise<void> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: 'include',
      });
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('blipzy_token');
        localStorage.removeItem('blipzy_user');
      }
    }
  },

  async getMe(): Promise<{ user: User }> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
    const res = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Session invalide.');
    }
    return body.data || body;
  },
};
