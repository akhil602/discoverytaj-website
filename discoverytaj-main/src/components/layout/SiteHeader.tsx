"use client";

import Link from "@/components/common/Link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Mail, Menu, Phone, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/common/Logo";
import { buttonClass } from "@/components/common/Button";
import { ThemeToggle } from "./ThemeToggle";
import { MobileDrawer } from "./MobileDrawer";

/** Pages whose first screen is a full-bleed photograph: the nav starts transparent with light text. */
function hasImageHero(pathname: string) {
  return pathname === "/" || /^\/tours\/[^/]+\/?$/.test(pathname);
}

function isActive(pathname: string, href: string) {
  const clean = href.split("?")[0];
  if (clean === "/") return pathname === "/";
  return pathname.startsWith(clean.replace(/\/$/, ""));
}

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // One passive, rAF-throttled listener. State only changes when a threshold is crossed, so most scroll frames do no React work.
  useEffect(() => {
    let past = false;
    // A plain compare per scroll event: no rAF, no setState call unless the threshold is crossed.
    const onScroll = () => {
      const now = window.scrollY > 24;
      if (now === past) return;
      past = now;
      setScrolled(now);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus when the route changes (state adjusted during render, not in an effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenu(null);
    setOpen(false);
  }

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const overImage = hasImageHero(pathname) && !scrolled;

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <div
          data-theme={overImage ? "dark" : undefined}
          className={cn(
            "mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-full px-4 transition-[background-color,border-color,box-shadow,color] duration-500 sm:px-6",
            overImage ? "border border-white/10 bg-black/20 text-white" : "glass text-fg shadow-e2",
          )}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 whitespace-nowrap xl:flex">
            {nav.primary.map((item) => {
              const active = isActive(pathname, item.href);
              const hasChildren = "children" in item;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={hasChildren ? () => openMenu(item.label) : undefined}
                  onMouseLeave={hasChildren ? scheduleClose : undefined}
                >
                  {hasChildren ? (
                    <button
                      type="button"
                      aria-expanded={menu === item.label}
                      aria-haspopup="true"
                      onClick={() => setMenu(menu === item.label ? null : item.label)}
                      className="relative flex min-h-11 items-center gap-1 rounded-full px-3 text-sm 2xl:px-4 font-medium"
                    >
                      {active && <ActivePill />}
                      <span className="relative">{item.label}</span>
                      <ChevronDown aria-hidden className={cn("relative size-4 transition-transform duration-300", menu === item.label && "rotate-180")} />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="relative flex min-h-11 items-center rounded-full px-3 text-sm font-medium opacity-90 2xl:px-4 transition-opacity hover:opacity-100"
                    >
                      {active && <ActivePill />}
                      <span className="relative">{item.label}</span>
                    </Link>
                  )}

                  {hasChildren && (
                    <AnimatePresence>
                      {menu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: reduce ? 0 : 8, scale: reduce ? 1 : 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: reduce ? 0 : 4, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          onMouseEnter={() => openMenu(item.label)}
                          onMouseLeave={scheduleClose}
                          className="glass absolute left-0 top-full z-50 mt-3 w-72 rounded-lg p-2 text-fg shadow-e3"
                        >
                          {(item as { children: readonly { label: string; href: string; desc: string }[] }).children.map((c) => (
                            <Link
                              key={c.label}
                              href={c.href}
                              className="block rounded-md px-4 py-3 transition-colors hover:bg-fg/5"
                              onClick={() => setMenu(null)}
                            >
                              <span className="block text-sm font-medium">{c.label}</span>
                              <span className="block text-xs text-muted">{c.desc}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="hidden items-center gap-1.5 whitespace-nowrap xl:flex">
              <Link
                href="/ai-trip-planner/"
                className={cn(
                  "gradient-border group/ai hidden min-h-11 items-center 2xl:inline-flex gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                  overImage ? "hover:bg-white/10" : "hover:bg-fg/5",
                )}
              >
                <Sparkles aria-hidden className="size-4 text-gold transition-transform duration-500 group-hover/ai:rotate-12 group-hover/ai:scale-110" />
                AI Trip Planner
              </Link>
              <Link href="/contact/" className="hidden min-h-11 items-center rounded-full px-4 text-sm 2xl:inline-flex font-medium opacity-90 transition-opacity hover:opacity-100">
                Contact
              </Link>
              <Link href="/contact/?intent=book" className={buttonClass("primary", "sm")}>
                Enquire Now
              </Link>
            </div>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full transition-colors hover:bg-fg/10 xl:hidden"
            >
              <Menu aria-hidden className="size-6" />
            </button>
          </div>
        </div>

        {/* Contact strip under the navbar (desktop). Mirrors the nav's light/dark treatment. */}
        <div className="mx-auto mt-2 hidden max-w-[1320px] justify-end pr-2 xl:flex">
          <div
            data-theme={overImage ? "dark" : undefined}
            className={cn(
              "flex items-center gap-5 rounded-full px-4 py-1.5 text-sm font-medium transition-[background-color,border-color,color] duration-500",
              overImage ? "border border-white/10 bg-black/20 text-white" : "glass text-fg shadow-e1",
            )}
          >
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 transition-colors hover:text-gold">
              <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gold text-gold-fg">
                <Phone className="size-3.5" />
              </span>
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-gold">
              <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gold text-gold-fg">
                <Mail className="size-3.5" />
              </span>
              {site.email}
            </a>
          </div>
        </div>
      </header>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-active"
      aria-hidden
      className="absolute inset-0 rounded-full bg-current/10"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}
