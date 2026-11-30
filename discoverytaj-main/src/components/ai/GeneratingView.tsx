"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const STAGES = ["Reading your preferences", "Matching places to your interests", "Sequencing days and travel", "Estimating costs", "Choosing tours to recommend"];

/** Staged progress while the (local, demo) planner runs. Stage timing is cosmetic. */
export function GeneratingView({ minMs = 2600 }: { minMs?: number }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const step = minMs / STAGES.length;
    const t = setInterval(() => setStage((s) => Math.min(STAGES.length, s + 1)), step);
    return () => clearInterval(t);
  }, [minMs]);

  const pct = Math.round((stage / STAGES.length) * 100);

  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-lg py-16 text-center">
      <motion.span
        animate={reduce ? undefined : { rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto grid size-20 place-items-center rounded-full bg-gold text-gold-fg shadow-[0_0_0_10px_color-mix(in_oklab,var(--gold)_18%,transparent)]"
      >
        <Sparkles aria-hidden className="size-9" />
      </motion.span>
      <h2 className="mt-8 font-display text-4xl">Sketching your journey</h2>
      <p className="mt-2 text-sm text-muted">Demo planner running locally on structured data.</p>

      <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Generating itinerary">
        <motion.div className="h-full origin-left bg-gradient-to-r from-gold via-rose to-indigo" animate={{ scaleX: pct / 100 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ width: "100%" }} />
      </div>

      <ul className="mt-8 space-y-3 text-left">
        {STAGES.map((s, i) => {
          const done = i < stage;
          const current = i === stage;
          return (
            <li key={s} className={cn("flex items-center gap-3 text-sm transition-opacity duration-500", done || current ? "opacity-100" : "opacity-35")}>
              <span className={cn("grid size-6 place-items-center rounded-full border transition-colors", done ? "border-emerald bg-emerald/15 text-emerald" : "border-line-strong text-muted")}>
                {done ? <Check aria-hidden className="size-3.5" /> : current ? <Loader2 aria-hidden className="size-3.5 animate-spin" /> : null}
              </span>
              {s}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
