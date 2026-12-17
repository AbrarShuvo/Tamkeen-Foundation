import { Container } from '@/components/brand/ui';
import { atAGlance, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

export default function AtAGlance({ lang }: { lang: Language }) {
  return (
    <Container className="relative z-10 -mt-12">
      <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_40px_-24px_rgba(5,42,34,0.35)] lg:grid-cols-4">
        {atAGlance.map((item, index) => (
          <div key={item.label.en} className={`px-5 py-6 sm:px-8 sm:py-7 ${index % 2 ? 'border-l border-line' : ''} ${index > 1 ? 'border-t border-line lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''}`}>
            <dt className="text-sm leading-6 text-muted sm:text-[0.95rem]">{pick(item.label, lang)}</dt>
            <dd className="order-first font-heading text-2xl font-bold text-deep sm:text-[1.7rem]">{pick(item.value, lang)}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
