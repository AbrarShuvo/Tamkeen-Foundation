import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArchDot } from '@/components/brand/Arch';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <p className={`flex items-center gap-2 text-[0.95rem] font-semibold ${tone === 'dark' ? 'text-white/85' : 'text-emerald'}`}>
      <ArchDot className={`h-3.5 w-3 ${tone === 'dark' ? 'text-gold' : 'text-emerald'}`} />
      {children}
    </p>
  );
}

type HeadingProps = { eyebrow: ReactNode; title: ReactNode; side?: ReactNode; id?: string; tone?: 'light' | 'dark' };

/** Eyebrow + serif heading on the left, a short supporting line on the right (as in the final homepage). */
export function SectionHeading({ eyebrow, title, side, id, tone = 'light' }: HeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 id={id} className={`mt-4 max-w-2xl font-heading text-[1.85rem] font-bold leading-[1.3] sm:text-4xl lg:text-[2.6rem] ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </div>
      {side ? <p className={`max-w-md text-[1.02rem] leading-8 lg:justify-self-end ${tone === 'dark' ? 'text-white/80' : 'text-muted'}`}>{side}</p> : null}
    </div>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: 'solid' | 'white' | 'outline-light' | 'outline'; arrow?: boolean; className?: string };

const buttonStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  solid: 'bg-emerald text-white hover:bg-deep focus-visible:outline-emerald',
  white: 'bg-white text-deep hover:bg-mint focus-visible:outline-white',
  'outline-light': 'border border-white/45 text-white hover:bg-white/10 focus-visible:outline-white',
  outline: 'border border-line bg-white text-deep hover:border-emerald focus-visible:outline-emerald',
};

export function ButtonLink({ href, children, variant = 'solid', arrow = false, className = '' }: ButtonProps) {
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.98rem] font-semibold transition-[background-color,border-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97] ${buttonStyles[variant]} ${className}`}>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
    </Link>
  );
}
