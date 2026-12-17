'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { Language, getTranslation } from '@/lib/translations';

interface FooterProps { lang: Language }

const links = [
  { key: 'about', href: '/about' },
  { key: 'education', href: '/programs' },
  { key: 'campuses', href: '/campuses' },
  { key: 'admission', href: '/admission' },
  { key: 'news', href: '/news' },
  { key: 'foundation', href: '/foundation' },
  { key: 'contact', href: '/contact' },
] as const;

export default function Footer({ lang }: FooterProps) {
  const bengali = lang === 'bn';
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2c58e]" aria-label="Madrasatut Tamkeen home">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 font-arabic text-sm font-bold text-[#e2c58e]">تمكين</span>
              <span className="leading-tight">
                <span className="block font-bengali text-base font-semibold">মাদরাসাতুত তামকীন</span>
                <span className="mt-1 block text-[9px] font-semibold tracking-[0.16em] text-emerald-100/70">MADRASATUT TAMKEEN</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md font-bengali text-sm leading-7 text-emerald-100/75">
              {bengali ? 'কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলার শিক্ষাযাত্রা।' : 'An educational journey to develop an ideal generation through knowledge, skills and ethics in the light of the Quran and Sunnah.'}
            </p>
          </div>

          <nav aria-label={bengali ? 'ফুটার নেভিগেশন' : 'Footer navigation'} className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-emerald-100 sm:grid-cols-3">
            {links.map((link) => <Link key={link.href} href={link.href} className="w-fit rounded-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2c58e]">{getTranslation(`nav.${link.key}`, lang)}</Link>)}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-emerald-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{bengali ? '© ২০২৬ মাদরাসাতুত তামকীন' : '© 2026 Madrasatut Tamkeen'}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full px-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2c58e]">
            {bengali ? 'উপরে ফিরুন' : 'Back to top'}
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
