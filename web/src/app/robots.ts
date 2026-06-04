import { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://schoolchoun-jhapa.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'], // Block search engines from indexing the admin dashboard and api routes
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
