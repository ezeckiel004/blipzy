const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export interface AdminUserItem {
  id: string;
  email: string;
  name: string | null;
  role: 'USER' | 'ADMIN';
  plan: 'FREE' | 'STARTER' | 'PRO' | 'BUSINESS';
  isEmailVerified: boolean;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
  resourcesCount: {
    links: number;
    qrCodes: number;
    files: number;
    forms: number;
  };
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const adminApi = {
  /**
   * Récupérer tous les utilisateurs
   */
  async getUsers(): Promise<{ totalUsers: number; users: AdminUserItem[] }> {
    const res = await fetch(`${API_URL}/admin/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors du chargement des utilisateurs.');
    }
    return body.data || body;
  },

  /**
   * Modifier le plan d'un utilisateur (ex: FREE -> STARTER ou PRO)
   */
  async updateUserPlan(
    userId: string,
    plan: 'FREE' | 'STARTER' | 'PRO',
  ): Promise<{ message: string; user: any }> {
    const res = await fetch(`${API_URL}/admin/users/${userId}/plan`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify({ plan }),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la mise à jour du plan.');
    }
    return body.data || body;
  },

  /**
   * Modifier le rôle d'un utilisateur
   */
  async updateUserRole(
    userId: string,
    role: 'USER' | 'ADMIN',
  ): Promise<{ message: string; user: any }> {
    const res = await fetch(`${API_URL}/admin/users/${userId}/role`, {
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
      throw new Error(body?.message || 'Erreur lors de la mise à jour du rôle.');
    }
    return body.data || body;
  },

  /**
   * Supprimer un utilisateur
   */
  async deleteUser(userId: string): Promise<{ message: string }> {
    const res = await fetch(`${API_URL}/admin/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || "Erreur lors de la suppression de l'utilisateur.");
    }
    return body.data || body;
  },
};
