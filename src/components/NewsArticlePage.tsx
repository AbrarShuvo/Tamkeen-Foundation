'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, CalendarDays, Share2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import { newsCategories, publishedNews, type NewsArticle } from '@/lib/site-data';
import { siteCopy } from '@/lib/site-copy';

const categoryBn: Record<(typeof newsCategories)[number], string> = {
  Announcements: 'ঘোষণা',
  'Educational activities': 'শিক্ষা কার্যক্রম',
  Events: 'অনুষ্ঠান',
  Achievements: 'অর্জন',
  'Admission updates': 'ভর্তি আপডেট',
  'Institutional updates': 'প্রতিষ্ঠান আপডেট',
};

export default function NewsArticlePage({ article }: { article: NewsArticle }) {
  const { lang } = useLanguage();
  const bengali = lang === 'bn';
  const t = siteCopy[lang].news;
  const [shareStatus, setShareStatus] = useState('');

  async function shareArticle() {
    const title = bengali ? article.title : article.titleEn;
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus(bengali ? 'লিংক কপি হয়েছে।' : 'Link copied.');
      }
    } catch {
      setShareStatus(bengali ? 'শেয়ার করা যায়নি।' : 'Could not share this article.');
    }
  }

  const related = publishedNews.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  return (
    <main id="main-content" className="mx-auto min-h-screen max-w-4xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <nav aria-label={bengali ? 'ব্রেডক্রাম্ব' : 'Breadcrumb'} className="mb-6 text-xs text-stone-500"><Link href="/" className="hover:text-emerald-800">{siteCopy[lang].common.home}</Link><span aria-hidden="true" className="mx-2">/</span><Link href="/news" className="hover:text-emerald-800">{t.title}</Link><span aria-hidden="true" className="mx-2">/</span><span aria-current="page">{bengali ? article.title : article.titleEn}</span></nav>
      {article.coverImage ? <Image src={article.coverImage} alt={bengali ? `${article.title} প্রচ্ছদ` : `${article.titleEn} cover`} width={1400} height={800} sizes="(max-width: 768px) 100vw, 800px" className="aspect-[16/9] w-full rounded-3xl object-cover" priority /> : <PhotoPlaceholder lang={lang} className="aspect-[16/9] w-full rounded-3xl" />}
      <header className="mt-8">
        <span className="rounded-full bg-emerald-50 px-3 py-1 font-bengali text-xs font-semibold text-emerald-900">{bengali ? categoryBn[article.category] : article.category}</span>
        <h1 className="mt-4 font-bengali text-3xl font-bold leading-tight text-emerald-950 sm:text-4xl">{bengali ? article.title : article.titleEn}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-stone-500"><span className="inline-flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4" /><time dateTime={article.publishedAt}>{article.publishedAt}</time></span>{article.author ? <span>{t.by}: {article.author}</span> : null}</div>
      </header>
      <article className="mt-8 space-y-5 font-bengali text-base leading-8 text-stone-700">{article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-6">
        <button type="button" onClick={shareArticle} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-4 py-2 font-bengali text-sm font-semibold text-emerald-950 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><Share2 aria-hidden="true" className="h-4 w-4" />{bengali ? 'শেয়ার করুন' : 'Share'}</button>
        <p aria-live="polite" className="text-xs text-stone-600">{shareStatus}</p>
        <Link href="/news" className="ms-auto inline-flex min-h-11 items-center gap-2 font-bengali text-sm font-semibold text-emerald-900"><ArrowLeft aria-hidden="true" className="h-4 w-4" />{t.backToNews}</Link>
      </div>
      {related.length ? <section className="mt-12"><h2 className="mb-5 font-bengali text-2xl font-bold text-emerald-950">{bengali ? 'সম্পর্কিত সংবাদ' : 'Related articles'}</h2><ul className="space-y-3">{related.map((item) => <li key={item.slug}><Link href={`/news/${item.slug}`} className="font-bengali text-emerald-900 underline decoration-emerald-900/30 underline-offset-4">{bengali ? item.title : item.titleEn}</Link></li>)}</ul></section> : null}
    </main>
  );
}
