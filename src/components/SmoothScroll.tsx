"use client";

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const allowed = matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
    let engine: Lenis | undefined;
    function sync() {
      const {pl, menu, menuNav} = html.dataset;
      const enabled = allowed.matches && pl !== 'active' && menu !== 'open' && menu !== 'closing' && menuNav === undefined;
      if (enabled && !engine) engine = new Lenis({ autoRaf: true, lerp: .13, allowNestedScroll: true, syncTouch: false });
      else if (!enabled && engine) { engine.destroy(); engine = undefined; }
    }
    const observer = new MutationObserver(sync);
    observer.observe(html,{attributes:true,attributeFilter:['data-pl','data-menu','data-menu-nav']});
    allowed.addEventListener('change',sync);
    sync();
    return () => { observer.disconnect(); allowed.removeEventListener('change',sync); engine?.destroy(); };
  },[]);
  return null;
}
