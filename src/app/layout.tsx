import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/ui/JsonLd';
import { IS_PUBLIC, SITE_URL } from '@/lib/site';
import { organization } from '@/lib/structured-data';
import '@/styles/base.css';

const text = localFont({
  variable: '--font-text',
  src: [
    { path: '../fonts/red-hat-text-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/red-hat-text-latin-600-normal.woff2', weight: '600' },
    { path: '../fonts/red-hat-text-latin-700-normal.woff2', weight: '700' },
  ],
});
const display = localFont({
  variable: '--font-display',
  src: [
    { path: '../fonts/red-hat-display-latin-800-normal.woff2', weight: '800' },
    { path: '../fonts/red-hat-display-latin-900-normal.woff2', weight: '900' },
  ],
});
const brand = localFont({ variable: '--font-brand', src: '../fonts/raleway-latin-700-normal.woff2', weight: '700' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Empreso',
  openGraph: { type: 'website', siteName: 'Empreso', locale: 'en_AE' },
  twitter: { card: 'summary_large_image' },
  robots: IS_PUBLIC ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#0B1330' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable} ${brand.variable}`} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={organization} />
        {children}
      </body>
    </html>
  );
}
