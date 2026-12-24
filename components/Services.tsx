import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Services({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<section className="section" id="services">
      <div className="container">
        <div className="sec-head"><figure className="sec-face sec-face--e"><picture><source type="image/webp" srcSet="/img/portrait-480.webp 480w, /img/portrait-800.webp 800w" sizes="(min-width:1000px) 168px, 96px" /><img src="/img/portrait-480.jpg" srcSet="/img/portrait-480.jpg 480w, /img/portrait-800.jpg 800w" sizes="(min-width:1000px) 168px, 96px" width="480" height="715" alt={t("عبد الهادي محمود","Abdalhady Mahmoud")} loading="lazy" decoding="async" /></picture></figure><p className="eyebrow">{t("أقدر أساعدك إزاي؟","How I can help")}</p>
        <h2 className="section-heading">{t("خدماتي","Services")}</h2>
        <p className="section-lead">{t("بحوّل اللي محتاجه لحلول ويب واضحة وسهلة الاستخدام.","I turn your needs into clear, easy-to-use web solutions.")}</p></div>
        <div className="card-grid">
          <article className="card service-card">
            <h3>{t("تطوير الواجهات الأمامية","Frontend development")}</h3>
            <p>{t("صفحات وتطبيقات ويب سريعة وتشتغل كويس على كل الشاشات.","Responsive pages and web apps that work well on every screen.")}</p>
          </article>
          <article className="card service-card">
            <h3>{t("تصميم واجهات المستخدم","UI design")}</h3>
            <p>{t("ألوان وتخطيطات مريحة للعين وواضحة في الاستخدام.","Colour and layout choices for a comfortable, clear experience.")}</p>
          </article>
          <article className="card service-card">
            <h3>{t("تطوير البرمجيات والأفكار","Turning ideas into software")}</h3>
            <p>{t("بحوّل الفكرة لمشروع ويب شغّال ومنشور أونلاين.","Taking software ideas to finished, hosted web projects.")}</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
