'use client';

import { useId } from 'react';
import { archGap, archOuter, archPanel, bookBottom, bookTopLeft, bookTopRight, markViewBox, nib, slit, word } from '@/lib/logo-geometry';

const COLORS = { outer: '#018659', panel: '#005c43', leaf: '#14966a', cover: '#005c43' };

type Props = {
  /** color: brand greens on a light ground. white: one-colour white for green or ink grounds. */
  variant?: 'color' | 'white';
  /** Leave out the Arabic word for small icon use. */
  withWord?: boolean;
  className?: string;
  title?: string;
};

/** The final Tamkeen mark: arch, pen-nib slit, التمكين and an open book. Cut-outs show the ground. */
export default function TamkeenMark({ variant = 'color', withWord = true, className, title }: Props) {
  const maskId = `tamkeen-mark-${useId().replace(/:/g, '')}`;
  const fill = (color: string) => (variant === 'white' ? '#ffffff' : color);

  return (
    <svg viewBox={markViewBox} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">
          <rect x="0" y="0" width="600" height="600" fill="black" />
          <path d={archOuter} fill="white" />
          <path d={archGap} fill="black" />
          <path d={archPanel} fill="white" />
          <rect {...slit} rx={slit.width / 2} fill="black" />
          <circle {...nib} fill="black" />
          {withWord ? <path d={word} fill="black" /> : null}
          <path d={bookBottom} fill="white" />
          <path d={bookTopLeft} fill="black" stroke="black" strokeWidth="18" strokeLinejoin="round" />
          <path d={bookTopRight} fill="black" stroke="black" strokeWidth="18" strokeLinejoin="round" />
          <path d={bookTopLeft} fill="white" />
          <path d={bookTopRight} fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d={archOuter} fill={fill(COLORS.outer)} />
        <path d={archPanel} fill={fill(COLORS.panel)} />
        <path d={bookBottom} fill={fill(COLORS.cover)} />
        <path d={bookTopLeft} fill={fill(COLORS.leaf)} />
        <path d={bookTopRight} fill={fill(COLORS.leaf)} />
      </g>
    </svg>
  );
}
