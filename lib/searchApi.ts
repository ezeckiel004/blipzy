const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface SearchResultLink {
  id: string;
  type: 'link';
  title: string;
  subtitle?: string;
  slug: string;
  url: string;
  badge?: string;
  createdAt: string;
}

export interface SearchResultQr {
  id: string;
  type: 'qr';
  title: string;
  subtitle?: string;
  slug: string;
  url: string;
  badge?: string;
  qrType?: string;
  createdAt: string;
}

export interface SearchResultFile {
  id: string;
  type: 'file';
  title: string;
  subtitle?: string;
  slug: string;
  url: string;
  fileSize?: number;
  extension?: string;
  badge?: string;
  createdAt: string;
}

export interface SearchResultAlbum {
  id: string;
  type: 'album';
  title: string;
  subtitle?: string;
  slug: string;
  url: string;
  badge?: string;
  createdAt: string;
}

export interface SearchResultForm {
  id: string;
  type: 'form';
  title: string;
  subtitle?: string;
  slug: string;
  url: string;
  badge?: string;
  createdAt: string;
}

export interface GlobalSearchResponse {
  links: SearchResultLink[];
  qrCodes: SearchResultQr[];
  files: SearchResultFile[];
  albums: SearchResultAlbum[];
  forms: SearchResultForm[];
  total: number;
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const searchApi = {
  async search(query: string): Promise<GlobalSearchResponse> {
    if (!query.trim()) {
      return {
        links: [],
        qrCodes: [],
        files: [],
        albums: [],
        forms: [],
        total: 0,
      };
    }

    const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(query.trim())}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la recherche.');
    }

    const payload = body?.data !== undefined ? body.data : body;
    const cleanData = payload?.links ? payload : payload?.data?.links ? payload.data : payload;

    return {
      links: Array.isArray(cleanData?.links) ? cleanData.links : [],
      qrCodes: Array.isArray(cleanData?.qrCodes) ? cleanData.qrCodes : [],
      files: Array.isArray(cleanData?.files) ? cleanData.files : [],
      albums: Array.isArray(cleanData?.albums) ? cleanData.albums : [],
      forms: Array.isArray(cleanData?.forms) ? cleanData.forms : [],
      total: typeof cleanData?.total === 'number' ? cleanData.total : 0,
    };
  },
};
