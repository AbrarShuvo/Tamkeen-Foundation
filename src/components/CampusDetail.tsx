'use client';

import Image from 'next/image';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import ClosingCta from '@/components/ClosingCta';
import PageHero from '@/components/PageHero';
import { ButtonLink, Container } from '@/components/brand/ui';
import { DepartmentCards } from '@/components/home/Departments';
import { useLanguage } from '@/components/LanguageProvider';
import { fact, pick } from '@/lib/brand-content';
import { campusPage, pageHeroes } from '@/lib/page-content';
import type { CampusProfile } from '@/lib/site-data';

export default function CampusDetail({ campus }: { campus: CampusProfile }) {
  const { lang } = useLanguage();
  const bn = lang === 'bn';
  const name = bn ? campus.name : campus.nameEn;
  const place = [bn ? campus.area : campus.areaEn, bn ? campus.city : campus.cityEn].filter(Boolean).join(', ');
  const former = bn ? campus.formerName : campus.formerNameEn;
  const mapUrl = campus.mapUrl?.startsWith('https://') ? campus.mapUrl : null;
  const rows = [
    { icon: MapPin, label: bn ? 'ঠিকানা' : 'Address', value: campus.address ?? fact('address', lang) },
    { icon: Phone, label: bn ? 'ফোন' : 'Phone', value: campus.phone ?? fact('phone', lang) },
    { icon: Mail, label: bn ? 'ইমেইল' : 'Email', value: campus.email ?? fact('email', lang) },
  ];
  return (
    <main id="main-content">
      <PageHero lang={lang} eyebrow={name} title={name} intro={former ? (bn ? `পূর্বনাম: ${former}। ${place}` : `Formerly ${former}. ${place}`) : place} crumbs={[{ href: '/campuses', label: pick(pageHeroes.campuses.eyebrow, lang) }]} />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="rounded-[1.6rem] border border-line bg-white p-7 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-ink">{pick(campusPage.contactTitle, lang)}</h2>
            <ul className="mt-6 space-y-4">
              {rows.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                  <span><span className="block text-sm text-muted">{label}</span><span className="block font-semibold text-ink">{value}</span></span>
                </li>
              ))}
            </ul>
            {mapUrl ? <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex font-semibold text-emerald underline-offset-4 hover:underline">{bn ? 'মানচিত্র খুলুন' : 'Open map'}</a> : null}
            <p className="mt-6 text-sm leading-7 text-muted">{pick(campusPage.contactNote, lang)}</p>
          </div>
          {campus.image ? (
            <Image src={campus.image} alt={bn ? `${name}-এর ছবি` : `Photo of ${name}`} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-[1.6rem] object-cover" priority />
          ) : (
            <div className="rounded-[1.6rem] border border-line bg-mint/60 p-7 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-ink">{pick(campusPage.departmentsTitle, lang)}</h2>
              <p className="mt-3 leading-8 text-body">{pick(campusPage.departmentsNote, lang)}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/admission" arrow>{bn ? 'ভর্তি তথ্য' : 'Admission info'}</ButtonLink>
                <ButtonLink href="/campuses" variant="outline"><ArrowLeft aria-hidden="true" className="h-4 w-4" />{pick(campusPage.back, lang)}</ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </section>
      <section className="pb-16 sm:pb-20"><Container><DepartmentCards lang={lang} linkToDetails={false} /></Container></section>
      <ClosingCta lang={lang} />
    </main>
  );
}
