import { Cpu, Languages, Presentation, Trophy } from 'lucide-react';
import { Container, SectionHeading } from '@/components/brand/ui';
import { additions, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

const icons = { projector: Presentation, cpu: Cpu, languages: Languages, trophy: Trophy };

export function AdditionCards({ lang }: { lang: Language }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {additions.items.map((item) => {
        const Icon = icons[item.icon as keyof typeof icons];
        return (
          <article key={item.title.en} className="rounded-[1.6rem] border border-line bg-white p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-emerald"><Icon aria-hidden="true" className="h-6 w-6" /></span>
              <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-deep">{pick(item.badge, lang)}</span>
            </div>
            <h3 className="mt-6 font-heading text-[1.25rem] font-bold leading-snug text-ink">{pick(item.title, lang)}</h3>
            <p className="mt-3 leading-7 text-muted">{pick(item.text, lang)}</p>
          </article>
        );
      })}
    </div>
  );
}

export default function Additions({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="additions-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="additions-title" eyebrow={pick(additions.eyebrow, lang)} title={pick(additions.title, lang)} side={pick(additions.side, lang)} />
        <div className="mt-14"><AdditionCards lang={lang} /></div>
      </Container>
    </section>
  );
}
