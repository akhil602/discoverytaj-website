export type Currency = "USD" | "EUR" | "GBP" | "INR";

/**
 * Units per 1 USD. Starts with approximate fallback rates; `currencyStore` overwrites them in place
 * with live reference rates when they can be fetched.
 */
export const FX: Record<Currency, number> = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 84 };
export const CURRENCY_SYMBOL: Record<Currency, string> = { USD: "$", EUR: "€", GBP: "£", INR: "₹" };
export const CURRENCY_NAME: Record<Currency, string> = { USD: "US dollar", EUR: "Euro", GBP: "British pound", INR: "Indian rupee" };
export const CURRENCIES: readonly Currency[] = ["USD", "GBP", "EUR", "INR"];

/** The visitor's chosen display currency. Written only by `currencyStore`; read by `money()` when no currency is passed. */
let activeCurrency: Currency = "USD";
export function setActiveCurrency(c: Currency) {
  activeCurrency = c;
}

/** Formats a USD amount. Without an explicit currency it uses the visitor's chosen one. */
export function money(usd: number, currency: Currency = activeCurrency) {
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
