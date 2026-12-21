'use client';

import { useEffect, useRef } from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function ToTop({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const b = ref.current;
    if (!b) return;
    let tick = false;

    const toggle = () => b.classList.toggle('show', window.scrollY > 400);

    const clash = () => {
      const r = b.getBoundingClientRect();
      const m = 6;
      const els = document.querySelectorAll('a[href],button,input,textarea,select');
      for (let i = 0; i < els.length; i++) {
        const e = els[i];
        if (e === b) continue;
        const q = e.getBoundingClientRect();
        if (
          q.width &&
          q.bottom > 0 &&
          q.top < window.innerHeight &&
          !(q.right < r.left - m || q.left > r.right + m || q.bottom < r.top - m || q.top > r.bottom + m)
        ) {
          return true;
        }
      }
      return false;
    };

    const check = () => {
      tick = false;
      b.classList.toggle('hide', clash());
    };

    const onScroll = () => {
      toggle();
      if (!tick) {
        tick = true;
        requestAnimationFrame(check);
      }
    };
    const onClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', check);
    b.addEventListener('click', onClick);
    toggle();
    check();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', check);
      b.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <button ref={ref} className="to-top" id="to-top" type="button" aria-label={t('العودة إلى الأعلى', 'Back to top')}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 14 6-6 6 6" />
      </svg>
    </button>
  );
}
