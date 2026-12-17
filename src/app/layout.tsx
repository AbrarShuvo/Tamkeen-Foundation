import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { LanguageProvider } from '@/components/LanguageProvider';
import SiteFrame from '@/components/SiteFrame';
import { absoluteUrl, siteUrl, withBasePath } from '@/lib/base-path';

const description = 'কুরআন-সুন্নাহর আলোয় ইলম, ঈমান ও চরিত্রে গড়ে উঠুক আগামী প্রজন্ম। তামকীন ফাউন্ডেশনের একটি প্রতিষ্ঠান।';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(`${siteUrl}/`) : undefined,
  title: {
    default: "তামকীন মডেল মাদরাসা | Tamkeen Model Madrasa",
    template: "%s | Tamkeen Model Madrasa"
  },
  description,
  keywords: ["Tamkeen Model Madrasa", "তামকীন মডেল মাদরাসা", "madrasa", "hifz", "islamic education", "Dhaka", "Khilgaon", "Riazbag"],
  openGraph: {
    type: 'website',
    siteName: 'Tamkeen Model Madrasa',
    locale: 'bn_BD',
    alternateLocale: ['en_US'],
    title: 'তামকীন মডেল মাদরাসা | Tamkeen Model Madrasa',
    description,
    images: [{ url: absoluteUrl('/photos/pagri-ceremony-stage.jpg') ?? withBasePath('/photos/pagri-ceremony-stage.jpg'), width: 1600, height: 900, alt: 'তামকীনের পাগড়ী প্রদান অনুষ্ঠান' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'তামকীন মডেল মাদরাসা | Tamkeen Model Madrasa',
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={fontVariables}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider><SiteFrame>{children}</SiteFrame></LanguageProvider>
      </body>
    </html>
  );
}
