import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

const PACKAGES = [
  {
    name: 'متجر إلكتروني كامل',
    price: '١٥٠٠٠ ج',
    desc: 'متجر بيبيع ويستقبل طلبات لوحده، وأنت بتديره من موبايلك.',
  },
  {
    name: 'بوت تيليجرام',
    price: '٤٠٠٠ ج',
    desc: 'بوت بيرد على عملائك بدالك، وبيبعتلك كل أوردر أول ما ينزل.',
  },
  {
    name: 'منيو / صفحة طلبات',
    price: '٥٠٠٠ ج',
    desc: 'منيو على الموبايل، العميل يطلب منه على طول من غير تطبيق.',
  },
  {
    name: 'صفحة تعريفية / لاندنج',
    price: '٦٠٠٠ ج',
    desc: 'صفحة واحدة نضيفة تعرّف بمشروعك وتخلي العميل يكلمك على طول.',
  },
];

export default function PricingTeaser({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow">{t('أسعار الباقات', 'Pricing')}</p>
          <h2 className="section-heading">{t('الأسعار والباقات', 'Pricing and packages')}</h2>
          <p className="section-lead">
            {t(
              'باقات وأسعار واضحة لمشاريع الويب، من غير مفاجآت. الدفع نص مقدم والنص عند التسليم.',
              'Clear packages and prices for web projects. Half up front, half on delivery.'
            )}
          </p>
        </div>
        <div className="card-grid">
          {PACKAGES.map((p) => (
            <article className="card service-card" key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <p
                className="package-price"
                dir="rtl"
                style={{
                  marginTop: 14,
                  color: 'var(--accent)',
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  lineHeight: 1.4,
                  whiteSpace: 'nowrap',
                }}
              >
                {p.price}
              </p>
            </article>
          ))}
        </div>
        <div className="button-row" style={{ marginTop: 26 }}>
          <a className="button button-primary" href="/pricing">
            {t('شوف الأسعار والباقات', 'See pricing and packages')}
          </a>
        </div>
      </div>
    </section>
  );
}
