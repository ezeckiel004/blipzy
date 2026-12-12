const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://blipzy-api.onrender.com/api/v1';

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || 'https://blipzy-ecru.vercel.app';
}

export type QrCodeType =
  | 'URL'
  | 'TEXT'
  | 'WIFI'
  | 'VCARD'
  | 'EMAIL'
  | 'PHONE'
  | 'SMS'
  | 'WHATSAPP';

export type QrDotStyle =
  | 'SQUARE'
  | 'DOTS'
  | 'ROUNDED'
  | 'CLASSY'
  | 'CLASSY_ROUNDED'
  | 'EXTRA_ROUNDED';

export type QrCornerStyle = 'SQUARE' | 'DOT' | 'EXTRA_ROUNDED';

export interface QrCodeItem {
  id: string;
  title: string;
  slug: string;
  type: QrCodeType;
  content: string;
  destinationUrl: string | null;
  isDynamic: boolean;
  foreground: string;
  background: string;
  dotStyle: string;
  cornerStyle: string;
  logoUrl: string | null;
  errorCorrection: string;
  scans: number;
  isActive: boolean;
  hasPassword?: boolean;
  isProtected?: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    analytics: number;
  };
}

export interface QrCodeDetailResponse {
  qr: QrCodeItem;
  stats: {
    totalScans: number;
    scansOverTime: { date: string; scans: number }[];
    devices: { name: string; count: number; percentage: number }[];
    browsers: { name: string; count: number; percentage: number }[];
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
  };
}

export interface CreateQrCodePayload {
  title: string;
  type: QrCodeType;
  content: string;
  destinationUrl?: string;
  isDynamic?: boolean;
  slug?: string;
  foreground?: string;
  background?: string;
  dotStyle?: string;
  cornerStyle?: string;
  logoUrl?: string;
  errorCorrection?: string;
  password?: string;
}

export interface UpdateQrCodePayload {
  title?: string;
  content?: string;
  destinationUrl?: string;
  isDynamic?: boolean;
  foreground?: string;
  background?: string;
  dotStyle?: string;
  cornerStyle?: string;
  logoUrl?: string;
  errorCorrection?: string;
  isActive?: boolean;
  password?: string;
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

// Helpers for formatted content
export const qrContentBuilders = {
  wifi: ({
    ssid,
    password = '',
    encryption = 'WPA',
    hidden = false,
  }: {
    ssid: string;
    password?: string;
    encryption?: 'WPA' | 'WEP' | 'nopass';
    hidden?: boolean;
  }) => {
    const enc = encryption === 'nopass' ? 'nopass' : encryption;
    return `WIFI:T:${enc};S:${ssid};P:${password};${hidden ? 'H:true;' : ''};`;
  },

  vcard: ({
    firstName,
    lastName = '',
    phone = '',
    email = '',
    company = '',
    jobTitle = '',
    website = '',
  }: {
    firstName: string;
    lastName?: string;
    phone?: string;
    email?: string;
    company?: string;
    jobTitle?: string;
    website?: string;
  }) => {
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${lastName};${firstName};;;`,
      `FN:${firstName} ${lastName}`.trim(),
      company ? `ORG:${company}` : '',
      jobTitle ? `TITLE:${jobTitle}` : '',
      phone ? `TEL;TYPE=CELL:${phone}` : '',
      email ? `EMAIL:${email}` : '',
      website ? `URL:${website}` : '',
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\n');
  },

  whatsapp: ({ phone, message = '' }: { phone: string; message?: string }) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${cleanPhone}${encoded ? `?text=${encoded}` : ''}`;
  },

  email: ({ email, subject = '', body = '' }: { email: string; subject?: string; body?: string }) => {
    const params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (body) params.set('body', body);
    const queryString = params.toString();
    return `mailto:${email}${queryString ? `?${queryString}` : ''}`;
  },

  phone: (phone: string) => {
    return `tel:${phone.trim()}`;
  },

  sms: ({ phone, message = '' }: { phone: string; message?: string }) => {
    return `smsto:${phone.trim()}:${message}`;
  },
};

export const qrCodesApi = {
  async getAll(): Promise<QrCodeItem[]> {
    try {
      const res = await fetch(`${API_URL}/qr-codes`, {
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
      if (Array.isArray(body?.qrCodes)) return body.qrCodes;
      if (Array.isArray(body?.data?.qrCodes)) return body.data.qrCodes;
      if (Array.isArray(body?.data)) return body.data;
      return [];
    } catch (err) {
      console.warn('Erreur chargement QR codes:', err);
      return [];
    }
  },

  async getOne(id: string): Promise<QrCodeDetailResponse> {
    const res = await fetch(`${API_URL}/qr-codes/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      credentials: 'include',
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'QR code introuvable.');
    }
    return body.data || body;
  },

  async create(payload: CreateQrCodePayload): Promise<QrCodeItem> {
    const res = await fetch(`${API_URL}/qr-codes`, {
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
      throw new Error(body?.message || 'Erreur lors de la création du QR code.');
    }
    return body.data?.qr || body.qr || body.data || body;
  },

  async update(id: string, payload: UpdateQrCodePayload): Promise<QrCodeItem> {
    const res = await fetch(`${API_URL}/qr-codes/${id}`, {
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
      throw new Error(body?.message || 'Erreur lors de la mise à jour du QR code.');
    }
    return body.qr || body.data;
  },

  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/qr-codes/${id}`, {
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

  getScanUrl(slug: string): string {
    return `${getBaseUrl()}/qr/${slug}`;
  },

  getRenderUrl(id: string, format: 'png' | 'svg' = 'png', size = 512): string {
    return `${API_URL}/qr-codes/${id}/render?format=${format}&size=${size}`;
  },

  async verifyPassword<T = Record<string, unknown>>(slug: string, password: string): Promise<T> {
    const res = await fetch(`${API_URL}/qr-codes/public/${slug}/verify-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    const body = await res.json();
    if (!res.ok) {
      throw new Error(body?.message || 'Mot de passe incorrect.');
    }
    return (body?.data?.qr || body?.data || body?.qr || body) as T;
  },
};
