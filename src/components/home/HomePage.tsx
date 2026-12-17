'use client';

import { useLanguage } from '@/components/LanguageProvider';
import Additions from '@/components/home/Additions';
import AtAGlance from '@/components/home/AtAGlance';
import Branches from '@/components/home/Branches';
import Departments from '@/components/home/Departments';
import HomeHero from '@/components/home/HomeHero';
import NoticeAdmission from '@/components/home/NoticeAdmission';
import PhotoGallery from '@/components/home/PhotoGallery';
import ValuesSection from '@/components/home/ValuesSection';
import VerseBlock from '@/components/home/VerseBlock';

export default function HomePage() {
  const { lang } = useLanguage();
  return (
    <main id="main-content">
      <HomeHero lang={lang} />
      <AtAGlance lang={lang} />
      <ValuesSection lang={lang} />
      <VerseBlock lang={lang} />
      <Departments lang={lang} />
      <Additions lang={lang} />
      <PhotoGallery lang={lang} />
      <Branches lang={lang} />
      <NoticeAdmission lang={lang} />
    </main>
  );
}
