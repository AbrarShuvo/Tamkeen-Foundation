/**
 * Where the site lives. On GitHub Pages before the domain switch it sits under /Tamkeen-Foundation,
 * so local files need that prefix; on the madrasa's own domain both values are empty.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Full address of the live site, such as https://example.org, with no trailing slash. */
// GitHub Pages reports the custom domain as http://, but the site is served over https, so canonicals,
// the sitemap and structured data must point at https.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '').replace(/^http:\/\/(?!localhost|127\.)/, 'https://') || undefined;

/** Adds the base path to a file in /public, for next/image and fetch, which don't add it themselves. */
export const withBasePath = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? `${basePath}${path}` : path);

/** The full public address of a page or file, or undefined when the site address isn't set. */
export const absoluteUrl = (path: string) => (siteUrl ? `${siteUrl}${path}` : undefined);
