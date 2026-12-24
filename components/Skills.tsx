import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Skills({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<section className="section" id="skills">
      <div className="container">
        <div className="sec-head"><p className="eyebrow">{t("ما أستخدمه","What I use")}</p>
        <h2 className="section-heading">{t("المهارات","Skills")}</h2>
        <p className="section-lead">{t("تقنيات وأدوات أستكشفها وأستخدمها في رحلتي البرمجية.","Technologies and tools I use on my coding journey.")}</p></div>
        <div className="card-grid">
          <article className="card">
            <h3>{t("تطوير الويب","Web development")}</h3>
            <div className="badges" lang="en" dir="ltr">
              <span className="badge">HTML</span>
              <span className="badge">CSS</span>
              <span className="badge">JavaScript · TOFAS L1–L3</span>
              <span className="badge">Git · GitHub</span>
              <span className="badge">Flutter</span>
              <span className="badge">Responsive UI</span>
              <span className="badge">Arabic RTL / English LTR</span>
              <span className="badge">Stockfish in the browser</span>
              <span className="badge">Chess</span>
              <span className="badge">Arabic · C1</span>
              <span className="badge">English · C1</span>
            </div>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
