'use client';

import { Language, getTranslation } from '@/lib/translations';
import { BookOpen, Dumbbell, Music, Users, Award, HandHeart } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface StudentLifeProps {
  lang: Language;
}

const activities = [
  {
    icon: BookOpen,
    titleKey: 'pillars.pillar1Title',
    description: 'স্বাধীন ও সুনির্দিষ্ট কুরআন পাঠ ও হিফজের মাধ্যমে শিক্ষার্থীদের কুরআন শিক্ষায় দক্ষ করে তোলা হয়। ব্যক্তিগত ও গ্রুপভাবে শিক্ষার সুযোগ রয়েছে।',
  },
  {
    icon: Dumbbell,
    titleKey: 'campuses.viewCampus',
    description: 'শারীরিক ও মানসিক সুস্থতার জন্য নিয়মিত ক্রীড়া কার্যক্রম। ফুটবল, ক্রিকেট, ক্যার্যাটিস্টিকসহ বিভিন্ন খেলাধুলার ব্যবস্থা। সাপ্তাহিক খেলার আসর অনুষ্ঠিত হয়।',
  },
  {
    icon: Music,
    titleKey: 'pillars.pillar5Title',
    description: 'সাংস্কৃতিক ও কলা বিষয়ক অনুষ্ঠানের মাধ্যমে শিক্ষার্থীদের সৃজনশীল দক্ষতা বিকাশ। কুইজ প্রতিযোগিতা, কবিতা আবৃত্তি, ইসলামী গান ও নাটকের ব্যবস্থা।',
  },
  {
    icon: Users,
    titleKey: 'campuses.campuses',
    description: 'বন্ধুত্বপূর্ণ পরিবেশ ও গ্রুপ আলোচনার মাধ্যমে শিক্ষার্থীরা সহ-অভ্যাসে অংশ নেয়। বিভিন্ন প্রকল্প কাজ এবং প্যানেল ডিসকাশন তাদের দলের সাথে যুক্ত রাখে।',
  },
  {
    icon: Award,
    titleKey: 'programs.program3Title',
    description: 'শিক্ষকগণ শিক্ষার্থীদের পৃষ্ঠপোষকতা ও নির্দেশনা প্রদান করেন। আন্তরিক যত্নে শিক্ষার্থীরা তাদের সর্বোচ্চ সম্ভাবনা বিকাশ করতে পারেন।',
  },
  {
    icon: HandHeart,
    titleKey: 'pillars.pillar4Title',
    description: 'মানুষের সেবা ও সামাজিক দায়িত্ববোধ গড়ে তোলার উদ্দেশ্যে নিয়মিত সামাজিক কার্যক্রমে অংশগ্রহণ। এটি শিক্ষার্থীদের চরিত্রগত পরিপক্কতা বাড়ায়।',
  },
];

export default function StudentLife({ lang }: StudentLifeProps) {
  return (
    <section id="studentlife" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'শিক্ষার্থী জীবন' : 'Student Life'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold gradient-text leading-tight mb-6">
            {getTranslation('studentLife.title', lang)}
          </h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {getTranslation('studentLife.subtitle', lang)}
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <PhotoPlaceholder lang={lang} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/40 to-transparent"></div>
                
                {/* Icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <activity.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-bengali font-bold text-white leading-tight mb-1">
                    {getTranslation(activity.titleKey, lang)}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div className="p-5 bg-gradient-to-br from-emerald-50 to-white">
                <p className="text-stone-700 leading-relaxed text-sm">
                  {getTranslation(activity.description as string, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial / Quote */}
        <div className="bg-gradient-to-br from-emerald-900 to-emerald-700 rounded-[3rem] p-8 lg:p-16 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
          <div className="max-w-4xl mx-auto text-center">
            {/* Quote icon */}
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-emerald-300/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <blockquote className="text-xl lg:text-2xl font-bengali font-medium text-white leading-relaxed mb-8">
              {lang === 'bn'
                ? '"মাদরাসাতুত তামকীনের শিক্ষা পরিবেশ আমাদের সন্তানকে শুধু পাঠ্যদক্ষই নয়, চরিত্রবান ও সামাজিকভাবে দায়িত্বশীল মানুষ হিসেবে গড়ে তোলায় সাহায্য করেছে। আমরা এটিকে একটি চমৎকার প্রতিষ্ঠান বলে বিশ্বাস করি।"'
                : '"The educational environment at Madrasatut Tamkeen has helped our child become not just academically competent but a well-mannered and socially responsible person. We believe this is an excellent institution."'}
            </blockquote>

            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">{lang === 'bn' ? 'একজন অভিভাবক' : 'A Parent'}</p>
                <p className="text-emerald-200 text-sm">{lang === 'bn' ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
