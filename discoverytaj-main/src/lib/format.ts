export type Currency = "USD" | "EUR" | "GBP" | "INR";

/** Demo FX rates relative to USD. Replace with a live source when a backend exists. */
export const FX: Record<Currency, number> = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 84 };
export const CURRENCY_SYMBOL: Record<Currency, string> = { USD: "$", EUR: "€", GBP: "£", INR: "₹" };

export function money(usd: number, currency: Currency = "USD") {
  const v = Math.round(usd * FX[currency]);
  return `${CURRENCY_SYMBOL[currency]}${v.toLocaleString("en-US")}`;
}

export function fromCurrency(value: number, currency: Currency) {
  return value / FX[currency];
}

/** True when a tour has a published price. Tours without one are quote-only. */
export function hasPrice(t: { priceFrom?: number }): t is { priceFrom: number } {
  return typeof t.priceFrom === "number";
}
