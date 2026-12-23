import type { MetadataRoute } from 'next';
import { SERVICES, SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...SERVICES.map(({ href }) => href)].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: new Date('2026-12-24') }));
}
