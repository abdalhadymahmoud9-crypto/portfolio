'use client';

import { useEffect } from 'react';

/**
 * The site's motion layer, ported from the original single-file build:
 * intro overlay, rotating roles, staged reveals, card glow, custom cursor
 * and smooth scrolling. Everything is progressive: without JS or with
 * reduced-motion the content is fully visible and static.
 */
export default function SiteEffects() {
  useEffect(() => {
    const d = document;
    const start = (fn: () => void) => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
      if (ric) ric(fn, { timeout: 1200 });
      else window.setTimeout(fn, 200);
    };
    const root = d.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const timers: number[] = [];
    const cleanups: Array<() => void> = [];

    /* intro overlay */
    const intro = d.getElementById('intro');
    const endIntro = () => {
      if (!intro || intro.className.indexOf('out') > -1) return;
      intro.classList.add('out');
      try {
        sessionStorage.setItem('intro-seen', '1');
      } catch {}
      timers.push(window.setTimeout(() => root.classList.remove('intro-on'), 650));
    };
    if (root.classList.contains('intro-on') && intro) {
      const iw = d.getElementById('intro-wm') as HTMLImageElement | null;
      let armed = false;
      const armIntro = () => {
        if (armed) return;
        armed = true;
        timers.push(window.setTimeout(endIntro, 1900));
      };
      if (iw && iw.complete && iw.naturalWidth) armIntro();
      else if (iw) {
        iw.addEventListener('load', armIntro);
        iw.addEventListener('error', endIntro);
      }
      timers.push(window.setTimeout(armIntro, 3000));
      timers.push(window.setTimeout(endIntro, 5000));
      intro.addEventListener('click', endIntro);
      intro.addEventListener('touchstart', endIntro, { passive: true });
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') endIntro();
      };
      d.addEventListener('keydown', onKey);
      cleanups.push(() => d.removeEventListener('keydown', onKey));
    }

    /* rotating roles under the hero heading */
    const hc = d.querySelector('.hero h1');
    if (hc && !d.querySelector('.roles')) {
      const isEn = root.lang === 'en';
      const roles = isEn ? ['Frontend Developer', 'Baccalaureate Student'] : ['مطوّر واجهات أمامية', 'طالب بكالوريا'];
      const p = d.createElement('p');
      p.className = 'roles';
      p.setAttribute('aria-hidden', 'true');
      p.innerHTML = roles
        .map(
          (text, i) =>
            `<span${i ? '' : ' class="on"'}${/[A-Za-z]/.test(text) ? ' dir="ltr"' : ''}>${text}</span>`,
        )
        .join('');
      hc.parentNode?.insertBefore(p, hc);
      if (!reduce) {
        let k = 0;
        const spans = p.children;
        const id = window.setInterval(() => {
          spans[k].classList.remove('on');
          k = (k + 1) % spans.length;
          spans[k].classList.add('on');
        }, 2300);
        cleanups.push(() => window.clearInterval(id));
      }
    }

    /* staged reveals */
    const reveals = () => {
    const sel =
      '.section-heading,.section-lead,.eyebrow,.panel,.card,.feat,.mini,.contact-card,.stat,.hero .button-row,.hero-description,.note,.more-title,.pg-board-box';
    const els = Array.from(d.querySelectorAll(sel));
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              (e.target as HTMLElement).classList.add('in');
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
      );
      els.concat(Array.from(d.querySelectorAll('.closer .rv'))).forEach((el) => {
        if (el.closest('.mini-grid') || el.closest('.card-grid') || el.closest('.feat-grid')) {
          const siblings = Array.from(el.parentNode?.children ?? []);
          (el as HTMLElement).style.setProperty('--d', `${(siblings.indexOf(el) % 3) * 0.09}s`);
        }
        el.classList.add('rv');
        io.observe(el);
      });
      timers.push(
        window.setTimeout(() => {
          d.querySelectorAll('.rv:not(.in)').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight * 1.2) el.classList.add('in');
          });
        }, 2600),
      );
      cleanups.push(() => io.disconnect());
    }
    };

    /* pointer glow on cards */
    if (fine) {
      const onMove = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        const card = target?.closest?.('.panel,.card,.mini,.feat,.contact-card') as HTMLElement | null;
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
      };
      d.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => d.removeEventListener('pointermove', onMove));
    }

    /* custom cursor (desktop pointers only, never intercepts clicks) */
    if (fine && !reduce) {
      const dot = d.createElement('div');
      const ring = d.createElement('div');
      dot.id = 'cur-dot';
      ring.id = 'cur-ring';
      d.body.appendChild(dot);
      d.body.appendChild(ring);
      root.classList.add('has-cursor');
      let x = 0;
      let y = 0;
      let rx = 0;
      let ry = 0;
      let on = false;
      let raf = 0;
      const onMove = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        if (!on) {
          on = true;
          rx = x;
          ry = y;
          root.classList.add('cur-on');
        }
        dot.style.transform = `translate(${x}px,${y}px)`;
        const target = e.target as HTMLElement | null;
        const hot = target?.closest?.('a,button,summary,.pg-sq,[role=button]');
        ring.classList.toggle('big', !!hot);
      };
      const onLeave = () => {
        on = false;
        root.classList.remove('cur-on');
      };
      const loop = () => {
        rx += (x - rx) * 0.18;
        ry += (y - ry) * 0.18;
        ring.style.transform = `translate(${rx}px,${ry}px)`;
        raf = requestAnimationFrame(loop);
      };
      d.addEventListener('pointermove', onMove, { passive: true });
      d.documentElement.addEventListener('pointerleave', onLeave);
      loop();
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        d.removeEventListener('pointermove', onMove);
        d.documentElement.removeEventListener('pointerleave', onLeave);
        dot.remove();
        ring.remove();
        root.classList.remove('has-cursor', 'cur-on');
      });
    }

    /* smooth scrolling on desktop pointers, loaded on demand */
    if (fine && !reduce) {
      let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
      let cancelled = false;
      import('lenis')
        .then(({ default: Lenis }) => {
          if (cancelled) return;
          lenis = new Lenis({ lerp: 0.1 });
          root.classList.add('lenis');
          const raf = (time: number) => {
            lenis?.raf(time);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        })
        .catch(() => {});
      cleanups.push(() => {
        cancelled = true;
        lenis?.destroy();
        root.classList.remove('lenis');
      });
    }

    start(reveals);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
