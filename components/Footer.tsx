import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Footer({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<footer className="site-footer">
    <div className="container footer-inner">
      <span>{t("عبد الهادي محمود خفاجي","Abdalhady Mahmoud Khafaga")}</span>
    </div>
  </footer>
    </>
  );
}
