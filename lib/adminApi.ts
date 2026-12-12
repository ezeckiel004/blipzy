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

async function parseApiResponse(res: Response, defaultError: string) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await res.text();
    if (res.status === 404 || text.includes('Cannot GET')) {
      throw new Error(
        "Le module administrateur est en cours de redémarrage sur Render (propagation en cours). Veuillez patienter une minute puis cliquer sur Rafraîchir."
      );
    }
    throw new Error(defaultError);
  }

  const body = await res.json();
  if (!res.ok) {
    throw new Error(body?.message || defaultError);
  }
  return body.data || body;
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

    return await parseApiResponse(res, 'Erreur lors du chargement des utilisateurs.');
  },

  /**
   * Modifier le plan d'un utilisateur (ex: FREE -> STARTER ou PRO)
   */
  async updateUserPlan(
    userId: string,
    plan: 'FREE' | 'STARTER' | 'PRO',
  ): Promise<{ message: string; user: Record<string, unknown> }> {
    const res = await fetch(`${API_URL}/admin/users/${userId}/plan`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify({ plan }),
    });

    return await parseApiResponse(res, 'Erreur lors de la mise à jour du plan.');
  },

  /**
   * Modifier le rôle d'un utilisateur
   */
  async updateUserRole(
    userId: string,
    role: 'USER' | 'ADMIN',
  ): Promise<{ message: string; user: Record<string, unknown> }> {
    const res = await fetch(`${API_URL}/admin/users/${userId}/role`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify({ role }),
    });

    return await parseApiResponse(res, 'Erreur lors de la mise à jour du rôle.');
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

    return await parseApiResponse(res, "Erreur lors de la suppression de l'utilisateur.");
  },
};
