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
  albumId?: string | null;
  _count?: {
    downloads: number;
  };
}

export interface SharedAlbumItem {
  id: string;
  title: string;
  description: string | null;
  slug: string;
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
  filesCount: number;
  totalSize: number;
  files: SharedFileItem[];
}

export interface UserFileQuotas {
  plan: 'FREE' | 'STARTER' | 'PRO';
  role: 'USER' | 'ADMIN';
  usedFiles: number;
  usedAlbums: number;
  maxFiles: number;
  maxFileSizeMb: number;
  maxRetentionDays: number;
  maxAlbumFiles: number;
  maxAlbumTotalSizeMb: number;
}

export interface PublicAlbumFileItem {
  id: string;
  title: string;
  originalName: string;
  slug: string;
  fileSize: number;
  mimeType: string;
  extension: string;
  createdAt: string;
}

export interface PublicFileInfo {
  type: 'file';
  id: string;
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
  album?: { id: string; title: string; slug: string } | null;
  workspace?: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    brandColor: string | null;
    hideBranding: boolean;
    footerText: string | null;
  } | null;
}

export interface PublicAlbumInfo {
  type: 'album';
  id: string;
  title: string;
  description: string | null;
  slug: string;
  hasPassword: boolean;
  expiresAt: string | null;
  maxDownloads: number | null;
  downloadsCount: number;
  viewsCount: number;
  isExpired: boolean;
  isLimitReached: boolean;
  ownerName: string;
  createdAt: string;
  totalFiles: number;
  totalSize: number;
  files: PublicAlbumFileItem[];
  workspace?: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    brandColor: string | null;
    hideBranding: boolean;
    footerText: string | null;
  } | null;
}

export type PublicShareInfo = PublicFileInfo | PublicAlbumInfo;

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
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('blipzy_token');
  const activeWsId = localStorage.getItem('blipzy_active_workspace_id');
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (activeWsId) headers['x-workspace-id'] = activeWsId;
  return headers;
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
   * Récupérer tous les fichiers et albums de l'utilisateur
   */
  async getAll(): Promise<{ files: SharedFileItem[]; albums: SharedAlbumItem[] }> {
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
        return { files: [], albums: [] };
      }

      const body = await res.json();
      const data = body?.data !== undefined ? body.data : body;
      const files = Array.isArray(data?.files)
        ? data.files
        : Array.isArray(data)
        ? data
        : Array.isArray(body?.files)
        ? body.files
        : [];
      const albums = Array.isArray(data?.albums)
        ? data.albums
        : Array.isArray(body?.albums)
        ? body.albums
        : [];
      return { files, albums };
    } catch (err) {
      console.warn('Erreur chargement fichiers:', err);
      return { files: [], albums: [] };
    }
  },

  /**
   * Récupérer les quotas de fichiers et d'albums selon le forfait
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
   * Upload réel d'un fichier unique avec barre de progression XMLHttpRequest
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

      const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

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
   * Upload groupé d'un Album multi-fichiers
   */
  async uploadAlbum(
    files: File[],
    options: {
      title: string;
      description?: string;
      slug?: string;
      password?: string;
      expiresInDays?: number;
      maxDownloads?: number;
    },
    onProgress?: (percentage: number) => void,
  ): Promise<{ album: SharedAlbumItem; id: string; slug: string }> {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();

      for (const f of files) {
        formData.append('files', f);
      }
      formData.append('title', options.title);
      if (options.description) formData.append('description', options.description);
      if (options.slug) formData.append('slug', options.slug);
      if (options.password) formData.append('password', options.password);
      if (options.expiresInDays) formData.append('expiresInDays', String(options.expiresInDays));
      if (options.maxDownloads) formData.append('maxDownloads', String(options.maxDownloads));

      xhr.open('POST', `${API_URL}/files/album/upload`, true);

      const token = typeof window !== 'undefined' ? localStorage.getItem('blipzy_token') : null;
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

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
            const albumItem = data?.album || data;
            const slug = data?.slug || albumItem?.slug || '';
            const id = data?.id || albumItem?.id || '';
            resolve({
              album: albumItem,
              id,
              slug,
            });
          } else {
            reject(new Error(res?.message || 'Erreur lors de l’upload de l’album.'));
          }
        } catch {
          reject(new Error('Réponse invalide du serveur lors de l’upload de l’album.'));
        }
      };

      xhr.onerror = () => {
        reject(new Error('Erreur réseau lors du téléversement de l’album.'));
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
    const data = body?.data !== undefined ? body.data : body;
    return data.file || data;
  },

  /**
   * Mettre à jour un album partagé
   */
  async updateAlbum(
    id: string,
    payload: {
      title?: string;
      description?: string;
      password?: string;
      expiresAt?: string;
      maxDownloads?: number;
      isActive?: boolean;
    },
  ): Promise<SharedAlbumItem> {
    const res = await fetch(`${API_URL}/files/album/${id}`, {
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
      throw new Error(body?.message || 'Erreur lors de la mise à jour de l’album.');
    }
    const data = body?.data !== undefined ? body.data : body;
    return data.album || data;
  },

  /**
   * Supprimer un fichier unique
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
   * Supprimer un album entier et ses fichiers
   */
  async deleteAlbum(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/files/album/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.message || 'Erreur lors de la suppression de l’album.');
    }
  },

  /**
   * Informations publiques pour la page /f/[slug] (Fichier ou Album)
   */
  async getPublicInfo(slug: string): Promise<PublicShareInfo> {
    const res = await fetch(`${API_URL}/files/public/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Fichier ou album introuvable ou indisponible.');
    }
    return body.data || body;
  },

  /**
   * Vérifier le mot de passe d'un fichier ou album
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
    return body?.data !== undefined ? body.data : body;
  },

  /**
   * Vérifier le mot de passe d'un album
   */
  async verifyAlbumPassword(slug: string, password: string): Promise<{ valid: boolean; message?: string }> {
    const res = await fetch(`${API_URL}/files/public/album/${slug}/verify-password`, {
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
    return body?.data !== undefined ? body.data : body;
  },

  /**
   * URL directe de téléchargement d'un fichier unitaire
   */
  getDownloadUrl(slug: string, password?: string): string {
    const params = new URLSearchParams();
    if (password) params.set('password', password);
    const qs = params.toString();
    return `${API_URL}/files/public/${slug}/download${qs ? `?${qs}` : ''}`;
  },

  /**
   * URL directe de téléchargement ZIP pour un album (complet ou sélection d'IDs)
   */
  getAlbumZipDownloadUrl(slug: string, password?: string, fileIds?: string[]): string {
    const params = new URLSearchParams();
    if (password) params.set('password', password);
    if (fileIds && fileIds.length > 0) params.set('fileIds', fileIds.join(','));
    const qs = params.toString();
    return `${API_URL}/files/public/album/${slug}/download-zip${qs ? `?${qs}` : ''}`;
  },

  /**
   * URL directe de prévisualisation d'un fichier
   */
  getPreviewUrl(slug: string, password?: string): string {
    const params = new URLSearchParams();
    if (password) params.set('password', password);
    const qs = params.toString();
    return `${API_URL}/files/public/${slug}/preview${qs ? `?${qs}` : ''}`;
  },
};
