'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import { newsCategories, publishedNews } from '@/lib/site-data';
import { siteCopy } from '@/lib/site-copy';
import type { Language } from '@/lib/translations';

const categoryBn: Record<(typeof newsCategories)[number], string> = {
  Announcements: 'ঘোষণা',
  'Educational activities': 'শিক্ষা কার্যক্রম',
  Events: 'অনুষ্ঠান',
  Achievements: 'অর্জন',
  'Admission updates': 'ভর্তি আপডেট',
  'Institutional updates': 'প্রতিষ্ঠান আপডেট',
};

export default function NewsCatalog({ lang }: { lang: Language }) {
  const t = siteCopy[lang].news;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const filtered = useMemo(() => publishedNews.filter((article) => {
    const title = lang === 'bn' ? article.title : article.titleEn;
    const categoryName = lang === 'bn' ? categoryBn[article.category] : article.category;
    return (category === 'all' || article.category === category) && `${title} ${categoryName}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
  }), [lang, query, category]);

  return (
    <>
      <div className="mb-8 grid gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5">
        <div>
          <label htmlFor="news-search" className="font-bengali text-sm font-semibold text-stone-800">{t.searchLabel}</label>
          <input id="news-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchPlaceholder} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 px-3 font-bengali text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" />
        </div>
        <div>
          <label htmlFor="news-category" className="font-bengali text-sm font-semibold text-stone-800">{t.categoryLabel}</label>
          <select id="news-category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 font-bengali text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 sm:min-w-56">
            <option value="all">{t.allCategories}</option>
            {newsCategories.map((item) => <option key={item} value={item}>{lang === 'bn' ? categoryBn[item] : item}</option>)}
          </select>
        </div>
      </div>

      {filtered.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article key={article.slug} className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
              {article.coverImage ? <Image src={article.coverImage} alt="" width={900} height={600} sizes="(max-width: 767px) 100vw, 50vw" className="h-48 w-full object-cover" /> : <PhotoPlaceholder lang={lang} className="h-48" />}
              <div className="p-5">
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-bengali text-xs font-semibold text-emerald-900">{lang === 'bn' ? categoryBn[article.category] : article.category}</span>
                <h2 className="mt-3 font-bengali text-lg font-bold text-emerald-950">{lang === 'bn' ? article.title : article.titleEn}</h2>
                <p className="mt-2 flex items-center gap-2 text-xs text-stone-500"><CalendarDays aria-hidden="true" className="h-4 w-4" /><time dateTime={article.publishedAt}>{article.publishedAt}</time></p>
                <Link href={`/news/${article.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 font-bengali text-sm font-semibold text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{lang === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read article'}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div role="status" className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
          <h2 className="font-bengali text-xl font-bold text-emerald-950">{publishedNews.length ? siteCopy[lang].common.noResults : t.emptyTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl font-bengali text-sm leading-7 text-stone-600">{publishedNews.length ? siteCopy[lang].common.noResults : t.emptyDescription}</p>
        </div>
      )}
    </>
  );
}
