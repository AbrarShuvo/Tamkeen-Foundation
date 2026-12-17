import { Building2, CalendarDays, GraduationCap, Users } from 'lucide-react';
import { Language, getTranslation } from '@/lib/translations';

interface VerifiedStatsProps {
  lang: Language;
}

export default function VerifiedStats({ lang }: VerifiedStatsProps) {
  const bengali = lang === 'bn';
  const stats = [
    { icon: CalendarDays, label: bengali ? 'প্রতিষ্ঠার বছর' : 'Year founded' },
    { icon: Building2, label: getTranslation('campuses.stats.campuses', lang) },
    { icon: GraduationCap, label: getTranslation('campuses.stats.students', lang) },
    { icon: Users, label: getTranslation('campuses.stats.staff', lang) },
  ];

  return (
    <section id="stats" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#96733a]">{bengali ? 'প্রাতিষ্ঠানিক তথ্য' : 'Institutional information'}</p>
          <h2 className="font-bengali text-2xl font-bold text-emerald-950 sm:text-3xl">{bengali ? 'যাচাইকৃত পরিসংখ্যান' : 'Verified statistics'}</h2>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-[1.5rem] border border-stone-200 bg-[#faf9f6] sm:grid-cols-4">
          {stats.map(({ icon: Icon, label }, index) => (
            <div key={label} className={`flex min-h-32 flex-col items-center justify-center gap-2 px-3 py-5 text-center sm:min-h-36 ${index % 2 === 1 ? 'border-l border-stone-200' : ''} ${index > 1 ? 'border-t border-stone-200 sm:border-t-0' : ''} ${index > 0 ? 'sm:border-l' : 'sm:border-l-0'}`}>
              <Icon aria-hidden="true" className="h-5 w-5 text-emerald-800" strokeWidth={1.7} />
              <p className="font-bengali text-xl font-semibold text-emerald-950">—</p>
              <p className="font-bengali text-xs text-stone-700 sm:text-sm">{label}</p>
              <p className="font-bengali text-[10px] text-stone-500">{bengali ? 'যাচাইাধীন' : 'Pending verification'}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
