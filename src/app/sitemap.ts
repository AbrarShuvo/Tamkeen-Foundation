import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/base-path';
import { publicCampuses } from '@/lib/site-data';

// Written once at build time; the site is static.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/about', '/programs', '/campuses', ...publicCampuses.map((campus) => `/campuses/${campus.slug}`), '/admission', '/news', '/foundation', '/contact'];
  const lastModified = new Date();
  return routes.flatMap((route) => {
    const url = absoluteUrl(route);
    const priority = route === '/' ? 1 : route.startsWith('/campuses') || route === '/admission' ? 0.9 : 0.7;
    const changeFrequency = route === '/news' ? ('weekly' as const) : ('monthly' as const);
    return url ? [{ url, lastModified, changeFrequency, priority }] : [];
  });
}
