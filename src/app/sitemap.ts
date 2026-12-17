import type { MetadataRoute } from 'next';
import { publicCampuses, publishedNews } from '@/lib/site-data';

const productionUrl = process.env.NEXT_PUBLIC_SITE_URL;
const baseUrl = productionUrl ?? (process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : null);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!baseUrl) return [];
  const routes = ['', '/about', '/programs', '/campuses', '/admission', '/news', '/foundation', '/contact'];
  return [
    ...routes.map((route) => ({ url: new URL(route, baseUrl).toString(), changeFrequency: 'monthly' as const })),
    ...publicCampuses.map((campus) => ({ url: new URL(`/campuses/${campus.slug}`, baseUrl).toString(), changeFrequency: 'monthly' as const })),
    ...publishedNews.map((article) => ({ url: new URL(`/news/${article.slug}`, baseUrl).toString(), lastModified: new Date(article.publishedAt) })),
  ];
}
