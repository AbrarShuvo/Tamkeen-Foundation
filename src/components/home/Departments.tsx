import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { withBasePath } from '@/lib/base-path';
import { Container, SectionHeading } from '@/components/brand/ui';
import { departments, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

export function DepartmentCards({ lang, linkToDetails = true }: { lang: Language; linkToDetails?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {departments.items.map((item) => (
        <article key={item.id} id={linkToDetails ? undefined : item.id} className="flex scroll-mt-32 flex-col overflow-hidden rounded-[1.6rem] border border-line bg-ivory">
          <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${item.tone}`}>
            <Image src={withBasePath(item.photo)} alt={pick(item.photoAlt, lang)} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep/35 to-transparent" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="font-heading text-[1.45rem] font-bold text-ink">{pick(item.title, lang)}</h3>
            <p className="mt-3 flex-1 leading-7 text-muted">{pick(item.text, lang)}</p>
            {linkToDetails ? (
              <Link href={`/programs#${item.id}`} className="mt-6 inline-flex min-h-10 items-center gap-2 self-start font-semibold text-emerald hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald">
                {pick(departments.more, lang)}
                <span className="sr-only">: {pick(item.title, lang)}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Departments({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="departments-title" className="bg-sand py-20 sm:py-28">
      <Container>
        <SectionHeading id="departments-title" eyebrow={pick(departments.eyebrow, lang)} title={pick(departments.title, lang)} />
        <div className="mt-14"><DepartmentCards lang={lang} /></div>
      </Container>
    </section>
  );
}
