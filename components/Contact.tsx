'use client';

import { useState } from 'react';
import { translator, type Lang } from '@/lib/i18n';

type StatusKey = 'empty' | 'bad' | 'sending' | null;

const MESSAGES: Record<Exclude<StatusKey, null>, { ar: string; en: string }> = {
  empty: {
    ar: 'من فضلك املأ الاسم والبريد الإلكتروني والرسالة.',
    en: 'Please fill in your name, email and message.',
  },
  bad: {
    ar: 'من فضلك أدخل بريدًا إلكترونيًا صحيحًا.',
    en: 'Please enter a valid email address.',
  },
  sending: {
    ar: 'جاري فتح برنامج البريد...',
    en: 'Opening your mail app...',
  },
};

const EMAIL = 'abdalhadymahmoud9@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const [status, setStatus] = useState<StatusKey>(null);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !message || !email) {
      setStatus('empty');
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setStatus('bad');
      return;
    }

    const subject = encodeURIComponent(
      lang === 'en' ? `Message from the site - ${name}` : `رسالة من الموقع - ${name}`,
    );
    const body = encodeURIComponent(
      lang === 'en'
        ? `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        : `الاسم: ${name}\nالبريد الإلكتروني: ${email}\n\nالرسالة:\n${message}`,
    );
    setStatus('sending');
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="sec-head">
          <figure className="sec-face sec-face--g">
            <picture>
              <source type="image/webp" srcSet="/img/portrait-480.webp 480w, /img/portrait-800.webp 800w" sizes="(min-width:1000px) 168px, 96px" />
              <img
                src="/img/portrait-480.jpg"
                srcSet="/img/portrait-480.jpg 480w, /img/portrait-800.jpg 800w"
                sizes="(min-width:1000px) 168px, 96px"
                width={480}
                height={715}
                alt={t('عبد الهادي محمود', 'Abdalhady Mahmoud')}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
          <p className="eyebrow">{t('خلّينا نتواصل', 'Let us talk')}</p>
          <h2 className="section-heading">{t('تعالى نشتغل مع بعض', 'Let us work together')}</h2>
          <p className="section-lead">{t('عندك فكرة أو مشروع؟ ابعتلي رسالة.', 'Got an idea or a project? Send me a message.')}</p>
        </div>
        <div className="contact-grid">
          <article className="panel">
            <form className="contact-form" id="contact-form" noValidate onSubmit={submit}>
              <div className="field">
                <label htmlFor="name">{t('الاسم', 'Name')}</label>
                <input id="name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="email">{t('البريد الإلكتروني', 'Email')}</label>
                <input id="email" name="email" type="email" dir="ltr" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="message">{t('الرسالة', 'Message')}</label>
                <textarea id="message" name="message" required />
              </div>
              <button className="button button-primary" type="submit">
                {t('إرسال', 'Send')}
              </button>
              <p id="status" role="status" aria-live="polite">
                {status ? t(MESSAGES[status].ar, MESSAGES[status].en) : null}
              </p>
              <p className="form-fallback">
                {t(
                  <>
                    لو برنامج البريد مفتحش عندك، ابعت على{' '}
                    <a href={`mailto:${EMAIL}`} dir="ltr">
                      {EMAIL}
                    </a>{' '}
                    أو كلّمني على واتساب.
                  </>,
                  <>
                    If your mail app does not open, write to{' '}
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or message me on WhatsApp.
                  </>,
                )}
              </p>
            </form>
          </article>
          <div className="contact-links" aria-label={t('وسائل التواصل المباشرة', 'Direct contact options')}>
            <article className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <strong>{t('البريد الإلكتروني', 'Email')}</strong>
                <span className="cc-hint">{t('راسلني مباشرة', 'Write to me directly')}</span>
                <a href={`mailto:${EMAIL}`} dir="ltr">
                  {EMAIL}
                </a>
              </div>
            </article>
            <article className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <path
                    transform="translate(6.6 6.6) scale(.45)"
                    strokeWidth="3.2"
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                  />
                </svg>
              </div>
              <div>
                <strong>{t('واتساب', 'WhatsApp')}</strong>
                <span className="cc-hint">{t('ابدأ محادثة', 'Start a chat')}</span>
                <a href="https://wa.me/201099058532" target="_blank" rel="noopener noreferrer" dir="ltr">
                  +201099058532
                </a>
              </div>
            </article>
            <article className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="24" height="24" fill="#fff">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </div>
              <div>
                <strong>GitHub</strong>
                <span className="cc-hint">{t('شاهد الكود والمشاريع', 'See code and projects')}</span>
                <a href="https://github.com/abdalhadymahmoud9-crypto" target="_blank" rel="noopener noreferrer" dir="ltr">
                  abdalhadymahmoud9-crypto
                </a>
              </div>
            </article>
            <article className="contact-card">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="#fff">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
                </svg>
              </div>
              <div>
                <strong>LinkedIn</strong>
                <span className="cc-hint">{t('تواصل معي', 'Connect with me')}</span>
                <a href="https://www.linkedin.com/in/abdalhady-khafaga" target="_blank" rel="noopener noreferrer" dir="ltr">
                  abdalhady-khafaga
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
