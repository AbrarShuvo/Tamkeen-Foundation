'use client';

import { Language, getTranslation } from '@/lib/translations';
import { BookOpen, Lightbulb, Target, Heart, Star, Users } from 'lucide-react';

interface AboutProps {
  lang: Language;
}

const pillars = [
  {
    icon: BookOpen,
    titleKey: 'pillars.pillar1Title',
    descriptionKey: 'pillars.pillar1Title',
    color: 'emerald',
  },
  {
    icon: Lightbulb,
    titleKey: 'pillars.pillar2Title',
    descriptionKey: 'pillars.pillar2Title',
    color: 'amber',
  },
  {
    icon: Target,
    titleKey: 'pillars.pillar3Title',
    descriptionKey: 'pillars.pillar3Title',
    color: 'blue',
  },
  {
    icon: Heart,
    titleKey: 'pillars.pillar4Title',
    descriptionKey: 'pillars.pillar4Title',
    color: 'rose',
  },
  {
    icon: Star,
    titleKey: 'pillars.pillar5Title',
    descriptionKey: 'pillars.pillar5Title',
    color: 'yellow',
  },
  {
    icon: Users,
    titleKey: 'pillars.pillar6Title',
    descriptionKey: 'pillars.pillar6Title',
    color: 'purple',
  },
];

const colorClasses: Record<string, string> = {
  emerald: 'from-emerald-500 to-emerald-700',
  amber: 'from-amber-500 to-amber-700',
  blue: 'from-blue-500 to-blue-700',
  rose: 'from-rose-500 to-rose-700',
  yellow: 'from-yellow-500 to-yellow-700',
  purple: 'from-purple-500 to-purple-700',
};

export default function About({ lang }: AboutProps) {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            {getTranslation('about.title', lang)}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold gradient-text leading-tight mb-6">
            {getTranslation('hero.headline', lang)}
          </h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {getTranslation('about.description', lang)}
          </p>
        </div>

        {/* Vision & Mission Split */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {/* Vision */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-3xl p-8 lg:p-10 border border-emerald-200 shadow-lg animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Lightbulb className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bengali font-bold text-emerald-900 mb-4">
              {getTranslation('about.visionTitle', lang)}
            </h3>
            <p className="text-stone-700 leading-relaxed">
              {getTranslation('about.visionDescription', lang)}
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 lg:p-10 border border-amber-200 shadow-lg animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bengali font-bold text-emerald-900 mb-4">
              {getTranslation('about.missionTitle', lang)}
            </h3>
            <p className="text-stone-700 leading-relaxed">
              {getTranslation('about.missionDescription', lang)}
            </p>
          </div>
        </div>

        {/* Core Pillars Grid */}
        <div className="bg-gradient-to-br from-stone-50 to-emerald-50 rounded-[3rem] p-8 lg:p-16 border border-stone-200 shadow-xl">
          <div className="text-center mb-12 animate-fadeInUp">
            <h3 className="text-2xl sm:text-3xl font-bengali font-bold text-emerald-900 mb-4">
              {getTranslation('pillars.title', lang)}
            </h3>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              {getTranslation('pillars.subtitle', lang)}
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[pillar.color]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <pillar.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bengali font-semibold text-emerald-900 mb-2">
                  {getTranslation(pillar.titleKey, lang)}
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {getTranslation(pillar.descriptionKey, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-16 flex justify-center">
          <div className="flex space-x-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
