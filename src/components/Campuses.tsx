'use client';

import { Language, getTranslation } from '@/lib/translations';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface CampusesProps {
  lang: Language;
}

const campuses = [
  {
    name: 'রাজধানী সাওতুল কুরআন মাদ্রাসা',
    englishName: 'Rajdhani Saotul Quran Madrasa',
    location: 'ঢাকা, বাংলাদেশ',
    description: 'কেন্দ্রীয় ক্যাম্পাস যেখানে আধুনিক শিক্ষা ব্যবস্থা ও ইসলামি জ্ঞানের সমন্বয় ঘটে।',
  },
  {
    name: 'আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা',
    englishName: 'Al Latiful Khabir Cadet Madrasa',
    location: 'ঢাকা, বাংলাদেশ',
    description: 'ক্যাডেট স্টাইলে গড়ে ওঠা শিক্ষা কেন্দ্র যেখানে শৃঙ্খলা ও নেতৃত্বের প্রশিক্ষণ দেওয়া হয়।',
  },
  {
    name: 'বিদ্যামণ্ডল শিক্ষা কেন্দ্র',
    englishName: 'Bidyamondol Learning Center',
    location: 'ঢাকা, বাংলাদেশ',
    description: 'আধুনিক প্রযুক্তির সহায়তায় চমৎকার শিক্ষা পরিবেশ। ভবিষ্যতে আরও ক্যাম্পাস যুক্ত হবে।',
  },
];

export default function Campuses({ lang }: CampusesProps) {
  return (
    <section id="campuses" className="py-20 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'আমাদের ক্যাম্পাসসমূহ' : 'Our Campuses'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold gradient-text leading-tight mb-6">
            {getTranslation('campuses.title', lang)}
          </h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {lang === 'bn' 
              ? 'একাধিক শিক্ষা কেন্দ্রে প্রদত্ত মানসম্মত শিক্ষা প্রতিটি শিক্ষার্থীর জন্য একটি একক পরিচিতের মধ্যে।'
              : 'Quality education delivered across multiple learning centers, all under one unified identity for every student.'}
          </p>
        </div>

        {/* Campuses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campuses.map((campus, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 animate-fadeInUp border border-stone-100"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <PhotoPlaceholder lang={lang} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                
                {/* Campus name on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-bengali font-bold text-white leading-tight mb-1">
                    {campus.name}
                  </h3>
                  <p className="text-sm text-emerald-200 hidden sm:block">{campus.englishName}</p>
                </div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-semibold text-emerald-800">{lang === 'bn' ? 'ক্যাম্পাস' : 'Campus'}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start space-x-2 mb-3 text-stone-500">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm">{campus.location}</p>
                </div>

                <p className="text-stone-700 leading-relaxed mb-6">
                  {campus.description}
                </p>

                {/* Contact buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-100">
                  <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg font-medium hover:bg-emerald-100 transition-colors">
                    <Phone className="w-4 h-4" />
                    <span>{getTranslation('campuses.contact', lang)}</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-white text-stone-700 rounded-lg font-medium border border-stone-200 hover:border-emerald-300 hover:text-emerald-700 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>{getTranslation('campuses.viewCampus', lang)}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coming soon badge */}
        <div className="mt-12 text-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 rounded-2xl border border-amber-200 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <p className="text-stone-700 font-medium">
              {lang === 'bn' 
                ? 'আরও ক্যাম্পাস শীঘ্রই যুক্ত হতে যাচ্ছে' 
                : 'More campuses coming soon'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid sm:grid-cols-3 gap-8 text-center animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
          {[
            { number: '৩+', labelKey: 'campuses.stats.campuses' },
            { number: '১,০০০+', labelKey: 'campuses.stats.students' },
            { number: '৫০+', labelKey: 'campuses.stats.staff' },
          ].map((stat, index) => (
            <div key={index}>
              <p className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                {stat.number}
              </p>
              <p className="text-stone-600 text-sm">{getTranslation(stat.labelKey as string, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
