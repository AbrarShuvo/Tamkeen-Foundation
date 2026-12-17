'use client';

import { ArchShape } from '@/components/brand/Arch';
import TamkeenMark from '@/components/brand/TamkeenMark';
import { ButtonLink, Container } from '@/components/brand/ui';
import { brand, hero, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

/** Faint arch outlines behind the hero card, as in the final homepage. */
function ArchLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] lg:block">
      <ArchShape className="absolute bottom-0 right-[4%] h-[82%] w-[62%] text-transparent opacity-25" fill="none" stroke="white" strokeWidth={1} />
      <ArchShape className="absolute bottom-0 right-[9%] h-[74%] w-[52%] text-transparent opacity-20" fill="none" stroke="white" strokeWidth={1} />
    </div>
  );
}

function ArchCard({ lang }: { lang: Language }) {
  return (
    <div className="relative mx-auto aspect-[44/52] w-full max-w-[23rem] lg:max-w-[27.5rem]">
      <ArchShape className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(0,30,20,0.35)]" fill="#faf7f0" />
      <ArchShape className="absolute inset-[3.2%] h-[94%] w-[93.6%]" fill="none" stroke="#c99b46" strokeWidth={1.2} />
      <div className="absolute inset-x-0 bottom-[14%] top-[24%] flex flex-col items-center justify-center px-6 text-center">
        <TamkeenMark className="h-auto w-[54%]" title={pick(brand.name, lang)} />
        <p className="mt-5 font-heading text-[1.55rem] font-bold leading-tight text-deep sm:text-[1.85rem]">তামকীন মডেল মাদরাসা</p>
        <p className="mt-2 flex items-center gap-2.5 font-label text-[0.62rem] font-bold tracking-[0.22em] text-ink sm:text-[0.72rem]">
          <span aria-hidden="true" className="text-[0.5rem] text-gold">◆</span>
          TAMKEEN MODEL MADRASA
          <span aria-hidden="true" className="text-[0.5rem] text-gold">◆</span>
        </p>
      </div>
    </div>
  );
}

export default function HomeHero({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="hero-title" className="brand-gradient relative overflow-hidden">
      <ArchLines />
      <Container className="relative grid items-center gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-24">
        <div className="rise-in">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.92rem] text-white">
            <span aria-hidden="true" className="text-[0.6rem] text-gold">◆</span>
            {pick(hero.chip, lang)}
          </p>
          <h1 id="hero-title" className="mt-7 max-w-[40rem] font-heading text-[2.3rem] font-bold leading-[1.28] text-white sm:text-5xl lg:text-[3.6rem]">
            {pick(hero.title, lang)}
          </h1>
          <p className="mt-7 max-w-[36rem] text-[1.08rem] leading-9 text-white/85">{pick(hero.text, lang)}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/admission" variant="white" arrow>{pick(hero.primary, lang)}</ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">{pick(hero.secondary, lang)}</ButtonLink>
          </div>
        </div>
        <div className="rise-in [animation-delay:120ms]">
          <ArchCard lang={lang} />
        </div>
      </Container>
    </section>
  );
}
