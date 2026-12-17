import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = siteUrl ? new URL(path, siteUrl) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'website',
      siteName: 'Madrasatut Tamkeen',
      locale: 'bn_BD',
      alternateLocale: ['en_US'],
      title,
      description,
      url,
    },
    twitter: { card: 'summary', title, description },
  };
}
