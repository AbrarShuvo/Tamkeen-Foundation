'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from '@/components/brand/Logo';
import type { Language } from '@/lib/translations';
import { navItems, pick } from '@/lib/brand-content';

type NavigationProps = { lang: Language; setLang: (lang: Language) => void };

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

function LanguageSwitch({ lang, setLang, className = '' }: NavigationProps & { className?: string }) {
  return (
    <div role="group" aria-label={lang === 'bn' ? 'ভাষা' : 'Language'} className={`inline-flex rounded-full border border-line bg-white p-0.5 ${className}`}>
      {(['bn', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-9 min-w-10 rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald ${lang === code ? 'bg-mint text-deep' : 'text-muted hover:text-deep'}`}
        >
          {code === 'bn' ? 'বাং' : 'EN'}
        </button>
      ))}
    </div>
  );
}

export default function Navigation({ lang, setLang }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cta = lang === 'bn' ? 'ভর্তি তথ্য' : 'Admission info';

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  return (
    <header ref={navRef} className="sticky top-0 z-50 border-b border-line/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <nav aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Main menu'} className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:h-[88px] sm:px-6 lg:px-8">
        <Link href="/" onClick={() => setMenuOpen(false)} className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald" aria-label={lang === 'bn' ? 'তামকীন মডেল মাদরাসা — হোম' : 'Tamkeen Model Madrasa — home'}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex min-h-11 items-center text-[0.95rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald ${active ? 'font-semibold text-emerald' : 'text-ink hover:text-emerald'}`}
                >
                  {pick(item.label, lang)}
                  {active ? <span aria-hidden="true" className="absolute inset-x-0 bottom-1.5 h-0.5 rounded-full bg-emerald" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch lang={lang} setLang={setLang} className="hidden sm:inline-flex" />
          <Link href="/admission" className="hidden min-h-12 items-center gap-2 rounded-full bg-emerald px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald active:scale-[0.97] md:inline-flex">
            {cta}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald xl:hidden"
          >
            <span className="sr-only">{menuOpen ? (lang === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu') : (lang === 'bn' ? 'মেনু খুলুন' : 'Open menu')}</span>
            {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div id="site-menu" hidden={!menuOpen} className="border-t border-line bg-white xl:hidden">
        <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-12 items-center rounded-xl px-4 text-base focus-visible:outline-2 focus-visible:outline-emerald ${active ? 'bg-mint font-semibold text-deep' : 'text-ink hover:bg-ivory'}`}
                >
                  {pick(item.label, lang)}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pb-5 sm:px-6">
          <LanguageSwitch lang={lang} setLang={setLang} />
          <Link href="/admission" onClick={() => setMenuOpen(false)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald px-6 font-semibold text-white">
            {cta}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
