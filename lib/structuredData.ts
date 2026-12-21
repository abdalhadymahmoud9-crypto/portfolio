import { SITE, NAME_VARIANTS, KNOWS_ABOUT } from '@/lib/site';
import type { Lang } from '@/lib/i18n';

const PUBLISHED = [
  { name: 'Awwab', url: 'https://awwabapp.web.app', category: 'LifestyleApplication' },
  { name: 'MSLM OS', url: 'https://mslm-os.vercel.app/', category: 'DeveloperApplication' },
  { name: 'Sabil', url: 'https://abdalhady-sabil.vercel.app', category: 'EducationalApplication' },
  { name: 'Chess Studio', url: 'https://abdalhady-chess-studio.vercel.app/', category: 'GameApplication' },
  { name: 'Typing Trainer', url: 'https://abdalhady-typing-trainer.vercel.app/', category: 'EducationalApplication' },
  { name: 'Focus Desk', url: 'https://abdalhady-focus-desk.vercel.app/', category: 'ProductivityApplication' },
  { name: 'Daily Planner', url: 'https://abdalhady-planner.vercel.app/', category: 'ProductivityApplication' },
  { name: 'Ledger', url: 'https://abdalhady-ledger.vercel.app/', category: 'FinanceApplication' },
  { name: 'Pulse Analysis', url: 'https://abdalhady-pulse-analysis.vercel.app/', category: 'HealthApplication' },
  { name: 'Flashcards', url: 'https://abdalhady-flashcards.vercel.app/', category: 'EducationalApplication' },
  { name: 'Habit Tracker', url: 'https://abdalhady-habits.vercel.app/', category: 'ProductivityApplication' },
  { name: 'Waei Akhdar', url: 'https://wa3iakhdar.vercel.app', category: 'EducationalApplication' },
];

export function structuredData(lang: Lang) {
  const pageUrl = lang === 'ar' ? `${SITE.url}/` : `${SITE.url}/en`;

  const person = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.fullName[lang],
    alternateName: NAME_VARIANTS,
    url: SITE.url,
    image: `${SITE.url}/img/portrait-800.jpg`,
    email: `mailto:${SITE.email}`,
    jobTitle: lang === 'ar' ? 'مطوّر واجهات أمامية' : 'Front-End Developer',
    description: SITE.description[lang],
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: ['ar', 'en'],
    sameAs: [SITE.github, 'https://abdalhady.vercel.app'],
    nationality: { '@type': 'Country', name: 'EG' },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: lang === 'ar' ? SITE.fullName.ar : SITE.fullName.en,
    inLanguage: lang === 'ar' ? 'ar' : 'en',
    publisher: { '@id': `${SITE.url}/#person` },
  };

  const profile = {
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#profile`,
    url: pageUrl,
    name: SITE.title[lang],
    description: SITE.description[lang],
    inLanguage: lang === 'ar' ? 'ar' : 'en',
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: { '@id': `${SITE.url}/#person` },
    hasPart: {
      '@type': 'ItemList',
      name: lang === 'ar' ? 'مشاريع منشورة' : 'Published projects',
      numberOfItems: PUBLISHED.length,
      itemListElement: PUBLISHED.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'WebApplication',
          name: p.name,
          url: p.url,
          applicationCategory: p.category,
          operatingSystem: 'Web, Android',
          author: { '@id': `${SITE.url}/#person` },
        },
      })),
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, profile],
  };
}
