import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import ContactButtons from '@/components/ContactButtons';
import PhoneLinks from '@/components/PhoneLinks';
import { ArchShape } from '@/components/brand/Arch';
import TamkeenMark from '@/components/brand/TamkeenMark';
import { Container, SectionHeading } from '@/components/brand/ui';
import { branchesIntro, brand, pick } from '@/lib/brand-content';
import { publicCampuses } from '@/lib/site-data';
import type { Language } from '@/lib/translations';

export function BranchCards({ lang }: { lang: Language }) {
  const bn = lang === 'bn';
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {publicCampuses.map((campus, index) => (
        <article key={campus.slug} className="grid overflow-hidden rounded-[1.6rem] border border-line bg-white sm:grid-cols-[0.8fr_1.2fr]">
          <div className={`relative flex min-h-48 items-end justify-center bg-gradient-to-br ${index ? 'from-emerald to-teal' : 'from-deep to-emerald'}`}>
            <ArchShape className="absolute bottom-0 h-[80%] w-[62%]" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth={1} />
            <TamkeenMark variant="white" className="relative mb-8 h-24 w-24" />
          </div>
          <div className="flex flex-col p-7">
            <p className="text-sm font-semibold text-emerald">{pick(brand.name, lang)}</p>
            <h3 className="mt-1 font-heading text-[1.6rem] font-bold text-ink">{bn ? campus.name : campus.nameEn}</h3>
            <p className="mt-3 flex items-center gap-2 text-body"><MapPin aria-hidden="true" className="h-4 w-4 text-gold" />{[bn ? campus.area : campus.areaEn, bn ? campus.city : campus.cityEn].filter(Boolean).join(', ')}</p>
            {campus.phones.length ? <p className="mt-2 flex items-center gap-2 text-body"><Phone aria-hidden="true" className="h-4 w-4 text-gold" /><PhoneLinks phones={campus.phones} fallback="" /></p> : null}
            {campus.formerName ? <p className="mt-2 text-sm leading-6 text-muted">{pick(branchesIntro.formerly, lang)}: {bn ? campus.formerName : campus.formerNameEn}</p> : null}
            <div className="mt-6"><ContactButtons campus={campus} lang={lang} /></div>
            <Link href={`/campuses/${campus.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 self-start font-semibold text-emerald hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald">
              {bn ? 'শাখার তথ্য' : 'Branch details'}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Branches({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="branches-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="branches-title" eyebrow={pick(branchesIntro.eyebrow, lang)} title={pick(branchesIntro.title, lang)} side={pick(branchesIntro.side, lang)} />
        <div className="mt-14"><BranchCards lang={lang} /></div>
      </Container>
    </section>
  );
}
