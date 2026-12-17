/** Pointed arch used across the design (badges, cards, frames). Drawn in a 100 x 120 box. */
export const ARCH_PATH = 'M0,120 L0,44 C0,30 9,22 22,15 C34,9 44,6 50,0 C56,6 66,9 78,15 C91,22 100,30 100,44 L100,120 Z';

type Props = { className?: string; fill?: string; stroke?: string; strokeWidth?: number; children?: React.ReactNode };

export function ArchShape({ className, fill = 'currentColor', stroke, strokeWidth }: Props) {
  return (
    <svg viewBox="0 0 100 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={ARCH_PATH} fill={fill} stroke={stroke} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Small arch bullet before section eyebrows. */
export function ArchDot({ className = 'h-3.5 w-3 text-emerald' }: { className?: string }) {
  return <ArchShape className={className} />;
}
