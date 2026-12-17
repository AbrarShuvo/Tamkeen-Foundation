'use client';

import type { Language } from '@/lib/translations';
import { announcement, fact, known } from '@/lib/brand-content';

export default function AnnouncementBar({ lang }: { lang: Language }) {
  return (
    <div className="bg-ink text-white/90">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-2.5 text-center text-[0.8rem] leading-snug sm:text-sm">
        <span aria-hidden="true" className="text-[0.6rem] text-gold">◆</span>
        {announcement[lang](known('academicYear', lang), fact('phone', lang))}
      </p>
    </div>
  );
}
