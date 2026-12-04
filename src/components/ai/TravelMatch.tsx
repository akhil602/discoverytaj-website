"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import type { Interest } from "@/data/types";
import { cn } from "@/lib/cn";
import { recommendTours, STYLE_LABEL, type PlannerStyle } from "@/services/tripPlannerService";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/primitives";
import { TourCard } from "@/components/tours/TourCard";
import { ChoiceCard } from "./fields";

const PACE = [
  { v: 1, t: "A single day", d: "Short and focused" },
  { v: 3, t: "A few days", d: "Two or three cities at an easy pace" },
  { v: 5, t: "A full week-ish", d: "Time to settle in" },
  { v: 7, t: "As long as it takes", d: "Slow, deep, private" },
];
const FOCUS: { v: Interest; l: string }[] = [
  { v: "history", l: "History" },
  { v: "architecture", l: "Architecture" },
  { v: "food", l: "Food" },
  { v: "culture", l: "Culture" },
  { v: "photography", l: "Photography" },
  { v: "spirituality", l: "Spirituality" },
  { v: "shopping", l: "Shopping" },
  { v: "adventure", l: "Adventure" },
];
const VIBE: PlannerStyle[] = ["budget", "comfort", "luxury", "cultural", "romantic", "family"];

/** AI Travel Match (demo): three quick questions, scored by simple rules in the service. */
export function TravelMatch() {
  const reduce = useReducedMotion();
  const [pace, setPace] = useState<number | null>(null);
  const [focus, setFocus] = useState<Interest[]>([]);
  const [vibe, setVibe] = useState<PlannerStyle | null>(null);

  const done = pace !== null && focus.length > 0 && vibe !== null;
  const matches = useMemo(
    () =>
      done
        ? recommendTours(
            { destination: "custom", days: pace!, travelerType: "couple", travelerCount: 2, interests: focus, budget: 1_000_000, currency: "USD", budgetMode: "total", style: vibe! },
            3,
          )
        : [],
    [done, pace, focus, vibe],
  );

  const reset = () => {
    setPace(null);
    setFocus([]);
    setVibe(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-8">
        <fieldset>
          <legend className="mb-3 font-medium">1. How much time do you have?</legend>
          <div role="radiogroup" className="grid gap-2.5">
            {PACE.map((p) => (
              <ChoiceCard key={p.v} selected={pace === p.v} onClick={() => setPace(p.v)} title={p.t} desc={p.d} className="min-h-[3.75rem] py-3" />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-medium">2. What pulls you in?</legend>
          <div className="flex flex-wrap gap-2">
            {FOCUS.map((f) => {
              const on = focus.includes(f.v);
              return (
                <button key={f.v} type="button" aria-pressed={on} onClick={() => setFocus((s) => (on ? s.filter((x) => x !== f.v) : [...s, f.v]))} className={cn("min-h-10 rounded-full border px-4 text-sm transition-colors", on ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60")}>
                  {f.l}
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-medium">3. What is the vibe?</legend>
          <div className="flex flex-wrap gap-2">
            {VIBE.map((v) => (
              <button key={v} type="button" aria-pressed={vibe === v} onClick={() => setVibe(v)} className={cn("min-h-10 rounded-full border px-4 text-sm transition-colors", vibe === v ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60")}>
                {STYLE_LABEL[v]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite">
        <div className="mb-5 flex items-center justify-between">
          <p className="font-display text-3xl">Your matches</p>
          <span className="flex items-center gap-2">
            <Badge tone="ai">Demo</Badge>
            {done && (
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw aria-hidden className="size-4" /> Start over
              </Button>
            )}
          </span>
        </div>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-lg border border-dashed border-line-strong p-10 text-center text-muted">
              Answer the three questions and matching tours will appear here.
            </motion.p>
          ) : (
            <motion.ul key="list" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="grid gap-5 sm:grid-cols-2">
              {matches.slice(0, 2).map((m) => (
                <motion.li key={m.tour.slug} variants={{ hidden: { opacity: 0, y: reduce ? 0 : 20 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col gap-3">
                  <TourCard tour={m.tour} variant="compact" />
                  <p className="rounded-md border border-line bg-surface px-4 py-2.5 text-sm text-muted">
                    <span className="tabular mr-2 font-medium text-gold">{m.score}% match</span>
                    {m.reasons.join(" · ")}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
