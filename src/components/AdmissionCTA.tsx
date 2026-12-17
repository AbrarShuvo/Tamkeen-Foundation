import Link from 'next/link';
import { ArrowRight, CalendarClock, ClipboardCheck } from 'lucide-react';
import { Language } from '@/lib/translations';
import { siteCopy } from '@/lib/site-copy';

interface AdmissionCTAProps { lang: Language }

export default function AdmissionCTA({ lang }: AdmissionCTAProps) {
  const bengali = lang === 'bn';
  const copy = siteCopy[lang].home;
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] bg-emerald-950 shadow-[0_24px_65px_-38px_rgba(18,63,50,0.8)] lg:grid-cols-[1.2fr_0.8fr]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full border border-white/10" />
        <div className="relative p-6 sm:p-10 lg:p-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c58e]">{bengali ? 'ভর্তি' : 'Admissions'}</p>
          <h2 className="max-w-2xl font-bengali text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">{copy.admissionTitle}</h2>
          <p className="mt-4 max-w-xl font-bengali text-sm leading-7 text-emerald-100/85 sm:text-base">{copy.admissionDescription}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/admission" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c5a15b] px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-[#d6b775] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {copy.admissionLink}<ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {copy.contactLink}
            </Link>
          </div>
        </div>

        <div className="relative grid content-center gap-3 border-t border-white/10 bg-white/[0.04] p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-10">
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e2c58e]"><CalendarClock aria-hidden="true" className="h-5 w-5" /></span>
            <span className="font-bengali text-sm font-medium text-white">{bengali ? 'ভর্তির সময়সূচি · যাচাইাধীন' : 'Admission dates · pending verification'}</span>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e2c58e]"><ClipboardCheck aria-hidden="true" className="h-5 w-5" /></span>
            <span className="font-bengali text-sm font-medium text-white">{bengali ? 'আবেদন পদ্ধতি · যাচাইাধীন' : 'Application process · pending verification'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
