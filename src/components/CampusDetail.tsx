'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import { siteCopy } from '@/lib/site-copy';
import type { CampusProfile } from '@/lib/site-data';

export default function CampusDetail({ campus }: { campus: CampusProfile }) {
  const { lang } = useLanguage();
  const bengali = lang === 'bn';
  const name = bengali ? campus.name : campus.nameEn;
  const t = siteCopy[lang];
  const mapUrl = campus.mapUrl?.startsWith('https://') ? campus.mapUrl : null;
  return (
    <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <nav aria-label={bengali ? 'ব্রেডক্রাম্ব' : 'Breadcrumb'} className="mb-6 text-xs text-stone-500">
        <Link href="/" className="hover:text-emerald-800">{t.common.home}</Link><span aria-hidden="true" className="mx-2">/</span><Link href="/campuses" className="hover:text-emerald-800">{t.campuses.title}</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">{name}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-bengali text-xs font-semibold uppercase tracking-[0.18em] text-[#96733a]">{bengali ? 'যাচাইকৃত ক্যাম্পাস' : 'Verified campus'}</p>
          <h1 className="mt-3 font-bengali text-3xl font-bold text-emerald-950 sm:text-4xl">{name}</h1>
          {campus.area || campus.city ? <p className="mt-4 flex items-center gap-2 font-bengali text-stone-600"><MapPin aria-hidden="true" className="h-4 w-4" />{[campus.area, campus.city].filter(Boolean).join(', ')}</p> : null}
          {campus.description ? <p className="mt-5 font-bengali text-base leading-8 text-stone-600">{campus.description}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/admission" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 font-bengali text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{t.common.admission}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            <Link href="/campuses" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-5 py-3 font-bengali text-sm font-semibold text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><ArrowLeft aria-hidden="true" className="h-4 w-4" />{t.common.back}</Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
          {campus.image ? <Image src={campus.image} alt={bengali ? `${name} ক্যাম্পাস` : `${name} campus`} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 50vw" className="aspect-[4/3] w-full object-cover" priority /> : <PhotoPlaceholder lang={lang} className="aspect-[4/3] w-full" />}
        </div>
      </div>

      {campus.gallery.length > 0 ? <section className="mt-12" aria-label={bengali ? 'ক্যাম্পাসের ছবি' : 'Campus gallery'}><h2 className="mb-5 font-bengali text-2xl font-bold text-emerald-950">{bengali ? 'ক্যাম্পাসের ছবি' : 'Campus gallery'}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{campus.gallery.map((src) => <Image key={src} src={src} alt={bengali ? `${name} ক্যাম্পাসের ছবি` : `Photo of ${name} campus`} width={900} height={600} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="aspect-[3/2] w-full rounded-2xl object-cover" />)}</div></section> : null}

      {campus.facilities.length > 0 ? <section className="mt-12"><h2 className="mb-5 font-bengali text-2xl font-bold text-emerald-950">{bengali ? 'সুবিধাসমূহ' : 'Facilities'}</h2><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{campus.facilities.map((facility) => <li key={facility} className="rounded-xl border border-stone-200 bg-white p-4 font-bengali text-sm">{facility}</li>)}</ul></section> : null}

      <section className="mt-12 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
        <h2 className="font-bengali text-2xl font-bold text-emerald-950">{bengali ? 'যোগাযোগ ও অবস্থান' : 'Contact and location'}</h2>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4 text-sm">
          {campus.address ? <p className="flex items-start gap-2 font-bengali text-stone-700"><MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-emerald-800" />{campus.address}</p> : null}
          {campus.phone ? <a href={`tel:${campus.phone}`} className="flex items-center gap-2 text-emerald-900"><Phone aria-hidden="true" className="h-4 w-4" />{campus.phone}</a> : null}
          {campus.email ? <a href={`mailto:${campus.email}`} className="flex items-center gap-2 text-emerald-900"><Mail aria-hidden="true" className="h-4 w-4" />{campus.email}</a> : null}
          {mapUrl ? <a href={mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emerald-900">{bengali ? 'মানচিত্র খুলুন' : 'Open map'}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a> : null}
        </div>
        {!campus.address && !campus.phone && !campus.email && !mapUrl ? <p className="mt-3 font-bengali text-sm text-stone-600">{t.common.pendingDetail}</p> : null}
      </section>
    </main>
  );
}
