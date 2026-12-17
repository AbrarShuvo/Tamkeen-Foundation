import type { Metadata } from "next";
import "./globals.css";
import { inter, notoSansBengali, notoNaskhArabic } from "./fonts";
import { LanguageProvider } from '@/components/LanguageProvider';
import SiteFrame from '@/components/SiteFrame';

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: "Madrasatut Tamkeen - মাদরাসাতুত তামকীন",
    template: "%s | Madrasatut Tamkeen"
  },
  description: "কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলাই আমাদের লক্ষ্য।",
  keywords: ["madrasa", "islamic education", "bangladesh", "quran learning", "islamic school"],
  openGraph: {
    type: 'website',
    siteName: 'Madrasatut Tamkeen',
    locale: 'bn_BD',
    alternateLocale: ['en_US'],
    title: 'মাদরাসাতুত তামকীন | Madrasatut Tamkeen',
    description: 'কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলার শিক্ষাযাত্রা।',
  },
  twitter: {
    card: 'summary',
    title: 'মাদরাসাতুত তামকীন | Madrasatut Tamkeen',
    description: 'কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলার শিক্ষাযাত্রা।',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${inter.variable} ${notoSansBengali.variable} ${notoNaskhArabic.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-inter antialiased bg-[#faf9f6] text-[#202923]">
        <LanguageProvider><SiteFrame>{children}</SiteFrame></LanguageProvider>
      </body>
    </html>
  );
}
