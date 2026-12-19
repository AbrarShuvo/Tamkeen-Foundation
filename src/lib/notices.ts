'use client';

import { useEffect, useState } from 'react';
import { noticesCsvUrl } from '@/lib/contact-settings';
import type { Language } from '@/lib/translations';
import { withBasePath } from '@/lib/base-path';
import { noticeEntries } from '@/lib/notice-entries';

export type Notice = { date: Date; title: string; details: string; branch?: string; image?: string };
type SheetRow = Record<string, string>;
export type NoticeState = { status: 'loading' | 'ready' | 'off'; notices: Notice[] };

/** Splits CSV text into rows, keeping commas and line breaks that sit inside quotes. */
const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') { row.push(cell); cell = ''; }
    else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += char;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
};

const toRows = (text: string): SheetRow[] => {
  const [header, ...body] = parseCsv(text.replace(/^\uFEFF/, ''));
  if (!header) return [];
  const keys = header.map((key) => key.trim().toLowerCase());
  return body.map((cells) => Object.fromEntries(keys.map((key, index) => [key, (cells[index] ?? '').trim()])));
};

/** Reads 2027-01-15 (or 15/01/2027) as a local date. */
const toDate = (value: string) => {
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value);
  const dmy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  const date = iso ? new Date(+iso[1], +iso[2] - 1, +iso[3]) : dmy ? new Date(+dmy[3], +dmy[2] - 1, +dmy[1]) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

const toNotices = (rows: SheetRow[], lang: Language): Notice[] =>
  rows
    .map((row): Notice | null => {
      const date = toDate(row.date ?? '');
      const titleBn = row.title_bn ?? '';
      const title = lang === 'en' && row.title_en ? row.title_en : titleBn || row.title_en || '';
      const details = lang === 'en' && row.title_en ? row.details_en ?? '' : row.details_bn || row.details_en || '';
      const image = isLocalPath(row.image ?? '') ? withBasePath(row.image) : undefined;
      const branch = (lang === 'en' ? row.branch_en || row.branch_bn : row.branch_bn || row.branch_en) || undefined;
      return date && title ? { date, title, details, branch, image } : null;
    })
    .filter((notice): notice is Notice => notice !== null)
    .sort((a, b) => b.date.getTime() - a.date.getTime());

const isLocalPath = (url: string) => /^\/(?!\/)/.test(url);
const isAllowedSource = (url: string) => url.startsWith('https://docs.google.com/spreadsheets/') || isLocalPath(url);

/** Notices kept in the site, in the same shape as sheet rows. */
const builtInRows: SheetRow[] = noticeEntries.map((entry) => ({ ...entry, branch_bn: entry.branch_bn ?? '', branch_en: entry.branch_en ?? '', image: entry.image ?? '' }));

/** Loads the office's published notice sheet in the visitor's browser. */
export const useNotices = (lang: Language): NoticeState => {
  const source = isAllowedSource(noticesCsvUrl) ? noticesCsvUrl : '';
  const [rows, setRows] = useState<SheetRow[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!source) return;
    const controller = new AbortController();
    fetch(withBasePath(source), { signal: controller.signal, cache: 'no-store' })
      .then((response) => (response.ok ? response.text() : Promise.reject(new Error(String(response.status)))))
      .then((text) => setRows(toRows(text)))
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [source]);

  if (!source || failed) return builtInRows.length ? { status: 'ready', notices: toNotices(builtInRows, lang) } : { status: 'off', notices: [] };
  if (!rows) return builtInRows.length ? { status: 'ready', notices: toNotices(builtInRows, lang) } : { status: 'loading', notices: [] };
  return { status: 'ready', notices: toNotices([...builtInRows, ...rows], lang) };
};

export const noticeDay = (date: Date, lang: Language) => date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric' });
export const noticeMonth = (date: Date, lang: Language) => date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'short' });
export const noticeFullDate = (date: Date, lang: Language) => date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
