'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Building2, CheckCircle2, GraduationCap, HeartHandshake, Landmark, MapPin, Phone } from 'lucide-react';
import CampusCatalog from '@/components/CampusCatalog';
import FaqList from '@/components/FaqList';
import InquiryForm from '@/components/InquiryForm';
import NewsCatalog from '@/components/NewsCatalog';
import { useLanguage } from '@/components/LanguageProvider';
import { contactDetails, programCategories } from '@/lib/site-data';
import { siteCopy } from '@/lib/site-copy';

export type InstitutionalPageKey = 'about' | 'programs' | 'campuses' | 'admission' | 'news' | 'foundation' | 'contact';

function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  const common = siteCopy[useLanguage().lang].common;
  return (
    <header className="mx-auto mb-12 max-w-4xl text-center">
      <nav aria-label={common.home} className="mb-6 text-xs text-stone-500">
        <Link href="/" className="rounded-sm hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{common.home}</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page" className="font-bengali text-stone-700">{title}</span>
      </nav>
      <p className="font-bengali text-xs font-semibold uppercase tracking-[0.18em] text-[#96733a]">{eyebrow}</p>
      <h1 className="mt-3 font-bengali text-3xl font-bold leading-tight tracking-tight text-emerald-950 sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-3xl font-bengali text-base leading-8 text-stone-600 sm:text-lg">{intro}</p>
    </header>
  );
}

function Section({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 ${className}`}>
      <h2 className="font-bengali text-xl font-bold text-emerald-950 sm:text-2xl">{title}</h2>
      <div className="mt-4 font-bengali text-sm leading-7 text-stone-700 sm:text-base">{children}</div>
    </section>
  );
}

function PageLinks({ labels }: { labels: string[] }) {
  const routes = ['/programs', '/campuses', '/contact'];
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {routes.map((route, index) => <Link key={route} href={route} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 font-bengali text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{labels[index]}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>)}
    </div>
  );
}

export default function InstitutionalPage({ page }: { page: InstitutionalPageKey }) {
  const { lang } = useLanguage();
  const copy = siteCopy[lang];
  const common = copy.common;

  if (page === 'about') {
    const t = copy.about;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Section title={t.identityTitle}>{t.identity}</Section>
        <Section title={t.purposeTitle}>{t.purpose}</Section>
        <Section title={t.visionTitle}>{t.vision}</Section>
        <Section title={t.missionTitle}>{t.mission}</Section>
      </div>
      <section className="mt-12">
        <h2 className="mb-6 text-center font-bengali text-2xl font-bold text-emerald-950">{t.philosophyTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.philosophy.map((item) => <article key={item} className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-5 font-bengali text-sm leading-7 text-emerald-950"><CheckCircle2 aria-hidden="true" className="mb-3 h-5 w-5 text-emerald-800" />{item}</article>)}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="mb-6 text-center font-bengali text-2xl font-bold text-emerald-950">{t.valuesTitle}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{t.values.map((value) => <li key={value} className="rounded-xl border border-stone-200 bg-white px-4 py-3 font-bengali text-sm font-medium text-stone-700">{value}</li>)}</ul>
      </section>
      <section className="mt-12 grid gap-5 lg:grid-cols-2">
        <Section title={t.leadershipTitle}>
          <p>{t.leadershipNote}</p>
          <ul className="mt-4 space-y-2">{t.leadershipRoles.map((role) => <li key={role} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c5a15b]" />{role} — {common.pending}</li>)}</ul>
        </Section>
        <Section title={t.historyTitle}>
          <p>{t.historyNote}</p>
          <ol className="mt-5 border-s-2 border-emerald-100 ps-5"><li className="relative py-2"><span aria-hidden="true" className="absolute -start-[1.6rem] top-4 h-3 w-3 rounded-full bg-[#c5a15b] ring-4 ring-white" />{common.pending}</li></ol>
        </Section>
      </section>
      <PageLinks labels={[common.explorePrograms, common.exploreCampuses, common.contact]} />
    </main>;
  }

  if (page === 'programs') {
    const t = copy.programs;
    const faq = t.faqs;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <section id="educational-aims" className="grid gap-5 lg:grid-cols-2">
        <Section title={t.philosophyTitle}>{t.philosophy}</Section>
        <Section title={t.methodTitle}>{t.methodNote}</Section>
      </section>
      <section className="mt-12" aria-labelledby="program-categories-title">
        <h2 id="program-categories-title" className="font-bengali text-2xl font-bold text-emerald-950">{t.categoriesTitle}</h2>
        <p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{t.categoriesNote}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programCategories.map((program, index) => <article id={program.id} key={program.id} className="scroll-mt-28 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900"><GraduationCap aria-hidden="true" className="h-5 w-5" /></span>
            <h3 className="mt-4 font-bengali text-base font-bold text-emerald-950">{lang === 'bn' ? program.name : program.nameEn}</h3>
            <p className="mt-2 font-bengali text-sm leading-6 text-stone-600">{index < 2 ? t.philosophy : t.detailsPending}</p>
            <button type="button" disabled className="mt-4 min-h-10 cursor-not-allowed rounded-full border border-stone-300 px-4 py-2 font-bengali text-xs font-medium text-stone-500">{t.detailsPending}</button>
          </article>)}
          {[{ id: 'character', name: lang === 'bn' ? 'নৈতিকতা ও চরিত্র গঠন' : 'Ethics and character development' }, { id: 'leadership', name: lang === 'bn' ? 'নেতৃত্ব ও আত্মবিশ্বাস' : 'Leadership and confidence' }].map((item) => <article id={item.id} key={item.id} className="scroll-mt-28 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900"><HeartHandshake aria-hidden="true" className="h-5 w-5" /></span>
            <h3 className="mt-4 font-bengali text-base font-bold text-emerald-950">{item.name}</h3>
            <p className="mt-2 font-bengali text-sm leading-6 text-stone-600">{t.detailsPending}</p>
            <button type="button" disabled className="mt-4 min-h-10 cursor-not-allowed rounded-full border border-stone-300 px-4 py-2 font-bengali text-xs font-medium text-stone-500">{t.detailsPending}</button>
          </article>)}
        </div>
      </section>
      <section className="mt-12 grid gap-5 lg:grid-cols-2">
        <Section title={t.curriculumTitle}>{t.curriculumNote}</Section>
        <Section title={t.assessmentTitle}>{t.assessmentNote}</Section>
      </section>
      <FaqList title={t.faqTitle} items={faq} />
      <div className="mt-10 text-center"><Link href="/admission" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 font-bengali text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{t.ctaTitle}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></div>
    </main>;
  }

  if (page === 'campuses') {
    const t = copy.campuses;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <CampusCatalog lang={lang} />
      <section className="mt-12 rounded-3xl bg-emerald-950 p-6 text-white sm:p-9">
        <h2 className="font-bengali text-xl font-bold">{t.enquiryTitle}</h2>
        <p className="mt-3 font-bengali text-sm leading-7 text-emerald-100">{copy.contact.pendingNote}</p>
        <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 font-bengali text-sm font-semibold text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c58e]">{common.contact}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
      </section>
    </main>;
  }

  if (page === 'admission') {
    const t = copy.admission;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Section title={t.overviewTitle}>
        <p>{t.overview}</p>
        <ol className="mt-6 space-y-4">{t.steps.map((step, index) => <li key={step} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-950 text-xs font-semibold text-white">{String(index + 1).padStart(2, '0')}</span><span className="pt-1">{step}</span></li>)}</ol>
      </Section>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Section title={t.requirementsTitle}>{t.requirementsNote}</Section>
        <Section title={common.pending}>{common.pendingDetail}</Section>
      </div>
      <section className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div><h2 className="font-bengali text-2xl font-bold text-emerald-950">{t.formTitle}</h2><p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{t.formNote}</p></div>
        <InquiryForm lang={lang} kind="admission" />
      </section>
      <FaqList title={lang === 'bn' ? 'সাধারণ প্রশ্ন' : 'Frequently asked questions'} items={t.faqs} />
    </main>;
  }

  if (page === 'news') {
    const t = copy.news;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <NewsCatalog lang={lang} />
    </main>;
  }

  if (page === 'foundation') {
    const t = copy.foundation;
    return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Section title={t.aboutTitle}>{t.about}</Section>
        <Section title={t.visionTitle}>{t.vision}</Section>
        <Section title={t.missionTitle}>{t.mission}</Section>
        <Section title={t.governanceTitle}>{t.governance}</Section>
      </div>
      <section className="mt-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900"><Landmark aria-hidden="true" className="h-5 w-5" /></span><div><h2 className="font-bengali text-xl font-bold text-emerald-950">{t.initiativesTitle}</h2><p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{t.initiatives}</p></div></div>
      </section>
      <section className="mt-8 rounded-3xl bg-emerald-950 p-6 text-white sm:p-8"><h2 className="font-bengali text-xl font-bold">{t.contactTitle}</h2><p className="mt-3 font-bengali text-sm text-emerald-100">{copy.contact.pendingNote}</p><Link href="/contact" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 font-bengali text-sm font-semibold text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c58e]">{common.contact}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></section>
    </main>;
  }

  const t = copy.contact;
  const status = siteCopy[lang].common.pending;
  return <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
    <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
    <div className="grid gap-4 md:grid-cols-3">
      {[{ icon: Phone, title: t.generalTitle }, { icon: Building2, title: t.directoryTitle }, { icon: MapPin, title: t.addressTitle }].map(({ icon: Icon, title }) => <section key={title} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"><Icon aria-hidden="true" className="h-5 w-5 text-emerald-800" /><h2 className="mt-4 font-bengali text-base font-bold text-emerald-950">{title}</h2><p className="mt-2 font-bengali text-sm leading-6 text-stone-600">{t.pendingNote}</p><span className="mt-3 inline-block rounded-full bg-amber-50 px-3 py-1 font-bengali text-xs font-semibold text-amber-950">{status}</span></section>)}
    </div>
    <section className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div><h2 className="font-bengali text-2xl font-bold text-emerald-950">{t.formTitle}</h2><p className="mt-3 font-bengali text-sm leading-7 text-stone-600">{t.formNote}</p><p className="mt-5 font-bengali text-xs text-stone-500">{contactDetails.status === 'pending_verification' ? status : ''}</p></div>
      <InquiryForm lang={lang} kind="contact" />
    </section>
    <FaqList title={lang === 'bn' ? 'সাধারণ প্রশ্ন' : 'Frequently asked questions'} items={t.faqs} />
  </main>;
}
