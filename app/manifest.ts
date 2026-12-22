// Destination: app/manifest.ts
// Makes hisaabksa.com installable as an app (PWA): "Add to Home screen" / "Install app".
// Served at /manifest.webmanifest
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Hisaab KSA — Saudi Business Tax Calculator & Setup Guide',
    short_name: 'Hisaab KSA',
    description:
      'Free VAT, Zakat and income tax calculator and A–Z business setup guide for Saudi Arabia — English, Arabic and Urdu.',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#e3f0fd',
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
      { name: 'Tax Calculator', short_name: 'Calculator', url: '/?source=pwa-shortcut', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Business Setup Guide', short_name: 'Guide', url: '/guide?source=pwa-shortcut', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  };
}
