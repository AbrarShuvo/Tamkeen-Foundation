import TamkeenMark from '@/components/brand/TamkeenMark';
import { ButtonLink, Container } from '@/components/brand/ui';
import { closingCta, hero, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

export default function ClosingCta({ lang }: { lang: Language }) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <TamkeenMark variant="white" withWord={false} className="pointer-events-none absolute -right-8 -top-10 h-64 w-64 opacity-[0.06]" />
          <div className="relative max-w-2xl">
            <h2 className="font-heading text-2xl font-bold leading-snug sm:text-[2rem]">{pick(closingCta.title, lang)}</h2>
            <p className="mt-4 leading-8 text-white/75">{pick(closingCta.text, lang)}</p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-4 lg:mt-0 lg:shrink-0">
            <ButtonLink href="/admission" variant="white" arrow>{pick(hero.primary, lang)}</ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">{pick(hero.secondary, lang)}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
