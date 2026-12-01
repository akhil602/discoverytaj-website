"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useCurrency } from "@/lib/currencyStore";
import { CURRENCIES, CURRENCY_NAME, CURRENCY_SYMBOL, type Currency } from "@/lib/format";
import { cn } from "@/lib/cn";

function RateNote({ rateDate }: { rateDate: string | null }) {
  const when = rateDate ? new Date(`${rateDate}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : null;
  return (
    <p className="text-xs leading-relaxed text-muted">
      Tours are priced in US dollars.{" "}
      {when ? `Other currencies use European Central Bank rates from ${when}.` : "Other currencies are approximate."} Your final quote is confirmed by our team.
    </p>
  );
}

/** Display-currency picker. `menu` is a header popover; `grid` is an inline picker for the mobile drawer. */
export function CurrencySwitcher({ variant = "menu", className }: { variant?: "menu" | "grid"; className?: string }) {
  const { currency, rateDate, setCurrency } = useCurrency();
  const reduce = useReducedMotion();
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (c: Currency) => {
    setCurrency(c);
    setOpen(false);
  };

  if (variant === "grid") {
    return (
      <div className={className}>
        <p id={`${id}-l`} className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Show prices in
        </p>
        <div role="radiogroup" aria-labelledby={`${id}-l`} className="grid grid-cols-4 gap-2">
          {CURRENCIES.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={currency === c}
              onClick={() => setCurrency(c)}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center rounded-lg border text-sm transition-colors",
                currency === c ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60",
              )}
            >
              <span className="text-lg leading-none">{CURRENCY_SYMBOL[c]}</span>
              <span className="mt-1 text-xs">{c}</span>
            </button>
          ))}
        </div>
        <div className="mt-3">
          <RateNote rateDate={rateDate} />
        </div>
      </div>
    );
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${CURRENCY_NAME[currency]}. Change currency`}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors hover:bg-fg/10"
      >
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gold/20 text-xs text-gold">
          {CURRENCY_SYMBOL[currency]}
        </span>
        {currency}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-line bg-surface/95 p-2 text-fg shadow-e3 backdrop-blur-xl"
          >
            <ul role="listbox" aria-label="Currency" className="space-y-1">
              {CURRENCIES.map((c) => (
                <li key={c} role="option" aria-selected={currency === c}>
                  <button
                    type="button"
                    onClick={() => pick(c)}
                    className={cn("flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-fg/5", currency === c && "bg-gold/10")}
                  >
                    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold">
                      {CURRENCY_SYMBOL[c]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-tight">{c}</span>
                      <span className="block text-xs text-muted">{CURRENCY_NAME[c]}</span>
                    </span>
                    {currency === c && <Check aria-hidden className="size-4 text-gold" />}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-line px-2.5 pb-1.5 pt-3">
              <RateNote rateDate={rateDate} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
