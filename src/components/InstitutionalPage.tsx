'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { Clock, Mail, MessageCircle, MapPin, Phone, Users } from 'lucide-react';
import ClosingCta from '@/components/ClosingCta';
import ContactButtons from '@/components/ContactButtons';
import FaqList from '@/components/FaqList';
import InquiryForm from '@/components/InquiryForm';
import NoticeList from '@/components/NoticeList';
import PageHero from '@/components/PageHero';
import PhoneLinks from '@/components/PhoneLinks';
import { Container, Eyebrow } from '@/components/brand/ui';
import { AdditionCards } from '@/components/home/Additions';
import { BranchCards } from '@/components/home/Branches';
import { DepartmentCards } from '@/components/home/Departments';
import { AdmissionCard } from '@/components/home/NoticeAdmission';
import { GalleryGrid } from '@/components/home/PhotoGallery';
import { ValueCards } from '@/components/home/ValuesSection';
import VerseBlock from '@/components/home/VerseBlock';
import { useLanguage } from '@/components/LanguageProvider';
import { board, fact, known, pick } from '@/lib/brand-content';
import { aboutPage, admissionPage, campusPage, contactPage, foundationPage, pageHeroes, programsPage } from '@/lib/page-content';
import { publicCampuses } from '@/lib/site-data';
import { siteCopy } from '@/lib/site-copy';
import type { Language } from '@/lib/translations';
import { withBasePath } from '@/lib/base-path';

export type InstitutionalPageKey = 'about' | 'programs' | 'campuses' | 'admission' | 'news' | 'foundation' | 'contact';

function Block({ eyebrow, title, children, className = '' }: { eyebrow?: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <Container>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-snug text-ink sm:text-[2.2rem]">{title}</h2>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

function NoteCard({ title, children, icon }: { title: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="rounded-[1.6rem] border border-line bg-white p-7 sm:p-8">
      {icon ? <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-emerald">{icon}</span> : null}
      <h3 className="font-heading text-xl font-bold text-ink">{title}</h3>
      <div className="mt-3 leading-8 text-muted">{children}</div>
    </div>
  );
}

function BoardRoles({ lang }: { lang: Language }) {
  return (
    <div>
      <p className="max-w-2xl leading-8 text-muted">{pick(board.note, lang)}</p>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {board.roles.map((role) => (
          <li key={role.en} className="flex items-center gap-4 rounded-[1.4rem] border border-line bg-white p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald"><Users aria-hidden="true" className="h-5 w-5" /></span>
            <span className="font-semibold text-ink">{pick(role, lang)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const toFaq = (items: ReadonlyArray<{ question: Record<Language, string>; answer: Record<Language, string> }>, lang: Language) =>
  items.map((item) => ({ question: pick(item.question, lang), answer: pick(item.answer, lang) }));

export default function InstitutionalPage({ page }: { page: InstitutionalPageKey }) {
  const { lang } = useLanguage();
  const bn = lang === 'bn';
  const copy = siteCopy[lang];
  const heroCopy = pageHeroes[page];
  const hero = <PageHero lang={lang} eyebrow={pick(heroCopy.eyebrow, lang)} title={pick(heroCopy.title, lang)} intro={pick(heroCopy.intro, lang)} />;
  const faqTitle = bn ? 'সাধারণ প্রশ্ন' : 'Frequently asked questions';

  if (page === 'about') {
    return (
      <main id="main-content">
        {hero}
        <section className="py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>{pick(aboutPage.identityTitle, lang)}</Eyebrow>
              <div className="mt-6 space-y-5 text-[1.05rem] leading-8 text-body">
                {aboutPage.identity.map((paragraph) => <p key={paragraph.en}>{pick(paragraph, lang)}</p>)}
              </div>
            </div>
            <Image src={withBasePath('/photos/pagri-ceremony-stage.jpg')} alt={bn ? 'পাগড়ী প্রদান অনুষ্ঠানে এক শিক্ষার্থী' : 'A student at the turban ceremony'} width={1600} height={900} sizes="(max-width: 1023px) 100vw, 50vw" className="aspect-[16/11] w-full rounded-[2rem] object-cover" priority />
          </Container>
        </section>
        <Block title={pick(aboutPage.valuesTitle, lang)} className="bg-sand/70"><ValueCards lang={lang} /></Block>
        <div className="pt-20 sm:pt-28"><VerseBlock lang={lang} /></div>
        <Block title={pick(board.title, lang)} className="!pt-0"><BoardRoles lang={lang} /></Block>
        <Block title={pick(aboutPage.galleryTitle, lang)} className="bg-white"><GalleryGrid lang={lang} count={5} /></Block>
        <div className="pt-20 sm:pt-28"><ClosingCta lang={lang} /></div>
      </main>
    );
  }

  if (page === 'programs') {
    return (
      <main id="main-content">
        {hero}
        <Block title={pick(programsPage.departmentsTitle, lang)}><DepartmentCards lang={lang} linkToDetails={false} /></Block>
        <Block title={pick(programsPage.additionsTitle, lang)} className="bg-sand/70"><AdditionCards lang={lang} /></Block>
        <section className="py-16 sm:py-20">
          <Container>
            <NoteCard title={pick(programsPage.syllabusTitle, lang)}>{pick(programsPage.syllabus, lang)}</NoteCard>
            <FaqList title={faqTitle} items={toFaq(programsPage.faqs, lang)} />
          </Container>
        </section>
        <ClosingCta lang={lang} />
      </main>
    );
  }

  if (page === 'campuses') {
    return (
      <main id="main-content">
        {hero}
        <Block title={bn ? 'আমাদের শাখা' : 'Our branches'}><BranchCards lang={lang} /></Block>
        <section className="pb-16 sm:pb-20">
          <Container><NoteCard title={pick(campusPage.visitTitle, lang)} icon={<MapPin aria-hidden="true" className="h-5 w-5" />}>{pick(campusPage.contactNote, lang)}</NoteCard></Container>
        </section>
        <ClosingCta lang={lang} />
      </main>
    );
  }

  if (page === 'admission') {
    return (
      <main id="main-content">
        {hero}
        <section className="py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <Eyebrow>{pick(admissionPage.stepsTitle, lang)}</Eyebrow>
              <ol className="mt-8 space-y-4">
                {admissionPage.steps.map((step, index) => (
                  <li key={step.en} className="flex items-start gap-5 rounded-[1.4rem] border border-line bg-white p-5 sm:p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint font-heading font-bold text-deep">{bn ? ['১', '২', '৩', '৪'][index] : index + 1}</span>
                    <span className="pt-2 text-[1.02rem] leading-7 text-ink">{pick(step, lang)}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6"><NoteCard title={pick(admissionPage.documentsTitle, lang)}>{pick(admissionPage.documentsNote, lang)}</NoteCard></div>
            </div>
            <AdmissionCard lang={lang} />
          </Container>
        </section>
        <section className="bg-sand/70 py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <h2 className="font-heading text-[1.75rem] font-bold text-ink sm:text-[2.2rem]">{copy.admission.formTitle}</h2>
              <p className="mt-4 leading-8 text-muted">{copy.admission.formNote}</p>
            </div>
            <InquiryForm lang={lang} kind="admission" />
          </Container>
        </section>
        <section className="pb-20 sm:pb-28"><Container><FaqList title={faqTitle} items={copy.admission.faqs} /></Container></section>
      </main>
    );
  }

  if (page === 'news') {
    return (
      <main id="main-content">
        {hero}
        <section className="pb-16 pt-6 sm:pb-20 sm:pt-8"><Container><div className="max-w-4xl"><NoticeList lang={lang} full /></div></Container></section>
      </main>
    );
  }

  if (page === 'foundation') {
    return (
      <main id="main-content">
        {hero}
        <section className="py-16 sm:py-20">
          <Container className="grid gap-6 lg:grid-cols-2">
            <NoteCard title={pick(foundationPage.aboutTitle, lang)}>{pick(foundationPage.about, lang)}</NoteCard>
            <NoteCard title={pick(foundationPage.governanceTitle, lang)}>{pick(foundationPage.governance, lang)}</NoteCard>
          </Container>
        </section>
        <Block title={pick(board.title, lang)} className="!pt-0"><BoardRoles lang={lang} /></Block>
        <ClosingCta lang={lang} />
      </main>
    );
  }

  const contactCards = [
    { icon: Phone, title: pick(contactPage.phoneTitle, lang), value: fact('phone', lang) },
    ...(known('email', lang) ? [{ icon: Mail, title: pick(contactPage.emailTitle, lang), value: known('email', lang) }] : [{ icon: MessageCircle, title: 'WhatsApp', value: fact('phone', lang) }]),
    { icon: Clock, title: pick(contactPage.hoursTitle, lang), value: fact('officeHours', lang) },
  ];
  return (
    <main id="main-content">
      {hero}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {contactCards.map(({ icon: Icon, title, value }) => (
              <div key={title} className="flex items-center gap-5 rounded-[1.4rem] border border-line bg-white p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                <span><span className="block text-sm text-muted">{title}</span><span className="mt-1 block font-semibold text-ink">{value}</span></span>
              </div>
            ))}
          </div>
          <h2 className="mt-14 font-heading text-2xl font-bold text-ink">{pick(contactPage.branchesTitle, lang)}</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {publicCampuses.map((campus) => (
              <li key={campus.slug} className="rounded-[1.4rem] border border-line bg-white p-6">
                <p className="font-heading text-lg font-bold text-ink">{bn ? campus.name : campus.nameEn}</p>
                <p className="mt-2 flex items-start gap-2 leading-7 text-body"><MapPin aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-gold" />{(bn ? campus.address : campus.addressEn) ?? [bn ? campus.area : campus.areaEn, bn ? campus.city : campus.cityEn].filter(Boolean).join(', ')}</p>
                <p className="mt-1 text-muted">{bn ? 'ফোন' : 'Phone'}: <PhoneLinks phones={campus.phones} fallback={fact('phone', lang)} /></p>
                <div className="mt-5"><ContactButtons campus={campus} lang={lang} /></div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-sand/70 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-heading text-[1.75rem] font-bold text-ink sm:text-[2.2rem]">{copy.contact.formTitle}</h2>
            <p className="mt-4 leading-8 text-muted">{copy.contact.formNote}</p>
          </div>
          <InquiryForm lang={lang} kind="contact" />
        </Container>
      </section>
      <section className="pb-20 sm:pb-28"><Container><FaqList title={faqTitle} items={copy.contact.faqs} /></Container></section>
    </main>
  );
}
