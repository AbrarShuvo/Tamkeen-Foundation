'use client';

import { useLanguage } from '@/components/LanguageProvider';
import Hero from '@/components/Hero';
import Pillars from '@/components/Pillars';
import CampusDirectory from '@/components/CampusDirectory';
import AdmissionCTA from '@/components/AdmissionCTA';
import VerifiedStats from '@/components/VerifiedStats';

export default function Home() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-stone-50">
      <main id="main-content">
        <Hero lang={lang} />
        <Pillars lang={lang} />
        <CampusDirectory lang={lang} />
        <AdmissionCTA lang={lang} />
        <VerifiedStats lang={lang} />
      </main>
    </div>
  );
}
