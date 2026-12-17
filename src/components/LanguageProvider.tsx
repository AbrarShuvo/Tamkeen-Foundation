'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import type { Language } from '@/lib/translations';

type LanguageContextValue = { lang: Language; setLang: (language: Language) => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('tamkeen-language-change', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('tamkeen-language-change', onChange);
  };
}

function getLanguageSnapshot(): Language {
  return localStorage.getItem('tamkeen-language') === 'en' ? 'en' : 'bn';
}

function getServerLanguageSnapshot(): Language {
  return 'bn';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getLanguageSnapshot, getServerLanguageSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((language: Language) => {
    localStorage.setItem('tamkeen-language', language);
    document.documentElement.lang = language;
    window.dispatchEvent(new Event('tamkeen-language-change'));
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used within LanguageProvider');
  return value;
}
