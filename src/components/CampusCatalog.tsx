'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import { campusProfiles, organizationCandidates } from '@/lib/site-data';
import { siteCopy } from '@/lib/site-copy';
import type { Language } from '@/lib/translations';

export default function CampusCatalog({ lang }: { lang: Language }) {
  const t = siteCopy[lang].campuses;
  const common = siteCopy[lang].common;
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const candidates = useMemo(() => organizationCandidates.filter((candidate) => {
    const name = lang === 'bn' ? candidate.name : candidate.nameEn;
    return (status === 'all' || candidate.status === status) && name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  }), [lang, query, status]);
  const campuses = useMemo(() => campusProfiles.filter((campus) => {
    const name = lang === 'bn' ? campus.name : campus.nameEn;
    return (status === 'all' || campus.status === status) && name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  }), [lang, query, status]);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5">
        <div>
          <label htmlFor="campus-search" className="font-bengali text-sm font-semibold text-stone-800">{t.searchLabel}</label>
          <input id="campus-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchPlaceholder} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 px-3 font-bengali text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" />
        </div>
        <div>
          <label htmlFor="campus-status" className="font-bengali text-sm font-semibold text-stone-800">{t.filterLabel}</label>
          <select id="campus-status" value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 font-bengali text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 sm:min-w-48">
            <option value="all">{t.all}</option>
            <option value="verified">{t.verified}</option>
            <option value="pending_verification">{t.pending}</option>
          </select>
        </div>
      </div>

      {campuses.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {campuses.map((campus) => (
            <article key={campus.slug} className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
              {campus.image ? <div className="h-52 overflow-hidden"><Image src={campus.image} alt={lang === 'bn' ? `${campus.name} ক্যাম্পাস` : `${campus.nameEn} campus`} width={900} height={600} sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover" /></div> : <PhotoPlaceholder lang={lang} className="h-52" />}
              <div className="p-6">
                <h2 className="font-bengali text-xl font-bold text-emerald-950">{lang === 'bn' ? campus.name : campus.nameEn}</h2>
                <p className="mt-2 flex items-center gap-2 font-bengali text-sm text-stone-600"><MapPin aria-hidden="true" className="h-4 w-4 text-[#96733a]" />{[campus.area, campus.city].filter(Boolean).join(', ')}</p>
                {campus.description ? <p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{campus.description}</p> : null}
                <Link href={`/campuses/${campus.slug}`} className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald-950 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{lang === 'bn' ? 'ক্যাম্পাস দেখুন' : 'View campus'}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {status !== 'verified' && candidates.length > 0 ? (
        <section aria-labelledby="campus-drafts-heading" className="mt-12">
          <h2 id="campus-drafts-heading" className="font-bengali text-xl font-bold text-emerald-950">{t.candidatesTitle}</h2>
          <p className="mt-3 max-w-4xl font-bengali text-sm leading-7 text-stone-600">{t.candidatesNote}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {candidates.map((candidate) => (
              <article key={candidate.slug} className="overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm">
                <PhotoPlaceholder lang={lang} className="h-44" />
                <div className="p-5">
                  <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 font-bengali text-xs font-semibold text-amber-950">{common.statusDraft}</span>
                  <h3 className="mt-3 font-bengali text-lg font-bold text-emerald-950">{lang === 'bn' ? candidate.name : candidate.nameEn}</h3>
                  <p className="mt-2 font-bengali text-sm leading-6 text-stone-600">{t.profileUnavailable}</p>
                  <button type="button" disabled className="mt-4 min-h-10 cursor-not-allowed rounded-full border border-stone-300 px-4 py-2 font-bengali text-sm text-stone-500">{t.profileButton}</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {!campuses.length && (status === 'verified' || !candidates.length) ? <p role="status" className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center font-bengali text-sm text-stone-600">{common.noResults}</p> : null}
    </div>
  );
}
