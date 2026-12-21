import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { fontClass } from '@/lib/fonts';
import { THEME_SCRIPT } from '@/lib/themeScript';
import { SITE, NAME_VARIANTS } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title.ar,
  description: SITE.description.ar,
  applicationName: 'abdalhady',
  authors: [{ name: SITE.fullName.ar, url: SITE.url }],
  creator: SITE.fullName.en,
  publisher: SITE.fullName.ar,
  category: 'technology',
  keywords: [
    ...NAME_VARIANTS,
    'مطور واجهات أمامية',
    'مطور ويب',
    'عبد الهادي محمود خفاجي',
    'front-end developer',
    'frontend developer Egypt',
    'Next.js developer',
    'React developer',
    'TypeScript',
    'portfolio',
    'البحرية',
    'أبو حمص',
  ],
  alternates: {
    canonical: '/',
    languages: { ar: '/', en: '/en', 'x-default': '/' },
  },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'abdalhady',
    title: SITE.title.ar,
    description: SITE.description.ar,
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: SITE.title.ar,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title.ar,
    description: SITE.description.ar,
    images: [SITE.ogImage],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon-180.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#08080A' },
    { media: '(prefers-color-scheme: light)', color: '#F6F4F1' },
  ],
  colorScheme: 'dark light',
};

export default function ArRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className={fontClass}>{children}</body>
    </html>
  );
}
