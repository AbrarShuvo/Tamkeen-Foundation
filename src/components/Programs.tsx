'use client';

import { Language, getTranslation } from '@/lib/translations';
import { ArrowRight, BookOpen, GraduationCap, School } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface ProgramsProps {
  lang: Language;
}

const programs = [
  {
    titleKey: 'programs.program1Title',
    description: 'কুমার ও কন্যাদের জন্য প্রাথমিক পর্যায়ের ইসলামি ও আধুনিক শিক্ষা। এই পর্যায়ে গণিত, বাংলা, ইংরেজি সহ সকল বিষয়ের পাশাপাশি কুরআন শিক্ষার ভিত্তি গড়ে তোলা হয়।',
    icon: School,
  },
  {
    titleKey: 'programs.program2Title',
    description: 'মাধ্যমিক ও উচ্চ মাধ্যমিক পর্যায়ে শিক্ষার্থীদের জন্য গণিত, বিজ্ঞান, মানবিক বিষয়সমূহের পাশাপাশি ইসলামী জ্ঞান ও কুরআন শিক্ষা। এই স্তরে শিক্ষার্থীরা উচ্চতর শিক্ষার প্রস্তুতি নেয়।',
    icon: BookOpen,
  },
  {
    titleKey: 'programs.program3Title',
    description: 'স্নাতক পর্যায়ে অত্যাধুনিক শিক্ষা ব্যবস্থা এবং উন্নতমানের ইসলামী জ্ঞান অর্জন। এখানে শিক্ষার্থীরা গবেষণা, বিশ্লেষণ ও নেতৃত্বের দক্ষতা বিকাশ করে।',
    icon: GraduationCap,
  },
];

export default function Programs({ lang }: ProgramsProps) {
  return (
    <section id="education" className="py-20 lg:py-32 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-emerald-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path fill="white" d="M50 0L100 50L50 100L0 50Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-300 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'আমাদের শিক্ষা কার্যক্রম' : 'Academic Programs'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold text-white leading-tight mb-6">
            {getTranslation('programs.title', lang)}
          </h2>
          <p className="text-lg text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            {getTranslation('programs.subtitle', lang)}
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 animate-fadeInUp"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Image section */}
              <div className="relative h-56 overflow-hidden">
                <PhotoPlaceholder lang={lang} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 to-transparent"></div>
                
                {/* Icon overlay */}
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                    <program.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                </div>

                {/* Title overlay */}
                <div className="absolute inset-x-4 bottom-20">
                  <h3 className="text-xl font-bengali font-bold text-white leading-tight mb-2">
                    {getTranslation(program.titleKey, lang)}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-white">
                <p className="text-stone-700 leading-relaxed mb-6">
                  {getTranslation(program.description as string, lang)}
                </p>

                <button className="flex items-center space-x-2 text-emerald-700 font-semibold group-hover:text-emerald-900 transition-colors">
                  <span>{getTranslation('programs.learnMore', lang)}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-100 to-transparent rounded-tr-[3rem] opacity-50"></div>
            </div>
          ))}
        </div>

        {/* Callout */}
        <div className="mt-16 text-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <p className="text-emerald-200 leading-relaxed max-w-3xl mx-auto">
            {lang === 'bn' 
              ? 'আমরা প্রতিটি শিক্ষার্থীর সম্ভাবনা চিনতে পারি এবং তাদের সর্বোচ্চ বিকাশের জন্য প্রয়োজনীয় পরিবেশ তৈরি করি। আমাদের শিক্ষা কার্যক্রম এমনভাবে নকশা করা হয়েছে যা শিক্ষার্থীকে শুধু পরীক্ষায় ভালো ফল করতেই নয়, জীবনেও সফল হতে সাহায্য করে।'
              : 'We recognize the potential in every student and create the necessary environment for their maximum development. Our academic programs are designed not only to help students excel in examinations but also to succeed in life.'}
          </p>
        </div>
      </div>
    </section>
  );
}
