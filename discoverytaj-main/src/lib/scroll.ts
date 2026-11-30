let locks = 0;

/**
 * Reference-counted body scroll lock for modals (drawer, gallery, assistant on mobile).
 * `scrollbar-gutter: stable` (globals.css) keeps layout from shifting when the scrollbar disappears.
 * Native scrolling is used everywhere else: nothing here intercepts wheel or touch input.
 */
export function lockScroll() {
  locks++;
  if (locks === 1) document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) document.documentElement.style.overflow = "";
}
