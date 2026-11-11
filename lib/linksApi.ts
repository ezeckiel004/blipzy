const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || 'https://blipzy-ecru.vercel.app';
}

export function formatShortUrl(slug: string): string {
  return `${getBaseUrl()}/r/${slug}`;
}

export interface LinkItem {
  id: string;
  title: string;
  originalUrl: string;
  slug: string;
  shortUrl: string;
  clicks: number;
  isActive: boolean;
  hasPassword?: boolean;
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
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('blipzy_token');
  const activeWsId = localStorage.getItem('blipzy_active_workspace_id');
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (activeWsId) headers['x-workspace-id'] = activeWsId;
  return headers;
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
    const rawLinks: LinkItem[] = body.data?.links || body.links || [];
    return rawLinks.map((l) => ({
      ...l,
      shortUrl: formatShortUrl(l.slug),
    }));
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
    const result: LinkDetailResponse = body.data || body;
    if (result.link) {
      result.link.shortUrl = formatShortUrl(result.link.slug);
    }
    return result;
  },

  async create(data: {
    originalUrl: string;
    title?: string;
    slug?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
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
    const link: LinkItem = body.data?.link || body.link;
    return {
      message: body.message || 'Lien créé avec succès',
      link: {
        ...link,
        shortUrl: formatShortUrl(link.slug),
      },
    };
  },

  async update(id: string, data: Partial<LinkItem> & { password?: string }): Promise<LinkItem> {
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
    const link = body.data?.link || body.link;
    return {
      ...link,
      shortUrl: formatShortUrl(link.slug),
    };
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
