const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || 'https://blipzy-ecru.vercel.app';
}

export interface SharedFileItem {
  id: string;
  title: string;
  originalName: string;
  slug: string;
  fileKey: string;
  fileUrl: string | null;
  fileSize: number; // in bytes
  mimeType: string;
  extension: string;
  hasPassword: boolean;
  expiresAt: string | null;
  maxDownloads: number | null;
  downloadsCount: number;
  viewsCount: number;
  isActive: boolean;
  isExpired: boolean;
  isLimitReached: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    downloads: number;
  };
}

export interface UserFileQuotas {
  plan: 'FREE' | 'STARTER' | 'PRO';
  role: 'USER' | 'ADMIN';
  usedFiles: number;
  maxFiles: number;
  maxFileSizeMb: number;
  maxRetentionDays: number;
}

export interface PublicFileInfo {
  title: string;
  originalName: string;
  slug: string;
  fileSize: number;
  mimeType: string;
  extension: string;
  hasPassword: boolean;
  expiresAt: string | null;
  maxDownloads: number | null;
  downloadsCount: number;
  viewsCount: number;
  isExpired: boolean;
  isLimitReached: boolean;
  ownerName: string;
  createdAt: string;
}

export interface FileDownloadRecord {
  id: string;
  fileId: string;
  ipAddress: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  country: string | null;
  createdAt: string;
}

function getAuthHeader(): Record<string, string> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes === 0) return '0 o';
  const k = 1024;
  const sizes = ['o', 'Ko', 'Mo', 'Go'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export interface FileDetailStats {
  totalDownloads: number;
  totalViews: number;
  downloadsOverTime: { date: string; downloads: number }[];
  devices: { name: string; count: number; percentage: number }[];
  browsers: { name: string; count: number; percentage: number }[];
  os: { name: string; count: number; percentage: number }[];
  countries: { name: string; count: number; percentage: number }[];
  recentActivity: {
    id: string;
    ipAddress: string | null;
    browser: string | null;
    os: string | null;
    device: string | null;
    country: string | null;
    createdAt: string;
  }[];
}

export interface FileDetailResponse {
  file: SharedFileItem;
  stats: FileDetailStats;
}

export const filesApi = {
  /**
   * Récupérer tous les fichiers de l'utilisateur
   */
  async getAll(): Promise<SharedFileItem[]> {
    try {
      const res = await fetch(`${API_URL}/files`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        credentials: 'include',
      });

      if (!res.ok) {
        return [];
      }

      const body = await res.json();
      if (Array.isArray(body)) return body;
      if (Array.isArray(body?.files)) return body.files;
      if (Array.isArray(body?.data?.files)) return body.data.files;
      if (Array.isArray(body?.data)) return body.data;
      return [];
    } catch (err) {
      console.warn('Erreur chargement fichiers:', err);
      return [];
    }
  },

  /**
   * Récupérer les quotas de fichiers selon le forfait
   */
  async getQuotas(): Promise<UserFileQuotas> {
    const res = await fetch(`${API_URL}/files/quotas`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Impossible de récupérer les quotas.');
    }
    return body.data || body;
  },

  /**
   * Récupérer les détails d'un fichier avec son analyse complète
   */
  async getOne(id: string): Promise<FileDetailResponse> {
    const res = await fetch(`${API_URL}/files/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Fichier introuvable.');
    }
    const data = body.data || body;
    return {
      file: data.file || data,
      stats: data.stats || {
        totalDownloads: data.file?.downloadsCount || 0,
        totalViews: data.file?.viewsCount || 0,
        downloadsOverTime: [],
        devices: [],
        browsers: [],
        os: [],
        countries: [],
        recentActivity: [],
      },
    };
  },

  /**
   * Upload réel d'un fichier avec barre de progression XMLHttpRequest
   */
  async upload(
    file: File,
    options?: {
      title?: string;
      slug?: string;
      password?: string;
      expiresInDays?: number;
      maxDownloads?: number;
    },
    onProgress?: (percentage: number) => void,
  ): Promise<{ file: SharedFileItem; id: string; slug: string }> {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();

      formData.append('file', file);
      if (options?.title) formData.append('title', options.title);
      if (options?.slug) formData.append('slug', options.slug);
      if (options?.password) formData.append('password', options.password);
      if (options?.expiresInDays) formData.append('expiresInDays', String(options.expiresInDays));
      if (options?.maxDownloads) formData.append('maxDownloads', String(options.maxDownloads));

      xhr.open('POST', `${API_URL}/files/upload`, true);

      // Auth headers
      const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      // Progress reporting
      if (xhr.upload && onProgress) {
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.round((event.loaded / event.total) * 100);
            onProgress(percent);
          }
        };
      }

      xhr.onload = () => {
        try {
          const res = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) {
            const data = res?.data || res;
            const fileItem = data?.file || data;
            const slug = data?.slug || fileItem?.slug || '';
            const id = data?.id || fileItem?.id || '';
            resolve({
              file: fileItem,
              id,
              slug,
            });
          } else {
            reject(new Error(res?.message || 'Erreur lors de l’upload du fichier.'));
          }
        } catch {
          reject(new Error('Réponse invalide du serveur lors de l’upload.'));
        }
      };

      xhr.onerror = () => {
        reject(new Error('Erreur réseau lors du téléversement du fichier.'));
      };

      xhr.send(formData);
    });
  },

  /**
   * Mettre à jour un fichier partagé
   */
  async update(
    id: string,
    payload: {
      title?: string;
      password?: string;
      expiresAt?: string;
      maxDownloads?: number;
      isActive?: boolean;
    },
  ): Promise<SharedFileItem> {
    const res = await fetch(`${API_URL}/files/${id}`, {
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
    return body.file || body.data || body;
  },

  /**
   * Supprimer un fichier
   */
  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/files/${id}`, {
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
   * Informations publiques pour la page /f/[slug]
   */
  async getPublicInfo(slug: string): Promise<PublicFileInfo> {
    const res = await fetch(`${API_URL}/files/public/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Fichier introuvable ou indisponible.');
    }
    return body.data || body;
  },

  /**
   * Vérifier le mot de passe d'un fichier
   */
  async verifyPassword(slug: string, password: string): Promise<{ valid: boolean; message?: string }> {
    const res = await fetch(`${API_URL}/files/public/${slug}/verify-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Erreur lors de la vérification.');
    }
    return body;
  },

  /**
   * URL directe de téléchargement
   */
  getDownloadUrl(slug: string, password?: string): string {
    const params = new URLSearchParams();
    if (password) params.set('password', password);
    const qs = params.toString();
    return `${API_URL}/files/public/${slug}/download${qs ? `?${qs}` : ''}`;
  },

  /**
   * URL directe de prévisualisation
   */
  getPreviewUrl(slug: string, password?: string): string {
    const params = new URLSearchParams();
    if (password) params.set('password', password);
    const qs = params.toString();
    return `${API_URL}/files/public/${slug}/preview${qs ? `?${qs}` : ''}`;
  },
};
