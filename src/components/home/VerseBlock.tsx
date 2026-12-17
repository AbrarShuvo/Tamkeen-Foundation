import TamkeenMark from '@/components/brand/TamkeenMark';
import { Container } from '@/components/brand/ui';
import { pick, verse } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

export default function VerseBlock({ lang }: { lang: Language }) {
  return (
    <section aria-label={lang === 'bn' ? 'কুরআনের আয়াত' : 'A verse from the Quran'} className="pb-20 sm:pb-28">
      <Container>
        <figure className="relative overflow-hidden rounded-[2rem] bg-mint px-6 py-14 text-center sm:px-12 sm:py-16">
          <TamkeenMark withWord={false} className="pointer-events-none absolute -right-10 -top-6 h-56 w-56 opacity-[0.07]" />
          <TamkeenMark withWord={false} className="pointer-events-none absolute -bottom-12 -left-10 h-52 w-52 opacity-[0.06]" />
          <blockquote className="relative">
            <p lang="ar" dir="rtl" className="font-arabic text-4xl leading-[1.7] text-deep sm:text-5xl">{verse.arabic}</p>
            <p className="mx-auto mt-5 max-w-xl font-heading text-xl font-semibold leading-relaxed text-ink sm:text-2xl">{pick(verse.meaning, lang)}</p>
          </blockquote>
          <figcaption className="relative mt-5 text-sm text-muted">{pick(verse.source, lang)}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
