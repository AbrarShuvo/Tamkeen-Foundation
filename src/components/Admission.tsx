'use client';

import { Language, getTranslation } from '@/lib/translations';
import { ArrowRight, FileText, Calendar, Phone, MapPin } from 'lucide-react';

interface AdmissionProps {
  lang: Language;
}

export default function Admission({ lang }: AdmissionProps) {
  const steps = [
    { number: '০১', titleKey: 'admission.step1' },
    { number: '০২', titleKey: 'admission.step2' },
    { number: '০৩', titleKey: 'admission.step3' },
    { number: '০৪', titleKey: 'admission.step4' },
  ];

  const benefits = [
    { icon: FileText, textKey: 'admission.benefit1' },
    { icon: Calendar, textKey: 'admission.benefit2' },
    { icon: Phone, textKey: 'admission.benefit3' },
    { icon: MapPin, textKey: 'admission.benefit4' },
  ];

  return (
    <section id="admission" className="relative py-20 lg:py-32 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[60%] h-[60%] bg-emerald-400/10 rounded-full blur-3xl"></div>
        
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-emerald-500/30 rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-emerald-500/20 rounded-full animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <p className="text-sm font-semibold text-emerald-300 uppercase tracking-wider mb-3">
            {lang === 'bn' ? 'ভর্তি' : 'Admission'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bengali font-bold text-white leading-tight mb-6">
            {getTranslation('admission.headline', lang)}
          </h2>
          <p className="text-lg text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            {getTranslation('admission.subtitle', lang)}
          </p>
        </div>

        {/* Main Admission Content */}
        <div className="bg-white/10 backdrop-blur-xl rounded-[3rem] p-8 lg:p-12 shadow-2xl border border-white/20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Admission Steps */}
            <div className="space-y-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bengali font-bold text-white mb-8">
                {lang === 'bn' ? 'ভর্তি প্রক্রিয়া' : 'Admission Process'}
              </h3>

              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className="font-semibold text-white mb-1">
                      {getTranslation(step.titleKey as string, lang)}
                    </h4>
                    {/* Add detailed description placeholder */}
                    <p className="text-emerald-200 text-sm">
                      {lang === 'bn' 
                        ? `বিস্তারিত বিবেচনা করার জন্য যোগাযোগ করুন।` 
                        : 'Contact for detailed consideration.'}
                    </p>
                  </div>
                </div>
              ))}

              {/* Additional info */}
              <div className="pt-6 border-t border-white/20">
                <p className="text-emerald-200 mb-4">
                  {lang === 'bn' ? 'নতুন শিক্ষাবর্ষ ২০২৬-২০২৭' : 'New Academic Year 2026-27'}
                </p>
                <div className="flex flex-wrap gap-3">
                  {['বিকাশ', 'নগদ', 'রকেট'].map((method) => (
                    <span key={method} className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-emerald-50 font-medium border border-emerald-500/30">
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - CTA & Contact */}
            <div className="space-y-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl font-bengali font-bold text-white mb-8">
                {lang === 'bn' ? 'যোগাযোগ ও ভর্তি তথ্য' : 'Contact & Admission Info'}
              </h3>

              {/* CTA Cards */}
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white px-8 py-5 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center justify-center space-x-3">
                  <span>{getTranslation('admission.cta1', lang)}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="w-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-5 rounded-xl font-semibold border border-emerald-400/50 transform hover:-translate-y-1 transition-all">
                  {getTranslation('admission.cta2', lang)}
                </button>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-colors">
                    <div className="w-10 h-10 bg-emerald-600/50 rounded-lg flex items-center justify-center">
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-medium">
                      {getTranslation(benefit.textKey as string, lang)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Phone number */}
              <div className="pt-6 text-center">
                <p className="text-emerald-200 mb-2">{lang === 'bn' ? 'টল ফ্রি হেল্পলাইন' : 'Toll-Free Helpline'}</p>
                <a href="tel:01700000000" className="text-3xl font-bold text-white hover:text-emerald-200 transition-colors">
                  ০১৭০০-০০০০০০
                </a>
              </div>

              {/* Application Form CTA */}
              <div className="bg-gradient-to-br from-emerald-800/50 to-emerald-700/50 backdrop-blur-sm rounded-xl p-6 border border-emerald-400/30">
                <p className="text-white font-semibold mb-2">{lang === 'bn' ? 'অনলাইনে আবেদন করুন' : 'Apply Online'}</p>
                <button className="text-sm text-emerald-200 hover:text-white transition-colors flex items-center space-x-2">
                  <span>{lang === 'bn' ? 'ফর্ম দেখুন' : 'View Form'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-12 text-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <p className="text-emerald-200 max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn' 
              ? 'ভর্তি সংক্রান্ত বিস্তারিত তথ্যের জন্য শিক্ষা প্রশাসনের সাথে যোগাযোগ করুন। সকল বিষয়ে নির্দেশনা প্রদান করা হবে।'
              : 'For detailed admission information, contact the education administration. Guidance will be provided on all matters.'}
          </p>
        </div>
      </div>
    </section>
  );
}
