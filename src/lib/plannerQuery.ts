import type { Interest } from "@/data/types";
import type { BudgetMode, PlannerDestination, PlannerStyle, TravelerType, TripPreferences } from "@/services/tripPlannerService";
import { DEFAULT_TRAVELER_COUNT } from "@/services/tripPlannerService";
import type { Currency } from "@/lib/format";

const DESTS: PlannerDestination[] = ["delhi", "agra", "jaipur", "fatehpur-sikri", "mathura-vrindavan", "golden-triangle", "custom"];
const INTERESTS: Interest[] = ["history", "architecture", "food", "culture", "photography", "spirituality", "shopping", "adventure"];
const STYLES: PlannerStyle[] = ["budget", "comfort", "luxury", "cultural", "adventure", "family", "romantic"];
const TYPES: TravelerType[] = ["solo", "couple", "family", "friends", "group"];
const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "INR"];

export const DEFAULT_PREFS: TripPreferences = {
  destination: "golden-triangle",
  days: 5,
  travelerType: "couple",
  travelerCount: 2,
  interests: ["history", "photography"],
  budget: 1200,
  currency: "USD",
  budgetMode: "per-person",
  style: "comfort",
};

type Loose = Partial<Omit<TripPreferences, "destination"> & { destination: string }>;

export function buildPlannerQuery(p: Loose) {
  const q = new URLSearchParams();
  if (p.destination) q.set("destination", p.destination);
  if (p.days) q.set("days", String(p.days));
  if (p.travelerCount) q.set("travelers", String(p.travelerCount));
  if (p.interests?.length) q.set("interests", p.interests.join(","));
  if (p.budget) q.set("budget", String(Math.round(p.budget)));
  if (p.budgetMode) q.set("mode", p.budgetMode);
  if (p.currency) q.set("currency", p.currency);
  if (p.style) q.set("style", p.style);
  if (p.travelerType) q.set("type", p.travelerType);
  return q.toString();
}

/** Parse and validate URL params; anything invalid falls back to the default. */
export function parsePlannerQuery(q: URLSearchParams): { prefs: TripPreferences; hasAny: boolean } {
  const pick = <T extends string>(v: string | null, list: readonly T[], d: T): T => (v && (list as readonly string[]).includes(v) ? (v as T) : d);
  const num = (v: string | null, d: number, lo: number, hi: number) => {
    const n = Number(v);
    return v && Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : d;
  };
  const hasAny = ["destination", "days", "travelers", "interests", "budget"].some((k) => q.has(k));
  const travelerCount = num(q.get("travelers"), DEFAULT_PREFS.travelerCount, 1, 30);
  const travelerType = q.get("type")
    ? pick(q.get("type"), TYPES, "couple")
    : travelerCount === 1
      ? "solo"
      : travelerCount === 2
        ? "couple"
        : travelerCount <= 4
          ? "family"
          : "group";
  const interests = (q.get("interests") ?? "")
    .split(",")
    .filter((i): i is Interest => (INTERESTS as string[]).includes(i));
  return {
    hasAny,
    prefs: {
      destination: pick(q.get("destination"), DESTS, DEFAULT_PREFS.destination),
      days: num(q.get("days"), DEFAULT_PREFS.days, 1, 14),
      travelerType,
      travelerCount: travelerType === "solo" ? 1 : travelerCount || DEFAULT_TRAVELER_COUNT[travelerType],
      interests: interests.length ? interests : DEFAULT_PREFS.interests,
      budget: num(q.get("budget"), DEFAULT_PREFS.budget, 1, 10_000_000),
      currency: pick(q.get("currency"), CURRENCIES, "USD"),
      budgetMode: pick(q.get("mode"), ["per-person", "total"] as BudgetMode[], "per-person"),
      style: pick(q.get("style"), STYLES, "comfort"),
    },
  };
}
