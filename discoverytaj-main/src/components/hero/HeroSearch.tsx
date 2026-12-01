"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Minus, Plus, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Interest } from "@/data/types";
import { cn } from "@/lib/cn";
import { buildPlannerQuery } from "@/lib/plannerQuery";
import { money } from "@/lib/format";
import { useCurrency } from "@/lib/currencyStore";
import { Magnetic } from "@/components/common/Button";

const DESTS = [
  { v: "golden-triangle", l: "Golden Triangle" },
  { v: "agra", l: "Agra" },
  { v: "delhi", l: "Delhi" },
  { v: "jaipur", l: "Jaipur" },
  { v: "mathura-vrindavan", l: "Mathura & Vrindavan" },
];
/** Per-person daily budget bands in USD; labels are formatted in the visitor's currency. */
const BUDGETS = [
  { v: 60, l: () => `Up to ${money(60)} / day` },
  { v: 120, l: () => `${money(60)} – ${money(120)} / day` },
  { v: 220, l: () => `${money(120)} – ${money(220)} / day` },
  { v: 350, l: () => `${money(220)}+ / day` },
];
const PREFS: { v: Interest; l: string }[] = [
  { v: "history", l: "History" },
  { v: "architecture", l: "Architecture" },
  { v: "food", l: "Food" },
  { v: "culture", l: "Culture" },
  { v: "photography", l: "Photography" },
  { v: "spirituality", l: "Spirituality" },
  { v: "shopping", l: "Shopping" },
  { v: "adventure", l: "Adventure" },
];

const fieldBase = "flex min-h-[4.25rem] flex-col justify-center px-5 text-left";
const labelCls = "text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted";

/** `dropUp` opens the preferences panel above the bar, for placements near the bottom of a clipped container. */
export function HeroSearch({ className, dropUp = false }: { className?: string; dropUp?: boolean }) {
  const router = useRouter();
  const id = useId();
  const reduce = useReducedMotion();
  useCurrency(); // re-render the budget labels when the currency changes
  const [dest, setDest] = useState("golden-triangle");
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState(120);
  const [prefs, setPrefs] = useState<Interest[]>(["history", "photography"]);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const prefsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!prefsOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!prefsRef.current?.contains(e.target as Node)) setPrefsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPrefsOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [prefsOpen]);

  const toggle = (v: Interest) => setPrefs((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // budgets above are per person per day; the planner takes a per-person total.
    router.push(
      `/ai-trip-planner/?${buildPlannerQuery({ destination: dest, days, travelerCount: travelers, interests: prefs, budget: budget * days, budgetMode: "per-person", currency: "USD" })}#planner`,
    );
  };

  const prefLabel = prefs.length === 0 ? "Anything" : prefs.length <= 2 ? prefs.map((p) => PREFS.find((x) => x.v === p)!.l).join(", ") : `${prefs.length} selected`;

  return (
    <form
      onSubmit={submit}
      aria-label="Plan a trip"
      className={cn("glass-lite relative rounded-[28px] p-2 text-fg shadow-e3 lg:rounded-full", className)}
    >
      <div className="grid divide-line sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.2fr_1.1fr_auto] lg:items-center lg:divide-x">
        <label className={cn(fieldBase, "relative")} htmlFor={`${id}-dest`}>
          <span className={labelCls}>Destination</span>
          <span className="relative flex items-center">
            <select
              id={`${id}-dest`}
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[0.95rem] font-medium outline-none [&>option]:bg-surface [&>option]:text-fg"
            >
              {DESTS.map((d) => (
                <option key={d.v} value={d.v}>
                  {d.l}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-4 text-muted" />
          </span>
        </label>

        <label className={cn(fieldBase)} htmlFor={`${id}-days`}>
          <span className={labelCls}>Duration</span>
          <span className="relative flex items-center">
            <select
              id={`${id}-days`}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[0.95rem] font-medium outline-none [&>option]:bg-surface [&>option]:text-fg"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 14].map((d) => (
                <option key={d} value={d}>
                  {d} {d === 1 ? "day" : "days"}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-4 text-muted" />
          </span>
        </label>

        <div className={fieldBase} role="group" aria-labelledby={`${id}-trav`}>
          <span id={`${id}-trav`} className={labelCls}>
            Travellers
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Fewer travellers"
              disabled={travelers <= 1}
              onClick={() => setTravelers((t) => Math.max(1, t - 1))}
              className="grid size-8 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-40"
            >
              <Minus aria-hidden className="size-3.5" />
            </button>
            <span className="tabular min-w-5 text-center text-[0.95rem] font-medium" aria-live="polite">
              {travelers}
            </span>
            <button
              type="button"
              aria-label="More travellers"
              disabled={travelers >= 20}
              onClick={() => setTravelers((t) => Math.min(20, t + 1))}
              className="grid size-8 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-40"
            >
              <Plus aria-hidden className="size-3.5" />
            </button>
          </span>
        </div>

        <label className={fieldBase} htmlFor={`${id}-budget`}>
          <span className={labelCls}>Budget</span>
          <span className="relative flex items-center">
            <select
              id={`${id}-budget`}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[0.95rem] font-medium outline-none [&>option]:bg-surface [&>option]:text-fg"
            >
              {BUDGETS.map((b) => (
                <option key={b.v} value={b.v}>
                  {b.l()}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-4 text-muted" />
          </span>
        </label>

        <div ref={prefsRef} className={cn(fieldBase, "relative")}>
          <span className={labelCls} id={`${id}-pref`}>
            Preferences
          </span>
          <button
            type="button"
            aria-expanded={prefsOpen}
            aria-haspopup="true"
            aria-labelledby={`${id}-pref ${id}-prefv`}
            onClick={() => setPrefsOpen((o) => !o)}
            className="flex w-full items-center justify-between gap-2 text-left text-[0.95rem] font-medium"
          >
            <span id={`${id}-prefv`} className="truncate">
              {prefLabel}
            </span>
            <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted transition-transform duration-300", prefsOpen && "rotate-180")} />
          </button>
          <AnimatePresence>
            {prefsOpen && (
              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "absolute inset-x-2 z-30 rounded-lg border border-line bg-surface p-4 shadow-e3 lg:inset-x-auto lg:right-0 lg:w-80",
                  dropUp ? "bottom-full mb-3" : "top-full mt-3",
                )}
              >
                <p className="mb-3 text-xs text-muted">Choose what you love. Pick as many as you like.</p>
                <div className="flex flex-wrap gap-2">
                  {PREFS.map((p) => {
                    const on = prefs.includes(p.v);
                    return (
                      <button
                        key={p.v}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(p.v)}
                        className={cn(
                          "min-h-10 rounded-full border px-4 text-sm transition-colors",
                          on ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60",
                        )}
                      >
                        {p.l}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-1.5 sm:col-span-2 lg:col-span-1 lg:pl-2">
          <Magnetic className="block w-full lg:w-auto">
            <button
              type="submit"
              className="group/go flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gold px-7 text-[0.95rem] font-semibold text-gold-fg shadow-[0_8px_30px_-8px_color-mix(in_oklab,var(--gold)_70%,transparent)] transition-[filter,transform] hover:brightness-110 active:scale-[0.97]"
            >
              <Sparkles aria-hidden className="size-4 transition-transform duration-500 group-hover/go:rotate-12 group-hover/go:scale-125" />
              Plan My Trip
            </button>
          </Magnetic>
        </div>
      </div>
    </form>
  );
}
