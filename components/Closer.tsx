import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Closer({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<section className="closer" aria-label={t("ختام","Closing")}>
    <div className="container">
      <p className="rv">{t(<>عندك فكرة؟ <em>خلّينا نطلّعها للناس.</em></>,<>Got an idea? <em>Let's get it out there.</em></>)}</p>
      <a className="button button-primary rv" href="mailto:abdalhadymahmoud9@gmail.com" style={{ "--d": ".15s" } as React.CSSProperties}>{t("ابعتلي رسالة","Message me")}</a>
    </div>
  </section>
    </>
  );
}
