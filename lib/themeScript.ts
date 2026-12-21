/**
 * Runs before first paint: sets the saved (or system) theme and decides whether
 * the intro overlay should play. Kept inline and tiny so there is no theme flash.
 */
export const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('mslm-theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark'}d.setAttribute('data-theme',t);var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,s=0;try{s=sessionStorage.getItem('intro-seen')}catch(e){}if(!r&&!s&&!/[?&]nointro/.test(location.search))d.classList.add('intro-on')})();`;
