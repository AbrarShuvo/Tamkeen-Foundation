'use client';

import { Language, getTranslation } from '@/lib/translations';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';

interface NewsProps {
  lang: Language;
}

const newsItems = [
  {
    titleKey: 'news.news1',
    date: '২৪ নভেম্বর ২০২৬',
    time: '১০:০০ AM',
    category: 'শিক্ষা কার্যক্রম',
  },
  {
    titleKey: 'news.news2',
    date: '২০ নভেম্বর ২০২৬',
    time: '০২:৩০ PM',
    category: 'সংবাদ',
  },
  {
    titleKey: 'news.news3',
    date: '১৫ নভেম্বর ২০২৬',
    time: '০৯:০০ AM',
    category: 'ভর্তি',
  },
];

export default function News({ lang }: NewsProps) {
  return (
    <section id="news" className="py-20 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'সংবাদ ও কার্যক্রম' : 'News & Activities'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold gradient-text leading-tight mb-6">
            {getTranslation('news.title', lang)}
          </h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {lang === 'bn' 
              ? 'প্রতিষ্ঠান থেকে সাম্প্রতিক আপডেট ও কার্যক্রমের খবর।'
              : 'Recent updates and activities from the institution.'}
          </p>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <article
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 animate-fadeInUp border border-stone-100"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <PhotoPlaceholder lang={lang} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-emerald-700 text-white text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>

                {/* Date & Time */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-4 text-white/90 text-sm">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bengali font-bold text-stone-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {getTranslation(item.titleKey, lang)}
                </h3>

                <div className="flex items-center space-x-4 text-sm text-stone-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{item.time}</span>
                  </div>
                </div>

                <p className="text-stone-600 leading-relaxed mb-5 line-clamp-3">
                  {lang === 'bn'
                    ? 'এই বিষয়টি আমাদের শিক্ষা প্রতিষ্ঠানের সামগ্রিক উন্নয়নে গুরুত্বপূর্ণ ভূমিকা পালন করছে। বিস্তারিত জানতে নিচের লিংকে ক্লিক করুন।'
                    : 'This topic plays an important role in the overall development of our educational institution. Click on the link below to learn more.'}
                </p>

                <button className="flex items-center space-x-2 text-emerald-700 font-semibold group-hover:text-emerald-900 transition-colors">
                  <span>{getTranslation('news.readMore', lang)}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-50 to-transparent rounded-tr-[3rem] opacity-50"></div>
            </article>
          ))}
        </div>

        {/* See all button */}
        <div className="mt-12 text-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <button className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-emerald-700 rounded-xl font-semibold shadow-md hover:shadow-lg border border-emerald-200 transform hover:-translate-y-1 transition-all">
            <span>{getTranslation('news.seeAll', lang)}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Newsletter */}
        <div className="mt-16 bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-3xl p-8 lg:p-12 animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bengali font-bold text-white mb-4">
              {lang === 'bn' ? 'আমাদের সাথে যুক্ত থাকুন' : 'Stay Connected with Us'}
            </h3>
            <p className="text-emerald-100 mb-8">
              {lang === 'bn' 
                ? 'সবশেষ আপডেট ও কার্যক্রমের জন্য সাবস্ক্রাইব করুন। আমরা আমাদের বার্তাভাগ করে দিই।'
                : 'Subscribe for latest updates and activities. We share our communications regularly.'}
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={lang === 'bn' ? 'আপনার ইমেইল এখানে লিখুন' : 'Enter your email'}
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-emerald-500/30 text-white placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button className="px-6 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all transform hover:-translate-y-1">
                {lang === 'bn' ? 'সাবস্ক্রাইব' : 'Subscribe'}
              </button>
            </form>

            <p className="text-xs text-emerald-300 mt-4">
              {lang === 'bn' 
                ? 'আপনার ইমেইল ঐতিহ্যবাহীভাবে ব্যবহার করা হবে। কোনো স্প্যাম নেই।'
                : 'Your email will be handled respectfully. No spam, ever.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
