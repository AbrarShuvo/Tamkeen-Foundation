import { Hind_Siliguri, Manrope, Noto_Naskh_Arabic, Noto_Serif_Bengali } from 'next/font/google';

// Final brand type: Noto Serif Bengali (headings), Hind Siliguri (body), Manrope (English labels).
export const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-serif-bengali',
  display: 'swap',
});

export const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

export const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-naskh',
  display: 'swap',
});

export const fontVariables = [notoSerifBengali.variable, hindSiliguri.variable, manrope.variable, notoNaskhArabic.variable].join(' ');
