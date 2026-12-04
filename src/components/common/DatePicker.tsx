"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

/** Dates are exchanged as local `YYYY-MM-DD` strings, the same format `<input type="date">` used. */
const pad = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
};
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  t.setDate(Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
  return t;
};

const MONTH = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
const LONG = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const FULL = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

interface Props {
  id: string;
  value: string;
  onChange: (iso: string) => void;
  /** Earliest selectable date, `YYYY-MM-DD`. */
  min?: string;
  placeholder?: string;
  invalid?: boolean;
  className?: string;
}

export function DatePicker({ id, value, onChange, min, placeholder = "Select a date", invalid, className }: Props) {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const gridId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = fromISO(value);
  const minDate = min ? fromISO(min) : null;
  const today = new Date();
  const [view, setView] = useState<Date>(selected ?? minDate ?? today); // month on display
  const [focus, setFocus] = useState<Date>(selected ?? minDate ?? today); // keyboard-focused day
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);

  const disabled = useCallback((d: Date) => !!minDate && d < minDate, [minDate]);

  const place = useCallback(() => {
    const r = trigger.current?.getBoundingClientRect();
    if (!r) return;
    const width = Math.min(268, window.innerWidth - 24);
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12));
    const h = 330;
    const below = window.innerHeight - r.bottom;
    const top = below >= h || below >= r.top ? r.bottom + 8 : Math.max(12, r.top - h - 8);
    setPos({ top, left, width });
  }, []);

  const openIt = () => {
    const base = selected ?? (minDate && minDate > today ? minDate : today);
    setView(base);
    setFocus(base);
    place();
    setOpen(true);
  };
  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!pop.current?.contains(t) && !trigger.current?.contains(t)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, close]);

  // Move DOM focus to the focused day whenever it changes while open.
  useEffect(() => {
    if (!open) return;
    const el = pop.current?.querySelector<HTMLButtonElement>(`[data-day="${toISO(focus)}"]`);
    el?.focus({ preventScroll: true });
  }, [open, focus, view]);

  const move = (d: Date) => {
    setFocus(d);
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) setView(d);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      PageUp: () => addMonths(focus, -1),
      PageDown: () => addMonths(focus, 1),
      Home: () => addDays(focus, -((focus.getDay() + 6) % 7)),
      End: () => addDays(focus, 6 - ((focus.getDay() + 6) % 7)),
    };
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (keys[e.key]) {
      e.preventDefault();
      move(keys[e.key]());
    }
  };

  const pick = (d: Date) => {
    if (disabled(d)) return;
    onChange(toISO(d));
    close();
  };

  // 6-week grid starting on Monday.
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const start = addDays(first, -((first.getDay() + 6) % 7));
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const prevDisabled = !!minDate && new Date(view.getFullYear(), view.getMonth(), 0) < minDate;

  const nav = "grid size-7 place-items-center rounded-full transition-colors hover:bg-fg/10 disabled:pointer-events-none disabled:opacity-30";

  return (
    <>
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? gridId : undefined}
        onClick={() => (open ? close(false) : openIt())}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border bg-surface px-3.5 text-left text-[0.95rem] outline-none transition-[border-color,box-shadow] duration-200 focus-visible:border-gold focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]",
          invalid ? "border-danger" : "border-line-strong",
          open && "border-gold",
          className,
        )}
      >
        <span className={selected ? "" : "text-muted/70"}>{selected ? LONG.format(selected) : placeholder}</span>
        <CalendarDays aria-hidden className="size-4 shrink-0 text-gold" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.div
                ref={pop}
                id={gridId}
                role="dialog"
                aria-modal="false"
                aria-label="Choose a date"
                onKeyDown={onKey}
                initial={{ opacity: 0, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: "fixed", top: pos.top, left: pos.left, width: pos.width }}
                className="z-[90] rounded-xl border border-line-strong bg-surface p-3 text-fg shadow-e3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <button type="button" className={nav} aria-label="Previous month" disabled={prevDisabled} onClick={() => move(addMonths(focus, -1))}>
                    <ChevronLeft aria-hidden className="size-4" />
                  </button>
                  <p aria-live="polite" className="font-display text-lg">
                    {MONTH.format(view)}
                  </p>
                  <button type="button" className={nav} aria-label="Next month" onClick={() => move(addMonths(focus, 1))}>
                    <ChevronRight aria-hidden className="size-4" />
                  </button>
                </div>

                <div role="grid" aria-label={MONTH.format(view)}>
                  <div role="row" className="mb-0.5 grid grid-cols-7 text-center text-[0.65rem] font-medium uppercase tracking-wider text-muted">
                    {WEEKDAYS.map((w) => (
                      <span key={w} role="columnheader" className="py-0.5">
                        {w}
                      </span>
                    ))}
                  </div>
                  {Array.from({ length: 6 }, (_, r) => (
                    <div key={r} role="row" className="grid grid-cols-7">
                      {days.slice(r * 7, r * 7 + 7).map((d) => {
                        const out = d.getMonth() !== view.getMonth();
                        const sel = !!selected && sameDay(d, selected);
                        const isToday = sameDay(d, today);
                        const off = disabled(d);
                        const foc = sameDay(d, focus);
                        return (
                          <button
                            key={toISO(d)}
                            type="button"
                            role="gridcell"
                            data-day={toISO(d)}
                            tabIndex={foc ? 0 : -1}
                            disabled={off}
                            aria-selected={sel}
                            aria-current={isToday ? "date" : undefined}
                            aria-label={FULL.format(d)}
                            onClick={() => pick(d)}
                            className={cn(
                              "mx-auto my-px grid size-8 place-items-center rounded-full text-[0.8rem] tabular-nums outline-none transition-colors",
                              out && !sel && "text-muted/50",
                              !off && !sel && "hover:bg-gold/15 focus-visible:bg-gold/15 focus-visible:ring-2 focus-visible:ring-gold",
                              isToday && !sel && "border border-gold text-gold",
                              sel && "bg-gold font-semibold text-gold-fg",
                              off && "cursor-not-allowed text-muted/30 line-through decoration-muted/30",
                            )}
                          >
                            {d.getDate()}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-xs">
                  <button
                    type="button"
                    disabled={disabled(today)}
                    onClick={() => pick(today)}
                    className="min-h-8 rounded-full px-3 font-medium text-gold transition-colors hover:bg-gold/10 disabled:pointer-events-none disabled:opacity-40"
                  >
                    Today
                  </button>
                  {value && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange("");
                        close();
                      }}
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-muted transition-colors hover:bg-fg/10 hover:text-fg"
                    >
                      <X aria-hidden className="size-3.5" /> Clear
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
