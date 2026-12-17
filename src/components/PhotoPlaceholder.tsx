import { Image as ImageIcon } from 'lucide-react';
import { Language } from '@/lib/translations';

interface PhotoPlaceholderProps {
  lang: Language;
  className?: string;
}

export default function PhotoPlaceholder({ lang, className = '' }: PhotoPlaceholderProps) {
  const label = lang === 'bn' ? 'প্রাতিষ্ঠানিক ছবি যাচাইয়ের অপেক্ষায়' : 'Institutional photo pending verification';

  return (
    <div role="img" aria-label={label} className={`relative flex min-h-40 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_75%_10%,rgba(197,161,91,0.14),transparent_34%),linear-gradient(135deg,#e6f2eb,#faf7f0)] ${className}`}>
      <div aria-hidden="true" className="absolute -right-8 -top-10 h-44 w-44 rounded-full border border-deep/10" />
      <div aria-hidden="true" className="absolute -right-3 -top-5 h-32 w-32 rounded-full border border-deep/10" />
      <div className="relative flex max-w-60 flex-col items-center gap-3 px-5 text-center text-deep">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-deep/10 bg-white/80 text-emerald">
          <ImageIcon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="text-xs font-medium leading-relaxed text-muted">{label}</span>
      </div>
    </div>
  );
}
