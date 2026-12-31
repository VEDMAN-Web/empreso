import type { NextConfig } from 'next';

const DAY = 86_400;

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  redirects: async () => [{ source: '/green-visa', destination: '/', permanent: false }],
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: `max-age=${365 * DAY}` },
      ],
    },
    {
      source: '/:folder(images|film)/:path*',
      headers: [{ key: 'Cache-Control', value: `public, max-age=${30 * DAY}, stale-while-revalidate=${300 * DAY}` }],
    },
  ],
};

export default config;
