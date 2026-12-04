"use client";

import Link from "@/components/common/Link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { footerLinks, nav, site } from "@/config/site";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/common/Logo";
import { buttonClass } from "@/components/common/Button";

const links = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours/" },
  { label: "Golden Triangle", href: "/golden-triangle/" },
  { label: "Day Tours", href: "/day-tours/" },
  { label: "Services", href: "/services/" },
  { label: "Destinations", href: "/destinations/" },
  { label: "Experiences", href: "/experiences/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Journal", href: "/journal/" },
  { label: "About Us", href: "/about/" },
];

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const previous = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      previous?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.div
            className="absolute inset-0 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-bg px-6 pb-8 pt-4 shadow-e3"
            initial={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1, transition: { duration: 0.22 } }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between">
              <Logo />
              <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-fg/10">
                <X aria-hidden className="size-6" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="divide-y divide-line">
                {links.map((l, i) => {
                  const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href.replace(/\/$/, ""));
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.08 + i * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={l.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn("flex min-h-14 items-center justify-between font-display text-3xl", active ? "text-gold" : "text-fg")}
                      >
                        {l.label}
                        <ArrowUpRight aria-hidden className="size-5 opacity-50" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 grid gap-3">
              <Link href="/ai-trip-planner/" onClick={onClose} className={cn(buttonClass("glass", "lg"), "gradient-border w-full")}>
                <Sparkles aria-hidden className="size-5 text-gold" /> AI Trip Planner
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/contact/" onClick={onClose} className={cn(buttonClass("secondary", "md"), "w-full")}>
                  Contact
                </Link>
                <Link href="/contact/?intent=book" onClick={onClose} className={cn(buttonClass("primary", "md"), "w-full")}>
                  Enquire Now
                </Link>
              </div>
            </div>


            <div className="mt-auto pt-10 text-sm text-muted">
              <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
              <p><a href={`mailto:${site.alternateEmail}`}>{site.alternateEmail}</a></p>
              <p><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
              <p><a href={`tel:${site.alternatePhone.replace(/\s/g, "")}`}>{site.alternatePhone}</a></p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {footerLinks.company.slice(2).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onClose} className="hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export { nav };
