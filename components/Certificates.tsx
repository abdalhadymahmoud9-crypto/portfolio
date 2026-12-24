'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CERTS } from '@/lib/certs';
import { translator, type Lang } from '@/lib/i18n';

const pad = (n: number) => `0${n}`.slice(-2);

export default function Certificates({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const [ci, setCi] = useState(0);
  const [anim, setAnim] = useState<'in' | 'out' | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const touchX = useRef<number | null>(null);
  const timer = useRef<number | null>(null);

  const cert = CERTS[ci];
  const total = CERTS.length;
  const frac = ((ci + 1) / total) * 100;
  const next = CERTS[(ci + 1) % total];

  const go = useCallback(
    (delta: number) => {
      if (total < 2) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const step = () => setCi((i) => (i + delta + total) % total);
      if (reduce) {
        step();
        return;
      }
      setAnim('out');
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        step();
        setAnim('in');
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setAnim(null)),
        );
      }, 240);
    },
    [total],
  );

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const onKey = (e: KeyboardEvent) => {
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(rtl ? 1 : -1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(rtl ? -1 : 1);
      }
    };
    host.addEventListener('keydown', onKey);
    return () => host.removeEventListener('keydown', onKey);
  }, [go]);

  const image = lang === 'en' && cert.imageEn ? cert.imageEn : cert.image;
  const href = cert.url ?? image;
  const title = lang === 'ar' ? cert.title : cert.titleEn;
  const issuer = lang === 'ar' ? cert.issuer : cert.issuerEn;
  const date = lang === 'ar' ? cert.date : cert.dateEn;
  const group = lang === 'ar' ? cert.group : cert.groupEn;

  return (
    <div
      className="cx"
      id="cert-cx"
      ref={hostRef}
      tabIndex={-1}
      style={{ '--frame': cert.frame } as React.CSSProperties}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="cx-left">
        <div className="cx-stage">
          <svg className="cx-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse className="cx-ring" cx="50" cy="50" rx="48" ry="45" pathLength="100" vectorEffect="non-scaling-stroke" />
            <ellipse
              className="cx-arc"
              cx="50"
              cy="50"
              rx="48"
              ry="45"
              pathLength="100"
              vectorEffect="non-scaling-stroke"
              style={{ strokeDasharray: `${frac} 100` }}
            />
          </svg>
          <div className="cx-chips">
            {cert.chips.map((chip) => {
              const a = ((chip.a || 90) * Math.PI) / 180;
              const X = 50 + 48 * Math.cos(a);
              const Y = 50 + 45 * Math.sin(a);
              return (
                <span
                  key={chip.label}
                  className={`cx-chip${chip.tuwaiq ? ' cx-tuwaiq' : ''}`}
                  style={{ left: `${X.toFixed(2)}%`, top: `${Y.toFixed(2)}%` }}
                >
                  {chip.tuwaiq ? (
                    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                      <path
                        d="M7 4l8.5 8L7 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <i style={chip.color ? { background: chip.color } : undefined} />
                  )}
                  <span>{chip.label}</span>
                </span>
              );
            })}
          </div>
          <figure className={`cx-fig${anim ? ` ${anim}` : ''}`}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <img src={image} alt={title} loading="lazy" decoding="async" />
            </a>
          </figure>
        </div>
        <div className="cx-bar">
          <span className="cx-num">
            <b>{pad(ci + 1)}</b>
            <i>/</i>
            <em>{pad(total)}</em>
          </span>
          <span className="cx-nav">
            <button className="cx-prev" type="button" aria-label={t('السابق', 'Previous')} onClick={() => go(-1)}>
              &#8249;
            </button>
            <button className="cx-nextb" type="button" aria-label={t('التالي', 'Next')} onClick={() => go(1)}>
              &#8250;
            </button>
          </span>
        </div>
      </div>
      <div className="cx-cap">
        <p className="cx-kick" style={{ display: group ? undefined : 'none' }}>
          {group}
        </p>
        <h3 className="cx-title">{title}</h3>
        <p className="cx-issuer">{issuer}</p>
        <p className="cx-date">{date}</p>
        {cert.url ? (
          <a className="cx-verify" href={cert.url} target="_blank" rel="noopener noreferrer">
            {t('التحقق من الشهادة', 'Verify certificate')}
          </a>
        ) : cert.code ? (
          <p className="cx-code">
            {t('رقم الشهادة: ', 'ID: ')}
            <span dir="ltr">{cert.code}</span>
          </p>
        ) : null}
        <div className="cx-line">
          <i style={{ width: `${frac}%` }} />
        </div>
        {total > 1 ? (
          <p className="cx-nextp">
            {t('التالي: ', 'Next: ')}
            {lang === 'ar' ? next.title : next.titleEn}
          </p>
        ) : null}
      </div>
    </div>
  );
}
