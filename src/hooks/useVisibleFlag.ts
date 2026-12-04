"use client";

import { useEffect, type RefObject } from "react";

/**
 * Marks an element `data-visible="true|false"` from an IntersectionObserver (no React state, no re-render).
 * globals.css pauses CSS animations inside `[data-visible="false"]`, so decorative loops cost nothing offscreen.
 */
export function useVisibleFlag(ref: RefObject<HTMLElement | null>, margin = "120px") {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.visible = entry.isIntersecting ? "true" : "false";
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}
