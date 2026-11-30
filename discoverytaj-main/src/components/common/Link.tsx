"use client";

import NextLink from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * `next/link` with viewport prefetching off by default. This site has dozens of links per page; prefetching
 * each one as it scrolls into view costs network and main-thread time, and static-export hosts that do not
 * map the prefetch payload paths turn every one of those requests into a 404. Navigation still works on click.
 * Pass `prefetch` explicitly where an instant transition matters.
 *
 * Clicking a link to the page you are already on (Home, the logo, the active nav item) smoothly scrolls back to
 * the top. Next.js does nothing in that case, so it is handled here. Links with a hash, modifier keys, or a
 * different path/query behave as usual.
 */
export default function Link({ prefetch = false, onClick, href, ...props }: ComponentProps<typeof NextLink>) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || typeof href !== "string") return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const target = new URL(href, window.location.href);
    const here = window.location;
    if (target.origin === here.origin && target.pathname === here.pathname && target.search === here.search && !target.hash) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return <NextLink prefetch={prefetch} href={href} onClick={handleClick} {...props} />;
}
