import { MetadataRoute } from 'next';
import { fetchArticles, fetchCategories } from '@/lib/api';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://schoolchoun-jhapa.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Base static routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 1,
    },
    {
      url: `${SITE_URL}/news`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/notices`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];

  try {
    // Dynamic article routes
    const articlesRes = await fetchArticles({ limit: 1000 });
    const articles = articlesRes?.data || [];
    const articleRoutes = articles.map((article: any) => ({
      url: `${SITE_URL}/news/${article.slug}`,
      lastModified: new Date(article.updatedAt || article.publishedAt),
      changeFrequency: 'daily' as const,
      priority: 0.7,
    }));

    // Dynamic category routes
    const categories = await fetchCategories();
    const categoryRoutes = (Array.isArray(categories) ? categories : []).map((cat: any) => ({
      url: `${SITE_URL}/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.6,
    }));

    return [...routes, ...articleRoutes, ...categoryRoutes];
  } catch (err) {
    // Fallback to basic routes if API fails
    return routes;
  }
}
