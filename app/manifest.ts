// SHARED — makes "Add to Home Screen" on the iPad open as a full-screen app on the start screen.
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Memories of Eindhoven',
    short_name: 'Memories',
    start_url: '/ipad',
    scope: '/',
    display: 'standalone',
    orientation: 'landscape',
    background_color: '#ECEEED',
    theme_color: '#111111',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
