// SHARED — change only together with Coralie. Loads the fonts and the shared styles for every screen.
import type { Metadata, Viewport } from 'next';
import { Inter, Anton, Rubik_Mono_One, Abril_Fatface, Space_Mono } from 'next/font/google';
import './globals.css';
import '@/components/ui/ui.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' });
const rubik = Rubik_Mono_One({ subsets: ['latin'], weight: '400', variable: '--font-rubik-mono' });
const abril = Abril_Fatface({ subsets: ['latin'], weight: '400', variable: '--font-abril' });
const space = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-space-mono' });

export const metadata: Metadata = {
  title: 'Memories of Eindhoven',
  // "Add to Home Screen" on the iPad: opens full screen like an app (manifest: app/manifest.ts)
  appleWebApp: { capable: true, title: 'Memories', statusBarStyle: 'black-translucent' },
  icons: { icon: '/icon-192.png', apple: '/apple-touch-icon.png' },
  other: { 'apple-mobile-web-app-capable': 'yes' }, // older iPads still look for this one
};

export const viewport: Viewport = { themeColor: '#111111', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[inter.variable, anton.variable, rubik.variable, abril.variable, space.variable].join(' ')}>
      <body>{children}</body>
    </html>
  );
}
