import Certificates from '@/components/Certificates';
import { translator, type Lang } from '@/lib/i18n';

export default function CertsSection({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <section className="section" id="certificates">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow">{t('إنجازات', 'Achievements')}</p>
          <h2 className="section-heading">{t('الشهادات', 'Certificates')}</h2>
        </div>
        <Certificates lang={lang} />
      </div>
    </section>
  );
}
