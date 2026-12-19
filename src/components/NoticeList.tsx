'use client';

import Image from 'next/image';
import { BellRing, FileImage } from 'lucide-react';
import { notices as noticeText, pick } from '@/lib/brand-content';
import { noticeDay, noticeFullDate, noticeMonth, useNotices } from '@/lib/notices';
import type { Language } from '@/lib/translations';

/** Notices from the office's Google Sheet: the newest few on the home page, all of them on the notice page. */
export default function NoticeList({ lang, limit, full = false }: { lang: Language; limit?: number; full?: boolean }) {
  const { status, notices } = useNotices(lang);
  const shown = limit ? notices.slice(0, limit) : notices;

  if (status === 'loading') {
    return (
      <ul aria-busy="true" className="mt-10 divide-y divide-line border-y border-line">
        {Array.from({ length: limit ?? 3 }, (_, index) => (
          <li key={index} className="flex items-center gap-5 py-6">
            <span className="h-20 w-20 shrink-0 animate-pulse rounded-2xl bg-mint" />
            <span className="flex-1 space-y-3"><span className="block h-4 w-2/3 animate-pulse rounded bg-line" /><span className="block h-3 w-1/2 animate-pulse rounded bg-line/70" /></span>
          </li>
        ))}
      </ul>
    );
  }

  if (shown.length === 0) {
    return (
      <div className="mt-10 flex items-start gap-4 rounded-[1.4rem] border border-line bg-white p-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald"><BellRing aria-hidden="true" className="h-5 w-5" /></span>
        <p className="pt-1 leading-7 text-body">{pick(noticeText.emptyNote, lang)}</p>
      </div>
    );
  }

  return (
    <ul className="mt-10 divide-y divide-line border-y border-line">
      {shown.map((notice) => (
        <li key={`${notice.date.getTime()}-${notice.title}`} className="flex items-start gap-5 py-6">
          <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-mint">
            <span className="font-heading text-xl font-bold text-deep">{noticeDay(notice.date, lang)}</span>
            <span className="text-sm text-muted">{noticeMonth(notice.date, lang)}</span>
          </span>
          <div className="min-w-0 flex-1 pt-1">
            {notice.branch ? <span className="mb-2 inline-flex rounded-full bg-mint px-3 py-1 text-sm font-semibold text-deep">{notice.branch}</span> : null}
            <span className="block font-heading text-lg font-bold leading-snug text-ink">{notice.title}</span>
            {notice.details ? <span className={`mt-1.5 block whitespace-pre-line leading-7 text-muted ${full ? '' : 'line-clamp-2'}`}>{notice.details}</span> : null}
            {full ? <span className="mt-2 block text-sm text-muted">{noticeFullDate(notice.date, lang)}</span> : null}
            {notice.image && full ? (
              <a href={notice.image} target="_blank" rel="noopener" className="mt-5 block w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-white transition hover:border-emerald">
                <Image src={notice.image} alt={lang === 'bn' ? `নোটিশ: ${notice.title}` : `Notice: ${notice.title}`} width={1654} height={2339} sizes="(max-width: 640px) 100vw, 384px" className="h-auto w-full" />
              </a>
            ) : null}
            {notice.image ? (
              <a href={notice.image} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 font-semibold text-emerald hover:text-deep">
                <FileImage aria-hidden="true" className="h-4 w-4" />
                {lang === 'bn' ? 'নোটিশটি দেখুন' : 'View the notice'}
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
