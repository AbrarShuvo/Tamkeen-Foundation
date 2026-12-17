import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TamkeenMark from '@/components/brand/TamkeenMark';
import { ButtonLink, Container, Eyebrow } from '@/components/brand/ui';
import { admissionCard, fact, notices, pick } from '@/lib/brand-content';
import { publishedNews } from '@/lib/site-data';
import type { Language } from '@/lib/translations';

function NoticeRows({ lang }: { lang: Language }) {
  const bn = lang === 'bn';
  if (publishedNews.length > 0) {
    return (
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {publishedNews.slice(0, 3).map((article) => {
          const date = new Date(article.publishedAt);
          return (
            <li key={article.slug}>
              <Link href={`/news/${article.slug}`} className="flex items-center gap-5 py-6 focus-visible:outline-2 focus-visible:outline-emerald">
                <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-mint">
                  <span className="font-heading text-xl font-bold text-deep">{date.toLocaleDateString(bn ? 'bn-BD' : 'en-GB', { day: 'numeric' })}</span>
                  <span className="text-sm text-muted">{date.toLocaleDateString(bn ? 'bn-BD' : 'en-GB', { month: 'short' })}</span>
                </span>
                <span className="flex-1 font-heading text-lg font-bold text-ink">{bn ? article.title : article.titleEn}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-emerald" />
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <>
      <ul className="mt-10 divide-y divide-line border-y border-line" aria-describedby="notice-empty">
        {[1, 2, 3].map((n) => (
          <li key={n} className="flex items-center gap-5 py-6">
            <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-mint">
              <span className="font-heading text-lg font-bold text-deep">{pick(notices.sampleDate, lang)}</span>
              <span className="text-sm text-muted">{pick(notices.sampleMonth, lang)}</span>
            </span>
            <span className="flex-1">
              <span className="block font-heading text-lg font-bold text-ink">{pick(notices.sampleTitle, lang).replace(']', ` ${bn ? ['১', '২', '৩'][n - 1] : n}]`)}</span>
              <span className="mt-1 block text-muted">{pick(notices.sampleText, lang)}</span>
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 text-emerald" />
          </li>
        ))}
      </ul>
      <p id="notice-empty" className="mt-4 text-sm text-muted">{pick(notices.emptyNote, lang)}</p>
    </>
  );
}

export function AdmissionCard({ lang }: { lang: Language }) {
  const bn = lang === 'bn';
  return (
    <div className="brand-gradient relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12">
      <TamkeenMark variant="white" withWord={false} className="pointer-events-none absolute -bottom-10 -right-8 h-64 w-64 opacity-10" />
      <p className="relative font-label text-xs font-bold tracking-[0.2em] text-white/85">{admissionCard.label}</p>
      <h2 className="relative mt-5 font-heading text-3xl font-bold leading-[1.35] sm:text-[2.4rem]">
        {bn ? `${fact('academicYear', lang)} ${pick(admissionCard.title, lang)}` : `${fact('academicYear', lang)} ${pick(admissionCard.title, lang)}`}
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
          <NoticeRows lang={lang} />
        </div>
        <AdmissionCard lang={lang} />
      </Container>
    </section>
  );
}
