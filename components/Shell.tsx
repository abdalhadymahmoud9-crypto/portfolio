import type { ReactNode } from 'react';
import Intro from '@/components/Intro';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ToTop from '@/components/ToTop';
import SiteEffects from '@/components/SiteEffects';
import { translator, type Lang } from '@/lib/i18n';

export default function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = translator(lang);
  return (
    <>
      <Intro lang={lang} />
      <div className="fx" aria-hidden="true">
        <i className="fx-noise" />
        <i className="fx-grid" />
        <i className="fx-orb o1" />
        <i className="fx-orb o2" />
        <i className="fx-stars" />
        <i className="fx-vig" />
      </div>
      <a className="skip" href="#about">
        {t('تخطي إلى المحتوى', 'Skip to content')}
      </a>
      <Nav lang={lang} />
      {children}
      <Footer lang={lang} />
      <ToTop lang={lang} />
      <SiteEffects />
    </>
  );
}
