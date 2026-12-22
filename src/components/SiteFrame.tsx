'use client';

import type { ReactNode } from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navigation from '@/components/Navigation';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';

export default function SiteFrame({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  return (
    <>
      <a href="#main-content" className="skip-link">{lang === 'bn' ? 'মূল কনটেন্টে যান' : 'Skip to content'}</a>
      <AnnouncementBar lang={lang} />
      <Navigation lang={lang} setLang={setLang} />
      {children}
      <Footer lang={lang} />
      <FloatingContact lang={lang} />
    </>
  );
}
