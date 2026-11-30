"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { BudgetLine } from "@/services/tripPlannerService";
import { money, type Currency } from "@/lib/format";
import { cn } from "@/lib/cn";

export const LINE_COLOR: Record<BudgetLine["key"], string> = {
  accommodation: "bg-gold",
  transport: "bg-indigo",
  food: "bg-rose",
  activities: "bg-emerald",
  misc: "bg-muted",
};

/** Animates between numeric values (budget recalculation transition). */
export function AnimatedMoney({ usd, currency, className }: { usd: number; currency: Currency; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(usd);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = money(usd, currency);
      prev.current = usd;
      return;
    }
    const c = animate(prev.current, usd, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = money(v, currency)),
      onComplete: () => (prev.current = usd),
    });
    return () => {
      c.stop();
      prev.current = usd;
    };
  }, [usd, currency, reduce]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      {money(usd, currency)}
    </span>
  );
}

export function BudgetBars({ lines, currency, total }: { lines: BudgetLine[]; currency: Currency; total: number }) {
  const reduce = useReducedMotion();
  const sum = lines.reduce((s, l) => s + l.amountUsd, 0) || 1;
  return (
    <div>
      <div
        className="flex h-4 w-full overflow-hidden rounded-full bg-surface-2"
        role="img"
        aria-label={`Budget split: ${lines.map((l) => `${l.label} ${Math.round((l.amountUsd / sum) * 100)}%`).join(", ")}`}
      >
        {lines.map((l) => (
          <motion.div
            key={l.key}
            className={cn("h-full origin-left", LINE_COLOR[l.key])}
            style={{ width: `${(l.amountUsd / sum) * 100}%` }}
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
      <ul className="mt-6 space-y-3">
        {lines.map((l) => (
          <li key={l.key} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-0.5">
            <span aria-hidden className={cn("size-3 rounded-full", LINE_COLOR[l.key])} />
            <span className="font-medium">{l.label}</span>
            <span className="text-right">
              <AnimatedMoney usd={l.amountUsd} currency={currency} className="font-medium" />
              <span className="tabular ml-2 text-sm text-muted">{Math.round((l.amountUsd / sum) * 100)}%</span>
            </span>
            <span />
            <span className="col-span-2 text-sm text-muted">{l.tip}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="text-muted">Total</span>
        <AnimatedMoney usd={total} currency={currency} className="font-display text-3xl" />
      </p>
    </div>
  );
}
