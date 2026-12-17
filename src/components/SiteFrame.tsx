'use client';

import type { ReactNode } from 'react';
import { Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';

export default function SiteFrame({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  return (
    <>
      <a href="#main-content" className="skip-link">{lang === 'bn' ? 'মূল কনটেন্টে যান' : 'Skip to content'}</a>
      <Suspense fallback={<div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[76px] border-b border-stone-200/70 bg-[#faf9f6]/95 shadow-sm sm:h-20" />}>
        <Navigation lang={lang} setLang={setLang} />
      </Suspense>
      {children}
      <Footer lang={lang} />
    </>
  );
}
