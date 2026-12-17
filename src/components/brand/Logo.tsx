'use client';

import TamkeenMark from '@/components/brand/TamkeenMark';

type Props = { tone?: 'light' | 'dark'; className?: string };

/** Horizontal lockup: mark, divider, Bangla name and the English label. */
export default function Logo({ tone = 'light', className = '' }: Props) {
  const dark = tone === 'dark';
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <TamkeenMark variant={dark ? 'white' : 'color'} className="h-10 w-10 shrink-0 sm:h-14 sm:w-14" />
      <span aria-hidden="true" className={`h-9 w-px sm:h-10 ${dark ? 'bg-white/35' : 'bg-gold/60'}`} />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap font-heading text-[0.98rem] font-bold sm:text-[1.2rem] ${dark ? 'text-white' : 'text-deep'}`}>তামকীন মডেল মাদরাসা</span>
        <span className={`mt-1.5 whitespace-nowrap font-label text-[0.5rem] font-bold tracking-[0.14em] sm:text-[0.62rem] sm:tracking-[0.2em] ${dark ? 'text-white/80' : 'text-ink/80'}`}>TAMKEEN MODEL MADRASA</span>
      </span>
    </span>
  );
}
