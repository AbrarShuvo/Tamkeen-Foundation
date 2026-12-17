import { Building2, Check, MapPin } from 'lucide-react';
import { Language } from '@/lib/translations';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import Link from 'next/link';

interface CampusDirectoryProps {
  lang: Language;
}

export default function CampusDirectory({ lang }: CampusDirectoryProps) {
  const bengali = lang === 'bn';

  return (
    <section id="campuses" className="bg-[#faf9f6] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#96733a]">{bengali ? 'আমাদের ক্যাম্পাস' : 'Campus directory'}</p>
            <h2 className="font-bengali text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">{bengali ? 'ক্যাম্পাসসমূহ' : 'Our campuses'}</h2>
          </div>
          <Link href="/campuses" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-emerald-900/20 bg-white px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
            {bengali ? 'সব ক্যাম্পাস দেখুন' : 'View all campuses'}
            <Check aria-hidden="true" className="h-4 w-4 text-emerald-800" />
          </Link>
        </div>

        <article className="grid overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-[0_18px_48px_-36px_rgba(18,63,50,0.45)] md:grid-cols-[0.9fr_1.1fr]">
          <PhotoPlaceholder lang={lang} className="min-h-56 md:min-h-80" />
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900">
              <Building2 aria-hidden="true" className="h-3.5 w-3.5" />
              {bengali ? 'তথ্য যাচাইাধীন' : 'Details pending verification'}
            </span>
            <h3 className="font-bengali text-xl font-bold leading-snug text-emerald-950 sm:text-2xl">
              {bengali ? 'ক্যাম্পাসের নাম ও পরিচিতি' : 'Campus name and profile'}
            </h3>
            <p className="mt-3 max-w-xl font-bengali text-sm leading-7 text-stone-600 sm:text-base">
              {bengali
                ? 'ক্যাম্পাসের নাম, অবস্থান, যোগাযোগের তথ্য ও নিজস্ব ছবি কর্তৃপক্ষের যাচাইয়ের পর এখানে প্রকাশ করা হবে।'
                : 'Campus names, locations, contact details, and institutional photography will be published here after verification.'}
            </p>
            <div className="mt-6 flex items-center gap-2 border-t border-stone-100 pt-5 text-sm text-stone-500">
              <MapPin aria-hidden="true" className="h-4 w-4 text-[#96733a]" />
              <span className="font-bengali">{bengali ? 'ঠিকানা যাচাইয়ের অপেক্ষায়' : 'Location pending verification'}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
