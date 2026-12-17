'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Language, getTranslation } from '@/lib/translations';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const [showIllustrativePhoto, setShowIllustrativePhoto] = useState(true);

  return (
    <section id="hero" className="hero-gradient relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 pattern-overlay opacity-60 lg:block" />
      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-12">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800 sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#c5a15b]" />
            {lang === 'bn' ? 'মাদরাসাতুত তামকীন' : 'Madrasatut Tamkeen'}
          </p>
          <h1 className="max-w-[20ch] font-bengali text-4xl font-bold leading-[1.22] tracking-tight text-emerald-950 sm:text-5xl lg:text-[3rem] xl:text-[3.5rem]">
            {getTranslation('hero.headline', lang)}
          </h1>
          <p className="mt-6 max-w-xl font-bengali text-base leading-8 text-stone-600 sm:text-lg sm:leading-9">
            {getTranslation('hero.subtitle', lang)}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/admission" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
              {getTranslation('hero.cta1', lang)}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/about" className="inline-flex min-h-12 items-center justify-center rounded-full border border-emerald-900/20 bg-white/70 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:border-emerald-900/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
              {getTranslation('hero.cta2', lang)}
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-stone-600">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-emerald-900 shadow-sm ring-1 ring-emerald-900/10">
              <BookOpen aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="font-bengali">{lang === 'bn' ? 'ইলম · ঈমান · চরিত্র' : 'Knowledge · Faith · Character'}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2.5rem] rounded-tl-[7rem] border border-[#c5a15b]/45 sm:-inset-4" />
          <div className="relative aspect-[1.08/1] overflow-hidden rounded-[2rem] rounded-tl-[6rem] rounded-br-[5rem] bg-emerald-100 shadow-[0_24px_70px_-34px_rgba(18,63,50,0.55)] sm:aspect-[1.25/1] lg:aspect-[1.12/1]">
            {showIllustrativePhoto ? (
              <Image
                src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=1200&h=900&fit=crop"
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 1023px) 100vw, 52vw"
                fetchPriority="high"
                loading="eager"
                className="h-full w-full object-cover"
                onError={() => setShowIllustrativePhoto(false)}
              />
            ) : (
              <PhotoPlaceholder lang={lang} className="h-full w-full" />
            )}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-950/45 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8c6a2d]">{lang === 'bn' ? 'প্রতিনিধিত্বমূলক ছবি' : 'Illustrative image'}</p>
                <p className="mt-1 max-w-sm font-bengali text-xs leading-relaxed text-stone-600 sm:text-sm">
                  {lang === 'bn' ? 'এটি প্রতিষ্ঠানের নিজস্ব ছবি নয়; প্রকৃত ছবি যাচাইয়ের পর যুক্ত হবে।' : 'This is not an institutional photo; verified photography will replace it.'}
                </p>
              </div>
              <span aria-hidden="true" className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-950 text-white sm:flex">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
