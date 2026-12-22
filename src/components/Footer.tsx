'use client';

import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import type { Language } from '@/lib/translations';
import { brand, fact, known, pick } from '@/lib/brand-content';
import { telLink } from '@/lib/contact-settings';

const links = [
  { href: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About us' } },
  { href: '/programs', label: { bn: 'বিভাগসমূহ', en: 'Departments' } },
  { href: '/campuses', label: { bn: 'শাখাসমূহ', en: 'Branches' } },
  { href: '/admission', label: { bn: 'ভর্তি তথ্য', en: 'Admission' } },
  { href: '/news', label: { bn: 'নোটিশ', en: 'Notices' } },
  { href: '/foundation', label: { bn: 'তামকীন ফাউন্ডেশন', en: 'Tamkeen Foundation' } },
];

function Heading({ children }: { children: string }) {
  return <h2 className="font-label text-xs font-bold tracking-[0.2em] text-gold">{children}</h2>;
}

export default function Footer({ lang }: { lang: Language }) {
  return (
    <footer className="bg-ink text-white/85">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-12 pt-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.9fr] lg:px-8">
        <div>
          <Logo tone="dark" />
          <p className="mt-6 max-w-sm leading-7 text-white/80">{pick(brand.footerLine, lang)}</p>
          <p className="mt-4 text-sm text-white/55">{pick(brand.parent, lang)}</p>
        </div>
        <nav aria-label={lang === 'bn' ? 'ফুটার লিংক' : 'Footer links'}>
          <Heading>LINKS</Heading>
          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.href}><Link href={link.href} className="rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{pick(link.label, lang)}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <Heading>CONTACT</Heading>
          <ul className="mt-5 space-y-3">
            <li>{known('address', lang) ?? (lang === 'bn' ? 'তালতলা ও রিয়াজবাগ, খিলগাঁও, ঢাকা' : 'Taltola and Riazbag, Khilgaon, Dhaka')}</li>
            <li><a href={telLink(fact('phone', lang))} className="rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{fact('phone', lang)}</a></li>
            <li>{fact('officeHours', lang)}</li>
            {known('email', lang) ? <li>{known('email', lang)}</li> : null}
          </ul>
        </div>
        <div>
          <Heading>FOLLOW</Heading>
          <ul className="mt-5 space-y-3 font-label text-[0.95rem]">
            <li>Facebook</li>
            <li>YouTube</li>
            {known('website', lang) ? <li className="font-body">{known('website', lang)}</li> : null}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {pick(brand.name, lang)}</p>
          <p className="font-label text-xs font-bold tracking-[0.2em]">TAMKEEN MODEL MADRASA</p>
        </div>
      </div>
    </footer>
  );
}
