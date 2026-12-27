'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { translator, hrefFor, otherLang, type Lang } from '@/lib/i18n';

const LINKS: { href: string; ar: string; en: string | null }[] = [
  { href: '#about', ar: 'عنّي', en: 'About' },
  { href: '#skills', ar: 'المهارات', en: 'Skills' },
  { href: '#projects', ar: 'المشاريع', en: 'Projects' },
  { href: '#certificates', ar: 'الشهادات', en: 'Certificates' },
  { href: '#services', ar: 'خدماتي', en: 'Services' },
  { href: '/pricing', ar: 'الأسعار والباقات', en: null },
  { href: '#play', ar: 'العب ضدي', en: 'Play me' },
  { href: '#contact', ar: 'تواصل معي', en: 'Contact' },
];

export default function Nav({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const links = LINKS.filter((l) => l.en !== null || lang === 'ar');
  const label = (l: { ar: string; en: string | null }) => (l.en ? t(l.ar, l.en) : l.ar);
  const [open, setOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
  }, []);

  const firstRun = useRef(true);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) menuRef.current?.querySelector('a')?.focus();
    else if (!firstRun.current) buttonRef.current?.focus({ preventScroll: true });
    firstRun.current = false;
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#F6F4F1' : '#08080A');
    try {
      localStorage.setItem('mslm-theme', next);
    } catch {}
    setIsLight(next === 'light');
  };

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <>
      <nav className="site-nav" aria-label={t('القائمة الرئيسية', 'Main menu')}>
        <div className="container nav-inner">
          <a className="brand" href="#top" lang="en" dir="ltr" aria-label="Abdalhady Mahmoud">
            <picture className="wmp wm-dark">
              <source media="(prefers-reduced-motion: reduce)" srcSet="/brand/wordmark-static-cream-accent.svg" />
              <img className="wm wm-dark" src="/brand/wordmark-animated-dark.svg" width={170} height={43} alt="abdalhady" decoding="async" />
            </picture>
            <picture className="wmp wm-light">
              <source media="(prefers-reduced-motion: reduce)" srcSet="/brand/wordmark-static-black-accent.svg" />
              <img className="wm wm-light" src="/brand/wordmark-animated-light.svg" width={170} height={43} alt="abdalhady" decoding="async" />
            </picture>
          </a>
          <div className="nav-actions">
            <Link
              className="lang-btn"
              href={hrefFor(lang)}
              hrefLang={otherLang(lang)}
              lang={otherLang(lang)}
              aria-label={t('EN — Switch to English', 'AR — التبديل إلى العربية')}
            >
              {t('EN', 'AR')}
            </Link>
            <div className="nav-links">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {label(l)}
                </a>
              ))}
            </div>
            <button
              className="theme-toggle"
              id="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={
                isLight
                  ? t('التبديل إلى الوضع الليلي', 'Switch to dark mode')
                  : t('التبديل إلى الوضع النهاري', 'Switch to light mode')
              }
              aria-pressed={isLight}
              title={t('تبديل الوضع الليلي والنهاري', 'Toggle dark and light mode')}
            >
              <svg className="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.1" />
                <path d="M12 2.6v2.1M12 19.3v2.1M4.35 4.35l1.5 1.5M18.15 18.15l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.35 19.65l1.5-1.5M18.15 5.85l1.5-1.5" />
              </svg>
              <svg className="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.6 14.7A8.6 8.6 0 0 1 9.3 3.4a8.7 8.7 0 1 0 11.3 11.3z" />
              </svg>
            </button>
            <button
              ref={buttonRef}
              className="menu-btn"
              type="button"
              aria-label={t('فتح القائمة', 'Open menu')}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div
        id="menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('القائمة', 'Menu')}
        className={open ? 'open' : undefined}
      >
        <button className="menu-x" type="button" aria-label={t('إغلاق القائمة', 'Close menu')} onClick={() => setOpen(false)}>
          ×
        </button>
        <ol>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  if (l.href.startsWith('/')) return;
                  e.preventDefault();
                  go(l.href);
                }}
              >
                {label(l)}
              </a>
            </li>
          ))}
        </ol>
        <div className="menu-foot">ABDALHADY MAHMOUD · abdalhady.vercel.app</div>
      </div>
    </>
  );
}
