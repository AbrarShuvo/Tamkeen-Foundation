'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function NotFoundContent() {
  const { lang } = useLanguage();
  return <main id="main-content" className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
    <p className="font-semibold tracking-[0.2em] text-[#96733a]">404</p>
    <h1 className="mt-3 font-bengali text-3xl font-bold text-emerald-950">{lang === 'bn' ? 'এই পৃষ্ঠাটি পাওয়া যায়নি' : 'This page could not be found'}</h1>
    <p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{lang === 'bn' ? 'পৃষ্ঠাটি সরানো হয়েছে অথবা তথ্য এখনো প্রকাশের জন্য যাচাই করা হয়নি।' : 'The page may have moved, or its information has not been approved for publication.'}</p>
    <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-emerald-950 px-5 py-3 font-bengali text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{lang === 'bn' ? 'হোমে ফিরুন' : 'Return home'}</Link>
  </main>;
}
