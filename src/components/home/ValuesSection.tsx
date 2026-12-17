import { ArchShape } from '@/components/brand/Arch';
import { Container, SectionHeading } from '@/components/brand/ui';
import { pick, values } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

const badgeColors = ['text-deep', 'text-emerald', 'text-leaf'];

export function ValueCards({ lang }: { lang: Language }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {values.items.map((item, index) => (
        <article key={item.title.en} className="rounded-[1.6rem] border border-line bg-white p-8 sm:p-9">
          <span className={`relative flex h-[5.25rem] w-[4.4rem] items-end justify-center pb-6 ${badgeColors[index]}`}>
            <ArchShape className="absolute inset-0 h-full w-full" />
            <span className="relative font-heading text-xl font-bold text-white">{pick(item.number, lang)}</span>
          </span>
          <h3 className="mt-8 font-heading text-[1.6rem] font-bold text-ink">{pick(item.title, lang)}</h3>
          <p className="mt-4 text-[1.02rem] leading-8 text-muted">{pick(item.text, lang)}</p>
        </article>
      ))}
    </div>
  );
}

export default function ValuesSection({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="values-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="values-title" eyebrow={pick(values.eyebrow, lang)} title={pick(values.title, lang)} side={pick(values.side, lang)} />
        <div className="mt-14"><ValueCards lang={lang} /></div>
      </Container>
    </section>
  );
}
