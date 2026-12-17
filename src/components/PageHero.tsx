import Link from 'next/link';
import type { ReactNode } from 'react';
import TamkeenMark from '@/components/brand/TamkeenMark';
import { Container } from '@/components/brand/ui';
import type { Language } from '@/lib/translations';

type Crumb = { href: string; label: string };

/** Gradient page header shared by every inner page. */
export default function PageHero({ lang, eyebrow, title, intro, crumbs = [], children }: { lang: Language; eyebrow: string; title: string; intro?: ReactNode; crumbs?: Crumb[]; children?: ReactNode }) {
  return (
    <section className="brand-gradient relative overflow-hidden">
      <TamkeenMark variant="white" withWord={false} className="pointer-events-none absolute -bottom-16 right-[-3rem] h-80 w-80 opacity-[0.08] sm:right-8 sm:h-96 sm:w-96" />
      <Container className="relative pb-16 pt-10 sm:pb-20 sm:pt-12">
        <nav aria-label={lang === 'bn' ? 'ব্রেডক্রাম্ব' : 'Breadcrumb'} className="text-sm text-white/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{lang === 'bn' ? 'হোম' : 'Home'}</Link></li>
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-2"><span aria-hidden="true">/</span><Link href={crumb.href} className="rounded-sm hover:text-white">{crumb.label}</Link></li>
            ))}
            <li className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" className="text-white">{eyebrow}</span></li>
          </ol>
        </nav>
        <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white">
          <span aria-hidden="true" className="text-[0.55rem] text-gold">◆</span>{eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-heading text-[2rem] font-bold leading-[1.3] text-white sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-2xl text-[1.05rem] leading-8 text-white/85">{intro}</p> : null}
        {children}
      </Container>
    </section>
  );
}
