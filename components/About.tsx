import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function About({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<section className="section" id="about">
      <div className="container">
        <div className="sec-head"><figure className="sec-face sec-face--a"><picture><source type="image/webp" srcSet="/img/portrait-480.webp 480w, /img/portrait-800.webp 800w" sizes="(min-width:1000px) 168px, 96px" /><img src="/img/portrait-480.jpg" srcSet="/img/portrait-480.jpg 480w, /img/portrait-800.jpg 800w" sizes="(min-width:1000px) 168px, 96px" width="480" height="715" alt={t("عبدالهادي محمود","Abdalhady Mahmoud")} loading="lazy" decoding="async" /></picture></figure><p className="eyebrow">{t("نبذة شخصية","About")}</p>
        <h2 className="section-heading">{t("عنّي","About")}</h2>
        <p className="section-lead">{t("أحب أن أحوّل الفضول والأفكار إلى تجارب عملية.","I like turning curiosity and ideas into working things.")}</p></div>
        <div className="about-layout">
          <article className="panel">
            <p className="id-line" lang="en" dir="ltr"><b>Abdalhady Mahmoud Khafaga</b> · <span lang="ar">{t("عبد الهادي محمود خفاجي","Abdalhady Mahmoud Khafagy")}</span></p>
            <p className="status-line">{t("طالب في تانية بكالوريا مصرية (دفعة 2026/2027) ومطوّر واجهات أمامية.","Second-year Egyptian Baccalaureate student (class of 2026/2027) and frontend developer.")}</p>
            <p>{t("أنا مطور ومبرمج ويب شغوف بالتكنولوجيا، وتطوير التطبيقات، والأمن السيبراني. أهتم بكتابة الكود النظيف، بناء واجهات مستخدم تفاعلية، واستكشاف الأدوات التقنية الحديثة. أؤمن بالتطوير المستمر وبناء مشاريع حقيقية تحل المشكلات.","I am a web developer who loves technology, app development and cybersecurity. I care about clean code, interactive interfaces and exploring modern tools. I believe in building real projects that solve real problems.")}</p>
          </article>
          <article className="panel">
            <h3>{t("اهتماماتي","My interests")}</h3>
            <ul className="interest-list">
              <li>{t("تطوير وتصميم مواقع الويب وتجربة التقنيات الجديدة.","Building and designing websites, trying new tech.")}</li>
              <li>{t("استكشاف أدوات الذكاء الاصطناعي وتطبيقاتها.","Exploring AI tools and what they can do.")}</li>
              <li>{t("شبكات الكمبيوتر والأمن السيبراني.","Computer networks and cybersecurity.")}</li>
              <li>{t("الشطرنج (تصنيف 2000 ELO) ومكعب روبيك وحل الألغاز.","Chess (rated about 2000 ELO), Rubik's cube and puzzles.")}</li>
              <li>{t("الطبخ، وتجويد القرآن الكريم.","Cooking and Quran recitation (tajweed).")}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
