'use client';

import Image from 'next/image';
import { ArrowLeft, Check, Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import ClosingCta from '@/components/ClosingCta';
import ContactButtons from '@/components/ContactButtons';
import PageHero from '@/components/PageHero';
import PhoneLinks from '@/components/PhoneLinks';
import { ButtonLink, Container, Eyebrow } from '@/components/brand/ui';
import { useLanguage } from '@/components/LanguageProvider';
import { brand, fact, known, pick } from '@/lib/brand-content';
import { campusPage, pageHeroes } from '@/lib/page-content';
import type { CampusProfile } from '@/lib/site-data';
import { withBasePath } from '@/lib/base-path';

export default function CampusDetail({ campus }: { campus: CampusProfile }) {
  const { lang } = useLanguage();
  const bn = lang === 'bn';
  const name = bn ? campus.name : campus.nameEn;
  const place = [bn ? campus.area : campus.areaEn, bn ? campus.city : campus.cityEn].filter(Boolean).join(', ');
  const former = bn ? campus.formerName : campus.formerNameEn;
  const rows: { icon: typeof MapPin; label: string; value: ReactNode }[] = [
    { icon: MapPin, label: bn ? 'ঠিকানা' : 'Address', value: (bn ? campus.address : campus.addressEn) ?? fact('address', lang) },
    { icon: Phone, label: bn ? 'ফোন' : 'Phone', value: <PhoneLinks phones={campus.phones} fallback={fact('phone', lang)} /> },
    ...(campus.email ?? known('email', lang) ? [{ icon: Mail, label: bn ? 'ইমেইল' : 'Email', value: campus.email ?? known('email', lang) }] : []),
  ];
  return (
    <main id="main-content">
      <PageHero lang={lang} eyebrow={name} title={`${pick(brand.name, lang)}, ${name}`} intro={former ? (bn ? `পূর্বনাম: ${former}। ${place}` : `Formerly ${former}. ${place}`) : place} crumbs={[{ href: '/campuses', label: pick(pageHeroes.campuses.eyebrow, lang) }]}>
        {/* Bangla and English names are always shown together, and the page's HTML is in Bangla. */}
        {bn ? <p lang="en" className="mt-2 max-w-2xl leading-7 text-white/85">Tamkeen Model Madrasa, {campus.nameEn}, {campus.areaEn}, {campus.cityEn}</p> : null}
      </PageHero>
      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-[1.6rem] border border-line bg-white p-7 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-ink">{pick(campusPage.contactTitle, lang)}</h2>
            <ul className="mt-6 space-y-5">
              {rows.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                  <span><span className="block text-sm text-muted">{label}</span><span className="block font-semibold leading-7 text-ink">{value}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-7"><ContactButtons campus={campus} lang={lang} /></div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
              <ButtonLink href="/admission" arrow>{bn ? 'ভর্তি তথ্য' : 'Admission info'}</ButtonLink>
              <ButtonLink href="/campuses" variant="outline"><ArrowLeft aria-hidden="true" className="h-4 w-4" />{pick(campusPage.back, lang)}</ButtonLink>
            </div>
          </div>
          {campus.image ? (
            <Image src={withBasePath(campus.image)} alt={bn ? `${name}-এর ছবি` : `Photo of ${name}`} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-[1.6rem] object-cover" priority />
          ) : (
            <div className="rounded-[1.6rem] bg-mint/70 p-7 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-ink">{pick(campusPage.departmentsTitle, lang)}</h2>
              <ul className="mt-6 space-y-3">
                {campus.departments.map((item) => (
                  <li key={item.en} className="rounded-2xl bg-white px-5 py-4 font-semibold leading-7 text-ink">{pick(item, lang)}</li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>
      {campus.features.length ? (
        <section className="bg-sand/70 py-16 sm:py-20">
          <Container>
            <Eyebrow>{bn ? 'এই শাখায় যা পাবেন' : 'What this branch offers'}</Eyebrow>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {campus.features.map((item) => (
                <li key={item.en} className="flex items-start gap-3 rounded-[1.2rem] border border-line bg-white p-5 leading-7 text-ink">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald text-white"><Check aria-hidden="true" className="h-3.5 w-3.5" /></span>
                  {pick(item, lang)}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <div className="pt-20 sm:pt-28"><ClosingCta lang={lang} /></div>
    </main>
  );
}
