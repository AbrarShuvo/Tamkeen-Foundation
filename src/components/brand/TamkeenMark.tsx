import Image from 'next/image';
import { withBasePath } from '@/lib/base-path';

type Props = {
  /** color: brand greens on a light ground. white: one-colour white for green or ink grounds. */
  variant?: 'color' | 'white';
  /** Leave out the Arabic word for small icon use. */
  withWord?: boolean;
  className?: string;
  title?: string;
};

/** The final Tamkeen mark, drawn from the madrasa's own logo files. Cut-outs show the ground. */
export default function TamkeenMark({ variant = 'color', withWord = true, className, title }: Props) {
  const file = `/brand/mark${withWord ? '-word' : ''}${variant === 'white' ? '-white' : ''}.png`;
  return (
    <Image
      src={withBasePath(file)}
      width={640}
      height={640}
      alt={title ?? ''}
      aria-hidden={title ? undefined : true}
      className={`object-contain ${className ?? ''}`}
    />
  );
}
