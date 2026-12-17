import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TamkeenMark from '@/components/brand/TamkeenMark';
import { ButtonLink, Container, Eyebrow } from '@/components/brand/ui';
import NoticeList from '@/components/NoticeList';
import { admissionCard, fact, known, notices, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';

export function AdmissionCard({ lang }: { lang: Language }) {
  return (
    <div className="brand-gradient relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12">
      <TamkeenMark variant="white" withWord={false} className="pointer-events-none absolute -bottom-10 -right-8 h-64 w-64 opacity-10" />
      <p className="relative font-label text-xs font-bold tracking-[0.2em] text-white/85">{admissionCard.label}</p>
      <h2 className="relative mt-5 font-heading text-3xl font-bold leading-[1.35] sm:text-[2.4rem]">
        {known('academicYear', lang) ? `${known('academicYear', lang)} ${pick(admissionCard.title, lang)}` : pick(admissionCard.titleNoYear, lang)}
      </h2>
      <p className="relative mt-5 max-w-md leading-8 text-white/85">{pick(admissionCard.text, lang)}</p>
      <ButtonLink href="/admission" variant="white" arrow className="relative mt-9">{pick(admissionCard.button, lang)}</ButtonLink>
      <div className="relative mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-white/20 pt-6 text-white/90">
        <span>{pick(admissionCard.phone, lang)}: {fact('phone', lang)}</span>
        <span>{pick(admissionCard.hours, lang)}: {fact('officeHours', lang)}</span>
      </div>
    </div>
  );
}

export default function NoticeAdmission({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="notice-title" className="bg-sand/60 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <Eyebrow>{pick(notices.eyebrow, lang)}</Eyebrow>
          <div className="mt-4 flex items-end justify-between gap-4">
            <h2 id="notice-title" className="font-heading text-[1.85rem] font-bold text-ink sm:text-4xl">{pick(notices.title, lang)}</h2>
            <Link href="/news" className="mb-1 inline-flex items-center gap-2 font-semibold text-emerald hover:text-deep">{pick(notices.all, lang)}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
          <NoticeList lang={lang} limit={3} />
        </div>
        <AdmissionCard lang={lang} />
      </Container>
    </section>
  );
}
