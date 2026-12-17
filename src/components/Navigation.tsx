'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Language, getTranslation } from '@/lib/translations';
import { Globe, Menu, X } from 'lucide-react';

interface NavigationProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

const navItems = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'education', href: '/programs' },
  { key: 'campuses', href: '/campuses' },
  { key: 'admission', href: '/admission' },
  { key: 'news', href: '/news' },
  { key: 'foundation', href: '/foundation' },
  { key: 'contact', href: '/contact' },
] as const;

export default function Navigation({ lang, setLang }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 16);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [menuOpen]);

  const renderLinks = () => navItems.map((item) => {
    const active = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.key}
        href={item.href}
        onClick={() => setMenuOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={`rounded-full px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${active ? 'bg-emerald-50 text-emerald-950' : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'}`}
      >
        {getTranslation(`nav.${item.key}`, lang)}
      </Link>
    );
  });

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-stone-200/70 transition-colors ${isScrolled || menuOpen ? 'bg-[#faf9f6]/95 shadow-sm backdrop-blur-xl' : 'bg-[#faf9f6]/90 backdrop-blur-md'}`}>
      <nav ref={navRef} aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation'} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-2 sm:h-20">
          <Link href="/" className="flex min-w-0 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 sm:gap-3" aria-label="Madrasatut Tamkeen home">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-950 font-arabic text-xs font-bold text-white shadow-sm sm:h-12 sm:w-12">تمكين</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-bengali text-sm font-bold text-emerald-950 min-[400px]:text-base sm:text-lg">মাদরাসাতুত তামকীন</span>
              <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.16em] text-stone-500 min-[420px]:block sm:text-[10px]">MADRASATUT TAMKEEN</span>
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 xl:flex">{renderLinks()}</div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:gap-2 sm:px-3"
              aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
            >
              <Globe aria-hidden="true" className="h-4 w-4" />
              <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
            </button>

            <Link href="/admission" className="hidden min-h-10 items-center justify-center rounded-full bg-emerald-950 px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:inline-flex sm:px-4 sm:text-sm">
              {getTranslation('nav.applyNow', lang)}
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-emerald-950 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 xl:hidden"
              aria-label={menuOpen ? (lang === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu') : (lang === 'bn' ? 'মেনু খুলুন' : 'Open menu')}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div id="site-menu" hidden={!menuOpen} className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-stone-200 py-3 xl:hidden">
          <div className="flex flex-col gap-1 pb-2">{renderLinks()}</div>
          <Link href="/admission" onClick={() => setMenuOpen(false)} className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-emerald-950 px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
            {getTranslation('nav.applyNow', lang)}
          </Link>
        </div>
      </nav>
    </header>
  );
}
