import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Hero({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<header className="hero" id="top">
    <div className="container hero-content">
      <p className="eyebrow">{t("مرحبًا بك","Welcome")}</p>
      <h1>{t(<>أنا <span>عبد الهادي محمود</span></>,<>I'm <span>Abdalhady Mahmoud</span></>)}</h1>
      <p className="hero-role">{t("ببني أدوات تساعدني أتعلّم، أركّز، وأعيش بقصد","I build tools that help me learn, focus and live with intent")}</p>
      <p className="hero-description">{t(<>مطور واجهات أمامية <span dir="ltr" style={{ unicodeBidi: "isolate", whiteSpace: "nowrap" }}>(Frontend&nbsp;Web&nbsp;Developer)</span> وطالب بكالوريا. أبني تطبيقات ويب بسيطة وواضحة وسريعة التجاوب.</>,"Student and frontend web developer. I build simple, clear, fast web apps.")}</p>
      <ul className="threads" aria-label={t("محاور المشاريع","Project themes")}><li className="t-learn"><a href="#projects">{t("أتعلّم","Learn")}</a></li><li className="t-focus"><a href="#projects">{t("أركّز","Focus")}</a></li><li className="t-intent"><a href="#projects">{t("أعيش بقصد","Live with intent")}</a></li></ul>
      <div className="button-row">
        <a className="button button-primary" href="#projects">{t("شاهد المشاريع","View projects")}</a>
        <a className="button button-secondary" href="#contact">{t("تواصل معي","Contact me")}</a>
        <a className="button button-secondary button-cv" href={t("/abdalhady-khafaga-cv-ar.pdf","/abdalhady-khafaga-cv.pdf")} download>{t("تحميل السيرة","Download CV")}</a>
      </div>
      <div className="stats" aria-label={t("ملخص","Summary")}><div className="stat"><b>14</b><span>{t("مشروع (منهم ٣ قيد التطوير)","projects (3 in development)")}</span></div><div className="stat"><b>10</b><span>{t("مشاريع منشورة","published projects")}</span></div></div><figure className="hero-photo"><picture><source type="image/webp" srcSet="/img/portrait-480.webp 480w, /img/portrait-800.webp 800w" sizes="(min-width:1000px) 340px, 78vw" /><img src="/img/portrait-480.jpg" srcSet="/img/portrait-480.jpg 480w, /img/portrait-800.jpg 800w" sizes="(min-width:1000px) 340px, 78vw" width="480" height="715" alt="Abdalhady Mahmoud" decoding="async" /></picture></figure>
    </div>
  </header>
    </>
  );
}
