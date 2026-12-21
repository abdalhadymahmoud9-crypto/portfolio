'use client';

import { useEffect } from 'react';

/**
 * The chess game (board, rules engine and Stockfish) is the heaviest thing on
 * the page, so it is only fetched when the play section gets close to the
 * viewport. Nothing about the game is downloaded on first paint.
 */
export default function ChessLoader() {
  useEffect(() => {
    const section = document.getElementById('play');
    if (!section) return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const s = document.createElement('script');
      s.type = 'module';
      s.src = '/js/play.js';
      s.async = true;
      document.body.appendChild(s);
    };
    if (!('IntersectionObserver' in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return null;
}
