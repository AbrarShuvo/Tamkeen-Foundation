import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/base-path';
import { noticeEntries } from '@/lib/notice-entries';
import { publicCampuses } from '@/lib/site-data';

// Written once at build time; the site is static.
export const dynamic = 'force-static';

// Google ignores priority and changefreq, and trusts lastmod only while it is accurate, so only the
// notice page gets a date (its newest notice) instead of stamping every page on each build.
const newestNotice = noticeEntries.map((entry) => entry.date).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/about', '/programs', '/campuses', ...publicCampuses.map((campus) => `/campuses/${campus.slug}`), '/admission', '/news', '/foundation', '/contact'];
  return routes.flatMap((route) => {
    const url = absoluteUrl(route);
    return url ? [{ url, ...(route === '/news' && newestNotice ? { lastModified: newestNotice } : {}) }] : [];
  });
}
