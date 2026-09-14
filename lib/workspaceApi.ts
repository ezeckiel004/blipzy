const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || 'https://blipzy-ecru.vercel.app';
}

export function getBaseDomain(): string {
  if (typeof window !== 'undefined' && window.location.host) {
    return window.location.host;
  }
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    try {
      return new URL(appUrl).host;
    } catch {
      return appUrl.replace(/^https?:\/\//, '');
    }
  }
  return 'blipzy-ecru.vercel.app';
}


export interface WorkspaceMemberData {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: 'OWNER' | 'ADMIN' | 'EDITOR' | 'VIEWER';
  status: 'active' | 'invited';
  avatar: string;
  joinedAt: string;
  isCurrentUser: boolean;
  isOwner: boolean;
}

export interface WorkspaceDetails {
  workspace: {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
  };
  plan: 'FREE' | 'STARTER' | 'PRO' | 'BUSINESS';
  currentUserRole: string;
  features: {
    maxSeats: number;
    usedSeats: number;
    allowTeamManagement: boolean;
    allowCustomDomain: boolean;
    allowCustomBranding: boolean;
  };
  stats: {
    linksCount: number;
    qrCount: number;
    filesCount: number;
    formsCount: number;
  };
  members: WorkspaceMemberData[];
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const workspaceApi = {
  /**
   * Récupère un espace de travail public via son slug
   */
  async getPublicWorkspace(slug: string): Promise<{
    workspace: { id: string; name: string; slug: string; createdAt: string };
    links: Array<{ id: string; title: string; slug: string; clicks: number }>;
    forms: Array<{ id: string; title: string; slug: string; submissionsCount: number }>;
    files: Array<{ id: string; title: string; slug: string; fileSize: number; downloadsCount: number }>;
  } | null> {
    try {
      const res = await fetch(`${API_URL}/workspaces/public/${slug}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  /**
   * Récupère l'espace de travail courant avec ses membres et quotas selon le plan
   */
  async getCurrentWorkspace(): Promise<WorkspaceDetails> {
    const res = await fetch(`${API_URL}/workspaces/current`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Impossible de charger l'espace de travail.");
    }
    return body.data || body;
  },

  /**
   * Met à jour les paramètres de l'espace de travail
   */
  async updateWorkspace(payload: {
    name?: string;
    slug?: string;
    customDomain?: string;
    logoUrl?: string;
    brandColor?: string;
    removeBranding?: boolean;
  }): Promise<{ message: string; workspace: any }> {
    const res = await fetch(`${API_URL}/workspaces/current`, {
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
      throw new Error(body?.message || "Erreur lors de la mise à jour de l'espace.");
    }
    return body.data || body;
  },

  /**
   * Invite un collaborateur (contrôlé par les quotas du plan)
   */
  async inviteMember(payload: {
    email: string;
    name?: string;
    role: 'ADMIN' | 'EDITOR' | 'VIEWER';
  }): Promise<{ message: string; member: WorkspaceMemberData }> {
    const res = await fetch(`${API_URL}/workspaces/current/members`, {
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
      throw new Error(body?.message || "Erreur lors de l'invitation du collaborateur.");
    }
    return body.data || body;
  },

  /**
   * Supprime un collaborateur de l'espace
   */
  async removeMember(memberId: string): Promise<{ message: string }> {
    const res = await fetch(`${API_URL}/workspaces/current/members/${memberId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Erreur lors de la suppression du membre.");
    }
    return body.data || body;
  },

  /**
   * Modifie le rôle d'un collaborateur
   */
  async updateMemberRole(
    memberId: string,
    role: 'ADMIN' | 'EDITOR' | 'VIEWER',
  ): Promise<{ message: string; member: any }> {
    const res = await fetch(`${API_URL}/workspaces/current/members/${memberId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify({ role }),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Erreur lors de la mise à jour du rôle.");
    }
    return body.data || body;
  },
};
