import type { MetadataRoute } from 'next';
import { IS_PUBLIC, SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  if (!IS_PUBLIC) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/leads', '/api/'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
