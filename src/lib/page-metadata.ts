import type { Metadata } from 'next';
import { absoluteUrl, withBasePath } from '@/lib/base-path';


export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'website',
      siteName: 'Tamkeen Model Madrasa',
      locale: 'bn_BD',
      alternateLocale: ['en_US'],
      title,
      description,
      url,
      images: [absoluteUrl('/photos/pagri-ceremony-stage.jpg') ?? withBasePath('/photos/pagri-ceremony-stage.jpg')],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
