import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { LanguageProvider } from '@/components/LanguageProvider';
import SiteFrame from '@/components/SiteFrame';
import { absoluteUrl, siteUrl, withBasePath } from '@/lib/base-path';
import JsonLd from '@/components/JsonLd';
import { siteSchema } from '@/lib/structured-data';

const description = 'খিলগাঁওয়ের তালতলা ও রিয়াজবাগে তামকীন মডেল মাদরাসা: নূরানী, নাজেরা, হিফজুল কুরআন ও জেনারেল বিভাগ; আবাসিক, অনাবাসিক ও ডে-কেয়ার। Tamkeen Model Madrasa, Khilgaon, Dhaka.';
const homeTitle = 'তামকীন মডেল মাদরাসা | Tamkeen Model Madrasa, খিলগাঁও, ঢাকা';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(`${siteUrl}/`) : undefined,
  title: {
    default: homeTitle,
    template: "%s | Tamkeen Model Madrasa"
  },
  description,
  keywords: ["Tamkeen Model Madrasa", "তামকীন মডেল মাদরাসা", "তামকীন মাদরাসা", "হিফজ মাদরাসা খিলগাঁও", "খিলগাঁও মাদরাসা", "রিয়াজবাগ মাদরাসা", "hifz madrasa Khilgaon", "madrasa Dhaka", "Taltola", "Riazbag"],
  openGraph: {
    type: 'website',
    siteName: 'Tamkeen Model Madrasa',
    locale: 'bn_BD',
    alternateLocale: ['en_US'],
    title: homeTitle,
    description,
    url: absoluteUrl('/'),
    images: [{ url: absoluteUrl('/photos/pagri-ceremony-stage.jpg') ?? withBasePath('/photos/pagri-ceremony-stage.jpg'), width: 1600, height: 900, alt: 'তামকীনের পাগড়ী প্রদান অনুষ্ঠান' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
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
        <JsonLd data={siteSchema()} />
        <LanguageProvider><SiteFrame>{children}</SiteFrame></LanguageProvider>
      </body>
    </html>
  );
}
