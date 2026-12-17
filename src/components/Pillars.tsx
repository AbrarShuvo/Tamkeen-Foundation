import { BookOpen, Heart, Lightbulb, ShieldCheck, Star, Users } from 'lucide-react';
import { Language, getTranslation } from '@/lib/translations';
import { siteCopy } from '@/lib/site-copy';
import Link from 'next/link';

interface PillarsProps {
  lang: Language;
}

const pillars = [
  { icon: BookOpen, titleKey: 'pillars.pillar1Title' },
  { icon: Lightbulb, titleKey: 'pillars.pillar2Title' },
  { icon: Star, titleKey: 'pillars.pillar3Title' },
  { icon: Heart, titleKey: 'pillars.pillar4Title' },
  { icon: Users, titleKey: 'pillars.pillar5Title' },
  { icon: ShieldCheck, titleKey: 'pillars.pillar6Title' },
];

export default function Pillars({ lang }: PillarsProps) {
  return (
    <section id="pillars" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-3 text-center sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96733a]">
            {lang === 'bn' ? 'শিক্ষার ভিত্তি' : 'Our approach'}
          </p>
          <h2 className="font-bengali text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
            {lang === 'bn' ? 'আমাদের বৈশিষ্ট্য' : 'Our educational pillars'}
          </h2>
          <p className="font-bengali text-sm leading-7 text-stone-600">{siteCopy[lang].home.pillarsSubtitle}</p>
        </div>

        <div className="pillars-grid grid grid-cols-2 border-y border-stone-200 sm:grid-cols-3 lg:grid-cols-6">
          {pillars.map(({ icon: Icon, titleKey }, index) => (
            <Link href={`/programs#${['quran-hifz', 'islamic-studies', 'general-education', 'character', 'skills', 'leadership'][index]}`} key={titleKey} className="group flex min-h-44 flex-col items-center justify-center px-3 py-6 text-center transition-colors hover:bg-emerald-50/60 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-700 sm:min-h-48 sm:px-4">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c5a15b]/25 bg-[#faf9f6] text-emerald-900">
                <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="max-w-36 font-bengali text-sm font-semibold leading-6 text-stone-800 sm:text-base">
                {getTranslation(titleKey, lang)}
              </h3>
              <p className="mt-2 max-w-40 font-bengali text-xs leading-5 text-stone-500">{siteCopy[lang].home.pillars[index]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
