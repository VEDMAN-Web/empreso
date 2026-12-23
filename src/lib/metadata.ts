import type { Metadata } from 'next';

type Page = { title: string; description: string; path: string; share?: { title: string; description: string } };

/** Title, description, address and share text for one page. */
export const pageMetadata = ({ title, description, path, share = { title, description } }: Page): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'Empreso', locale: 'en_AE', url: path, ...share },
});
