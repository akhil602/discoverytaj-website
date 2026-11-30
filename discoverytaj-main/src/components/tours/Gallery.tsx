"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { img, type ImageKey } from "@/config/images";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { SafeImage } from "@/components/common/SafeImage";

export function Gallery({ keys, title = "Gallery" }: { keys: ImageKey[]; title?: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + keys.length) % keys.length)), [keys.length]);

  useEffect(() => {
    if (open === null) return;
    lockScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox] button"));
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
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      opener.current?.focus?.();
    };
  }, [open, close, step]);

  const layout = ["sm:col-span-2 sm:row-span-2", "", "", "", "sm:col-span-2", ""];

  return (
    <div>
      <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
      <ul className="mt-8 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
        {keys.map((k, i) => (
          <li key={k + i} className={cn("overflow-hidden rounded-lg", layout[i % layout.length], keys.length < 4 && i === 0 && "sm:col-span-2 sm:row-span-2")}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Open photo: ${img(k).alt}`}
              className="group relative block size-full"
            >
              <SafeImage name={k} alt="" sizes="(min-width: 640px) 25vw, 50vw" className="transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.07]" />
              <span aria-hidden className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
              <span aria-hidden className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            data-lightbox
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[70] flex flex-col bg-black/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <div className="flex items-center justify-between p-4 text-white">
              <p className="tabular text-sm">
                {open + 1} / {keys.length}
              </p>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer" className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                <X aria-hidden className="size-6" />
              </button>
            </div>
            <div className="relative flex-1 px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={open}
                  className="absolute inset-x-4 inset-y-0 sm:inset-x-20"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SafeImage name={keys[open]} sizes="100vw" className="!object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-5">
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-5">
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </div>
            <p className="p-4 text-center text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
              {img(keys[open]).alt} ·{" "}
              <a href={img(keys[open]).credit.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {img(keys[open]).credit.author}, {img(keys[open]).credit.license}
              </a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
