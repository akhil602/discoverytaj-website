"use client";

import { useEffect } from "react";

/**
 * A browser refresh always starts at the top of the page. The browser tries to restore the old scroll position
 * after load (and does so inconsistently with smooth scrolling and late-sizing sections), so on a reload the
 * page is pinned to the top for a moment, until the visitor scrolls themselves. Normal navigation and
 * back/forward are left to Next.js.
 */
export function ScrollKeeper() {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload") return;

    const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
    toTop();
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      if (window.scrollY !== 0) toTop();
      if (performance.now() - start < 1200) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const stop = () => cancelAnimationFrame(raf);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));
    window.addEventListener("load", toTop, { once: true });
    return () => {
      stop();
      events.forEach((ev) => window.removeEventListener(ev, stop));
      window.removeEventListener("load", toTop);
    };
  }, []);

  return null;
}
