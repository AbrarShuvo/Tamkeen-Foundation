import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/base-path';
import { publicCampuses } from '@/lib/site-data';

// Written once at build time; the site is static.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/about', '/programs', '/campuses', ...publicCampuses.map((campus) => `/campuses/${campus.slug}`), '/admission', '/news', '/foundation', '/contact'];
  return routes.flatMap((route) => {
    const url = absoluteUrl(route);
    return url ? [{ url, changeFrequency: 'monthly' as const }] : [];
  });
}
