// Destination: app/manifest.ts
// Makes hisaabksa.com installable as an app (PWA): "Add to Home screen" / "Install app".
// Served at /manifest.webmanifest
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Hisaab KSA — Business Setup Guide & Tax Calculator for Expatriates in Saudi Arabia',
    short_name: 'Hisaab KSA',
    description:
      'Free A–Z business setup guide and VAT, Zakat & income tax calculator for expatriates in Saudi Arabia — English, Arabic and Urdu.',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f5f8f6',
    theme_color: '#005744',
    lang: 'en',
    dir: 'auto',
    categories: ['business', 'finance', 'productivity'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Business Setup Guide', short_name: 'Guide', url: '/guide?source=pwa-shortcut', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Tax Calculator', short_name: 'Calculator', url: '/?source=pwa-shortcut', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  };
}
