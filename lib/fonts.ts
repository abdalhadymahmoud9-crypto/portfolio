import { Space_Grotesk, Noto_Kufi_Arabic } from 'next/font/google';

/** Display face for Latin headings (same family the site already used). */
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

/** Display face for Arabic headings. */
export const notoKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['600', '800'],
  variable: '--font-kufi',
  display: 'swap',
});

export const fontClass = `${spaceGrotesk.variable} ${notoKufi.variable}`;
