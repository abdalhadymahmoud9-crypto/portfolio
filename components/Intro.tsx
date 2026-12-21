import React from 'react';
import { translator, type Lang } from '@/lib/i18n';

export default function Intro({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<div id="intro" aria-hidden="true"><img id="intro-wm" className="in-wm" src="/brand/wordmark-animated-dark.svg" width="1024" height="256" alt="" decoding="async" fetchPriority="high" /></div>
    </>
  );
}
