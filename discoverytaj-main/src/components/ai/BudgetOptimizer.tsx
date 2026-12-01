"use client";

import { Gauge, Lightbulb } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { CURRENCIES, CURRENCY_SYMBOL, FX, money, type Currency } from "@/lib/format";
import { useCurrency } from "@/lib/currencyStore";
import { cn } from "@/lib/cn";
import { generateBudgetBreakdown, STYLE_LABEL, type PlannerStyle } from "@/services/tripPlannerService";
import { Badge } from "@/components/common/primitives";
import { BudgetBars } from "./BudgetBars";
import { Stepper, Toggle } from "./fields";

const STYLES: PlannerStyle[] = ["budget", "comfort", "luxury", "cultural", "adventure", "family", "romantic"];

const FEAS_COPY = {
  tight: { label: "Tight", cls: "border-danger/40 bg-danger/10 text-danger" },
  workable: { label: "Workable", cls: "border-gold/40 bg-gold/10 text-gold" },
  comfortable: { label: "Comfortable", cls: "border-emerald/40 bg-emerald/10 text-emerald" },
} as const;

/** Standalone AI Budget Optimizer (demo): recalculates instantly as any input changes. */
export function BudgetOptimizer() {
  const uid = useId();
  const { currency, setCurrency } = useCurrency();
  const [amount, setAmount] = useState(1500);
  // The amount is typed in the display currency; when that currency changes, convert it so the budget keeps its value.
  const [amountCurrency, setAmountCurrency] = useState<Currency>("USD");
  if (amountCurrency !== currency) {
    setAmountCurrency(currency);
    setAmount(Math.round((amount / FX[amountCurrency]) * FX[currency]));
  }
  const [mode, setMode] = useState<"per-person" | "total">("total");
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [style, setStyle] = useState<PlannerStyle>("comfort");

  const totalUsd = useMemo(() => {
    const usd = amount / FX[currency];
    return mode === "per-person" ? usd * travelers : usd;
  }, [amount, currency, mode, travelers]);

  const result = useMemo(() => generateBudgetBreakdown({ totalUsd, days, travelers, style }), [totalUsd, days, travelers, style]);
  const feas = FEAS_COPY[result.feasibility];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div className="space-y-7">
        <div>
          <label htmlFor={`${uid}-amt`} className="mb-2 block text-sm font-medium">
            Your budget
          </label>
          <div className="flex gap-2">
            <div className="flex min-w-0 flex-1 items-center rounded-full border border-line-strong bg-surface pl-5 transition-[border-color,box-shadow] focus-within:border-gold focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]">
              <span aria-hidden className="text-muted">
                {CURRENCY_SYMBOL[currency]}
              </span>
              <input
                id={`${uid}-amt`}
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={Number.isFinite(amount) ? amount : ""}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="tabular min-h-12 w-full bg-transparent px-2 text-lg outline-none"
              />
            </div>
            <label className="sr-only" htmlFor={`${uid}-cur`}>
              Currency
            </label>
            <select id={`${uid}-cur`} value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="min-h-12 cursor-pointer rounded-full border border-line-strong bg-surface px-4 outline-none focus:border-gold">
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3">
            <Toggle
              label="Budget applies to"
              value={mode}
              onChange={(v) => setMode(v as "per-person" | "total")}
              options={[
                { v: "total", l: "Total trip" },
                { v: "per-person", l: "Per person" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-5">
          <div>
            <p className="mb-2 text-sm font-medium">Days</p>
            <Stepper label="days" value={days} min={1} max={14} onChange={setDays} />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Travellers</p>
            <Stepper label="travellers" value={travelers} min={1} max={20} onChange={setTravelers} />
          </div>
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-medium">Travel style</legend>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={style === s}
                onClick={() => setStyle(s)}
                className={cn("min-h-10 rounded-full border px-4 text-sm transition-colors", style === s ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60")}
              >
                {STYLE_LABEL[s]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            <Gauge aria-hidden className="size-4 text-gold" /> Suggested allocation
          </span>
          <span className="flex gap-2">
            <Badge className={feas.cls}>{feas.label}</Badge>
            <Badge tone="ai">Demo</Badge>
          </span>
        </div>
        <BudgetBars lines={result.lines} currency={currency} total={result.totalUsd} />
        <p aria-live="polite" className="mt-6 flex gap-3 rounded-md bg-surface-2 p-4 text-sm text-muted">
          <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
          <span>
            About <strong className="tabular text-fg">{money(result.perPersonPerDayUsd, currency)}</strong> per person per day. {result.advice}
          </span>
        </p>
      </div>
    </div>
  );
}
