import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Blipzy - One link. More possibilities.',
    short_name: 'Blipzy',
    description: 'Create short links, dynamic QR codes, shareable files, and powerful forms.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080B12',
    theme_color: '#E8FF59',
    icons: [
      {
        src: '/blipzy-icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/blipzy-logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
