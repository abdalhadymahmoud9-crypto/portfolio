export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://abdalhady.vercel.app').replace(/\/$/, '');

export const SITE = {
  url: SITE_URL,
  name: {
    ar: 'عبد الهادي محمود',
    en: 'Abdalhady Mahmoud',
  },
  fullName: {
    ar: 'عبد الهادي محمود خفاجي',
    en: 'Abdalhady Mahmoud Khafaga',
  },
  title: {
    ar: 'عبد الهادي محمود | مطور واجهات أمامية',
    en: 'Abdalhady Mahmoud | Front-End Developer',
  },
  description: {
    ar: 'عبد الهادي محمود، مطوّر واجهات أمامية وطالب بكالوريا. أبني تطبيقات ويب بسيطة وواضحة وسريعة، وأشارك هنا مشاريعي وشهاداتي.',
    en: 'Abdalhady Mahmoud, front-end web developer and Baccalaureate student. I build simple, clear, fast web apps, and share my projects and certificates here.',
  },
  email: 'abdalhadymahmoud9@gmail.com',
  phone: '+201099058532',
  github: 'https://github.com/abdalhadymahmoud9-crypto',
  locale: { ar: 'ar_EG', en: 'en_US' },
  ogImage: '/img/og-1200x630.jpg',
} as const;

/** Name variants search engines should associate with this person. */
export const NAME_VARIANTS = [
  'عبد الهادي محمود',
  'عبدالهادي محمود',
  'عبد الهادي محمود خفاجي',
  'عبدالهادي خفاجي',
  'Abdalhady Mahmoud',
  'Abdalhady Khafaga',
  'Abdalhady Mahmoud Khafaga',
];

export const KNOWS_ABOUT = [
  'Frontend development',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'HTML',
  'CSS',
  'Web applications',
  'Arabic RTL interfaces',
  'Python',
];
