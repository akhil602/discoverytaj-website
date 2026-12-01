import { useSyncExternalStore } from "react";
import { CURRENCIES, FX, setActiveCurrency, type Currency } from "./format";

/**
 * The visitor's display currency, shared by every component through useSyncExternalStore.
 * Prices in the data are USD. Rates come from the European Central Bank via frankfurter.dev
 * (no personal data is sent), are cached for 12 hours, and fall back to the built-in table offline.
 */
const CURRENCY_KEY = "dt-currency";
const RATES_KEY = "dt-fx-v1";
const RATES_TTL_MS = 12 * 60 * 60 * 1000;
const RATES_URL = "https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR,GBP,INR";

export interface CurrencyState {
  currency: Currency;
  /** Date the rates were published, when they are live. */
  rateDate: string | null;
}

const SERVER_STATE: CurrencyState = { currency: "USD", rateDate: null };
let state: CurrencyState = SERVER_STATE;
let started = false;
const listeners = new Set<() => void>();

const emit = (next: Partial<CurrencyState>) => {
  state = { ...state, ...next };
  setActiveCurrency(state.currency);
  listeners.forEach((l) => l());
};

function applyRates(rates: Partial<Record<Currency, number>>) {
  for (const c of CURRENCIES) if (c !== "USD" && typeof rates[c] === "number" && rates[c]! > 0) FX[c] = rates[c]!;
}

function start() {
  started = true;
  let currency: Currency = "USD";
  let rateDate: string | null = null;
  try {
    const saved = localStorage.getItem(CURRENCY_KEY);
    if (saved && (CURRENCIES as readonly string[]).includes(saved)) currency = saved as Currency;
    const cached = JSON.parse(localStorage.getItem(RATES_KEY) ?? "null") as { rates: Record<Currency, number>; date: string; at: number } | null;
    if (cached?.rates) {
      applyRates(cached.rates);
      rateDate = cached.date;
      if (Date.now() - cached.at < RATES_TTL_MS) {
        emit({ currency, rateDate });
        return;
      }
    }
  } catch {
    /* storage unavailable: fall through to defaults */
  }
  emit({ currency, rateDate });
  fetch(RATES_URL)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((d: { date: string; rates: Record<Currency, number> }) => {
      applyRates(d.rates);
      try {
        localStorage.setItem(RATES_KEY, JSON.stringify({ rates: d.rates, date: d.date, at: Date.now() }));
      } catch {
        /* ignore */
      }
      emit({ rateDate: d.date });
    })
    .catch(() => {
      /* keep the fallback or cached rates */
    });
}

export function setCurrency(c: Currency) {
  try {
    localStorage.setItem(CURRENCY_KEY, c);
  } catch {
    /* ignore */
  }
  emit({ currency: c });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
function getSnapshot() {
  if (!started && typeof window !== "undefined") start();
  return state;
}

/** Subscribes the calling component to the display currency, so its `money()` output refreshes when it changes. */
export function useCurrency() {
  const s = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_STATE);
  return { currency: s.currency, rateDate: s.rateDate, setCurrency };
}
