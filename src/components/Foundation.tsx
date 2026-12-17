'use client';

import { Language, getTranslation } from '@/lib/translations';
import { Heart, Users, Lightbulb, Target, Award } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface FoundationProps {
  lang: Language;
}

const pillars = [
  {
    icon: Heart,
    titleKey: 'foundation.pillar1',
    descriptionKey: 'foundation.desc1',
    color: 'rose',
  },
  {
    icon: Users,
    titleKey: 'foundation.pillar2',
    descriptionKey: 'foundation.desc2',
    color: 'emerald',
  },
  {
    icon: Lightbulb,
    titleKey: 'foundation.pillar3',
    descriptionKey: 'foundation.desc3',
    color: 'amber',
  },
  {
    icon: Target,
    titleKey: 'foundation.pillar4',
    descriptionKey: 'foundation.desc4',
    color: 'blue',
  },
];

const colorClasses: Record<string, string> = {
  rose: 'from-rose-500 to-rose-700',
  emerald: 'from-emerald-500 to-emerald-700',
  amber: 'from-amber-500 to-amber-700',
  blue: 'from-blue-500 to-blue-700',
};

export default function Foundation({ lang }: FoundationProps) {
  return (
    <section id="foundation" className="py-20 lg:py-32 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'তামকীন ফাউন্ডেশন' : 'Tamkeen Foundation'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold gradient-text leading-tight mb-6">
            {lang === 'bn' 
              ? 'তামকীন ফাউন্ডেশন - শিক্ষার আলো ছড়িয়ে দেওয়া'
              : 'Tamkeen Foundation - Spreading the Light of Education'}
          </h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {lang === 'bn' 
              ? 'মাদরাসাতুত তামকীনের মূল প্রাণশক্তি। একটি অলাভজনক প্রতিষ্ঠান যা ইসলামি শিক্ষার উন্নয়ন ও বিস্তারে কাজ করে।'
              : 'The driving force behind Madrasatut Tamkeen. A non-profit organization working for the development and expansion of Islamic education.'}
          </p>
        </div>

        {/* Foundation Description */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg mb-16 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bengali font-bold text-emerald-900 mb-4">
                {lang === 'bn' ? 'তামকীন ফাউন্ডেশন কার্যক্রম' : 'Tamkeen Foundation Activities'}
              </h3>
              <p className="text-stone-700 leading-relaxed mb-6">
                {lang === 'bn' 
                  ? 'তামকীন ফাউন্ডেশন একটি অলাভজনক প্রতিষ্ঠান যা শিক্ষার মাধ্যমে সমাজ পরিবর্তনে বিশ্বাসী। এই ফাউন্ডেশন মাদরাসাতুত তামকীনের মতো আরও শিক্ষা প্রতিষ্ঠানের মাধ্যমে ইসলামি শিক্ষা ও আধুনিক জ্ঞানের সমন্বয় ঘটায় এবং নতুন প্রজন্মকে সক্ষম করে তোলে।'
                  : 'Tamkeen Foundation is a non-profit organization that believes in transforming society through education. This foundation promotes the integration of Islamic learning and modern knowledge through educational institutions like Madrasatut Tamkeen, empowering a new generation.'}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {pillars.map((pillar, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[pillar.color]} flex items-center justify-center`}>
                      <pillar.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-emerald-900 mb-1">
                        {getTranslation(pillar.titleKey as string, lang)}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {getTranslation(pillar.descriptionKey as string, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Foundation image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-3xl transform rotate-2"></div>
              <PhotoPlaceholder lang={lang} className="relative h-[500px] w-full rounded-3xl shadow-xl" />
              
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-emerald-100">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-900">{lang === 'bn' ? 'অনুদানপ্রাপ্ত' : 'Recognized Organization'}</p>
                    <p className="text-xs text-stone-500">Non-profit Status</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-3xl p-8 lg:p-16 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-emerald-300/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <blockquote className="text-xl lg:text-2xl font-bengali font-medium text-white leading-relaxed mb-8">
              {lang === 'bn'
                ? '"তামকীন ফাউন্ডেশন আমাদের মিশনকে পরিপূর্ণ করতে সাহায্য করে। তাদের সহায়তা ছাড়া আমরা এই বড় শিক্ষা যাত্রা শুরু করতে পারতাম না।"'
                : '"Tamkeen Foundation helps us fulfill our mission. Without their support, we would not have been able to start this great educational journey."'}
            </blockquote>

            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">TF</span>
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">{lang === 'bn' ? 'তামকীন ফাউন্ডেশন পরিচালনা' : 'Tamkeen Foundation Board'}</p>
                <p className="text-emerald-200 text-sm">{lang === 'bn' ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Foundation */}
        <div className="mt-12 text-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <p className="text-stone-600 mb-4">
            {lang === 'bn' ? 'তামকীন ফাউন্ডেশন সম্পর্কে বিস্তারিত জানতে' : 'For more information about Tamkeen Foundation'}
          </p>
          <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-700 rounded-lg font-medium shadow-md hover:shadow-lg border border-emerald-200 transition-all transform hover:-translate-y-1">
            <span>{lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
