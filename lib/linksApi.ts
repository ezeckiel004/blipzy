const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface LinkItem {
  id: string;
  title: string;
  originalUrl: string;
  slug: string;
  shortUrl: string;
  clicks: number;
  isActive: boolean;
  expiresAt: string | null;
  maxClicks: number | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    analytics: number;
  };
}

export interface LinkDetailResponse {
  link: LinkItem;
  stats: {
    totalClicks: number;
    clicksOverTime: { date: string; clicks: number }[];
    topReferrers: { name: string; count: number; percentage: number }[];
    devices: { name: string; count: number; percentage: number }[];
    browsers: { name: string; count: number; percentage: number }[];
    countries: { name: string; count: number; percentage: number }[];
    recentActivity: {
      id: string;
      ipAddress: string | null;
      referrer: string | null;
      browser: string | null;
      os: string | null;
      device: string | null;
      country: string | null;
      createdAt: string;
    }[];
  };
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const linksApi = {
  async getAll(): Promise<LinkItem[]> {
    const res = await fetch(`${API_URL}/links`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors du chargement des liens.');
    }
    return body.data?.links || body.links || [];
  },

  async getOne(id: string): Promise<LinkDetailResponse> {
    const res = await fetch(`${API_URL}/links/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Lien introuvable.');
    }
    return body.data || body;
  },

  async create(data: {
    originalUrl: string;
    title?: string;
    slug?: string;
    expiresAt?: string;
    maxClicks?: number;
    password?: string;
  }): Promise<{ message: string; link: LinkItem }> {
    const res = await fetch(`${API_URL}/links`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la création du lien.');
    }
    return body.data || body;
  },

  async update(id: string, data: Partial<LinkItem>): Promise<LinkItem> {
    const res = await fetch(`${API_URL}/links/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la mise à jour.');
    }
    return body.data?.link || body.link;
  },

  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/links/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la suppression.');
    }
  },
};
