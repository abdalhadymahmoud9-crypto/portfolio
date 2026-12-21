import type { ReactNode } from 'react';

export type Lang = 'ar' | 'en';

export interface Translator {
  (ar: string, en: string): string;
  (ar: ReactNode, en: ReactNode): ReactNode;
}

/** Pick the string for the current route language. */
export function translator(lang: Lang): Translator {
  return ((ar: ReactNode, en: ReactNode) => (lang === 'ar' ? ar : en)) as Translator;
}

export const dirFor = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
export const otherLang = (lang: Lang): Lang => (lang === 'ar' ? 'en' : 'ar');
export const hrefFor = (lang: Lang) => (lang === 'ar' ? '/en' : '/');
