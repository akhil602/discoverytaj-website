"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useId, useMemo, useState, useSyncExternalStore } from "react";
import { tours } from "@/data/tours";
import { destinations } from "@/data/destinations";
import type { DestinationId, Interest, TourCategory, TravelStyle } from "@/data/types";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";
import { useCurrency } from "@/lib/currencyStore";
import { Button } from "@/components/common/Button";
import { TourCard } from "./TourCard";

type Sort = "recommended" | "price-asc" | "price-desc" | "rating" | "duration";
type DurationBand = "any" | "1" | "2-3" | "4-5" | "6+";

interface Filters {
  q: string;
  destination: DestinationId | "all";
  duration: DurationBand;
  style: TravelStyle | "all";
  maxPrice: number;
  minRating: number;
  sort: Sort;
  category: TourCategory | "all";
  interest: Interest | "all";
}

const MAX_PRICE = Math.max(...tours.map((t) => t.priceFrom ?? 0));
const PRICE_CEIL = Math.ceil(MAX_PRICE / 50) * 50;

const DEFAULTS: Filters = {
  q: "",
  destination: "all",
  duration: "any",
  style: "all",
  maxPrice: PRICE_CEIL,
  minRating: 0,
  sort: "recommended",
  category: "all",
  interest: "all",
};

const STYLES: { v: TravelStyle; l: string }[] = [
  { v: "budget", l: "Budget" },
  { v: "comfort", l: "Comfort" },
  { v: "luxury", l: "Luxury" },
  { v: "cultural", l: "Cultural" },
  { v: "adventure", l: "Adventure" },
  { v: "family", l: "Family" },
  { v: "romantic", l: "Romantic" },
  { v: "private", l: "Private" },
];
const DURATIONS: { v: DurationBand; l: string }[] = [
  { v: "any", l: "Any" },
  { v: "1", l: "1 day" },
  { v: "2-3", l: "2–3 days" },
  { v: "4-5", l: "4–5 days" },
  { v: "6+", l: "6+ days" },
];
const SORTS: { v: Sort; l: string }[] = [
  { v: "recommended", l: "Recommended" },
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
  { v: "rating", l: "Top rated" },
  { v: "duration", l: "Shortest first" },
];

const CATEGORY_LABEL: Record<TourCategory, string> = {
  "golden-triangle": "Golden Triangle",
  rajasthan: "Rajasthan",
  "day-tour": "Same-day & day tours",
  ladakh: "Leh Ladakh & Kashmir",
  wildlife: "Wildlife safaris",
  city: "City tours",
  spiritual: "Spiritual",
  private: "Private & custom",
};

function parse(q: URLSearchParams): Filters {
  const f = { ...DEFAULTS };
  f.q = (q.get("q") ?? "").slice(0, 60);
  const d = q.get("destination");
  if (d && destinations.some((x) => x.id === d)) f.destination = d as DestinationId;
  const du = q.get("duration");
  if (du && DURATIONS.some((x) => x.v === du)) f.duration = du as DurationBand;
  const st = q.get("style");
  if (st && STYLES.some((x) => x.v === st)) f.style = st as TravelStyle;
  const mp = Number(q.get("max"));
  if (mp > 0 && mp <= PRICE_CEIL) f.maxPrice = mp;
  const mr = Number(q.get("rating"));
  if ([4, 4.5, 4.8].includes(mr)) f.minRating = mr;
  const so = q.get("sort");
  if (so && SORTS.some((x) => x.v === so)) f.sort = so as Sort;
  const ca = q.get("category");
  if (ca && ca in CATEGORY_LABEL) f.category = ca as TourCategory;
  const it = q.get("interest");
  if (it) f.interest = it as Interest;
  return f;
}

function toQuery(f: Filters) {
  const q = new URLSearchParams();
  (Object.keys(DEFAULTS) as (keyof Filters)[]).forEach((k) => {
    if (f[k] !== DEFAULTS[k]) q.set(k === "maxPrice" ? "max" : k === "minRating" ? "rating" : k, String(f[k]));
  });
  return q.toString();
}

function inBand(days: number, band: DurationBand) {
  switch (band) {
    case "any":
      return true;
    case "1":
      return days === 1;
    case "2-3":
      return days >= 2 && days <= 3;
    case "4-5":
      return days >= 4 && days <= 5;
    case "6+":
      return days >= 6;
  }
}

const subscribeNoop = () => () => {};

/** Tours revealed at a time, so the page stays scannable instead of one very long list. */
const PAGE_SIZE = 12;

export function ToursExplorer() {
  useCurrency();
  const reduce = useReducedMotion();
  const uid = useId();
  // Server/first render: all tours (in the static HTML). After hydration the URL query applies.
  const search = useSyncExternalStore(subscribeNoop, () => window.location.search, () => "");
  const [override, setOverride] = useState<Filters | null>(null);
  const f = override ?? parse(new URLSearchParams(search));
  const setF = setOverride;
  const [panel, setPanel] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const update = useCallback(
    <K extends keyof Filters>(k: K, v: Filters[K]) => {
      const next = { ...f, [k]: v };
      const qs = toQuery(next);
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
      setOverride(next);
      setLimit(PAGE_SIZE);
    },
    [f],
  );

  const clear = () => {
    setF(DEFAULTS);
    setLimit(PAGE_SIZE);
    window.history.replaceState(null, "", window.location.pathname);
  };

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const list = tours.filter((t) => {
      if (q && !`${t.title} ${t.route} ${t.summary} ${t.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      if (f.destination !== "all" && !t.destinations.includes(f.destination)) return false;
      if (!inBand(t.days, f.duration)) return false;
      if (f.style !== "all" && !t.styles.includes(f.style)) return false;
      // Quote-only tours (no published price/rating) cannot satisfy an active price or rating filter.
      if (f.maxPrice < PRICE_CEIL && (t.priceFrom === undefined || t.priceFrom > f.maxPrice)) return false;
      if (f.minRating > 0 && (t.rating === undefined || t.rating < f.minRating)) return false;
      if (f.category !== "all" && t.category !== f.category) return false;
      if (f.interest !== "all" && !t.interests.includes(f.interest)) return false;
      return true;
    });
    const by: Record<Sort, (a: (typeof tours)[number], b: (typeof tours)[number]) => number> = {
      recommended: (a, b) => Number(!!b.featured) - Number(!!a.featured) || (a.featured ? tours.indexOf(a) - tours.indexOf(b) : (b.reviews ?? 0) - (a.reviews ?? 0)),
      "price-asc": (a, b) => (a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity),
      "price-desc": (a, b) => (b.priceFrom ?? -1) - (a.priceFrom ?? -1),
      rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.reviews ?? 0) - (a.reviews ?? 0),
      duration: (a, b) => a.days - b.days,
    };
    return [...list].sort(by[f.sort]);
  }, [f]);

  const active = (Object.keys(DEFAULTS) as (keyof Filters)[]).filter((k) => k !== "sort" && f[k] !== DEFAULTS[k]).length;

  const chip = (on: boolean) =>
    cn("min-h-10 rounded-full border px-4 text-sm transition-colors", on ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60");

  const FilterPanel = (
    <div className="space-y-8">
      <div>
        <label htmlFor={`${uid}-q`} className="mb-2 block text-sm font-medium">
          Search
        </label>
        <div className="flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 transition-[border-color,box-shadow] focus-within:border-gold focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]">
          <Search aria-hidden className="size-4 text-muted" />
          <input
            id={`${uid}-q`}
            type="search"
            value={f.q}
            onChange={(e) => update("q", e.target.value)}
            placeholder="Taj, Amber Fort, sunrise…"
            className="min-h-12 w-full bg-transparent text-base outline-none placeholder:text-muted sm:text-sm"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Destination</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={f.destination === "all"} className={chip(f.destination === "all")} onClick={() => update("destination", "all")}>
            All
          </button>
          {destinations.map((d) => (
            <button key={d.id} type="button" aria-pressed={f.destination === d.id} className={chip(f.destination === d.id)} onClick={() => update("destination", d.id)}>
              {d.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Duration</legend>
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <button key={d.v} type="button" aria-pressed={f.duration === d.v} className={chip(f.duration === d.v)} onClick={() => update("duration", d.v)}>
              {d.l}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Travel style</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={f.style === "all"} className={chip(f.style === "all")} onClick={() => update("style", "all")}>
            Any
          </button>
          {STYLES.map((s) => (
            <button key={s.v} type="button" aria-pressed={f.style === s.v} className={chip(f.style === s.v)} onClick={() => update("style", s.v)}>
              {s.l}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label htmlFor={`${uid}-price`} className="text-sm font-medium">
            Max starting price
          </label>
          <output htmlFor={`${uid}-price`} className="tabular text-sm text-gold">
            {f.maxPrice >= PRICE_CEIL ? "Any" : money(f.maxPrice)}
          </output>
        </div>
        <input
          id={`${uid}-price`}
          type="range"
          min={50}
          max={PRICE_CEIL}
          step={10}
          value={f.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="h-11 w-full cursor-pointer accent-[var(--gold)]"
        />
        <div className="flex justify-between text-xs text-muted tabular">
          <span>{money(50)}</span>
          <span>{money(PRICE_CEIL)}+</span>
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Rating</legend>
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button key={r} type="button" aria-pressed={f.minRating === r} className={chip(f.minRating === r)} onClick={() => update("minRating", r)}>
              {r === 0 ? "Any" : `${r}+`}
            </button>
          ))}
        </div>
      </fieldset>

      {active > 0 && (
        <Button variant="secondary" size="sm" onClick={clear} className="w-full">
          <X aria-hidden className="size-4" /> Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">
      {/* Desktop sidebar */}
      <aside aria-label="Filters" className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain pr-2 no-scrollbar">
          {FilterPanel}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p aria-live="polite" className="text-muted">
            <span className="tabular font-medium text-fg">{results.length}</span> {results.length === 1 ? "journey" : "journeys"}
            {active > 0 && <span> · {active} filter{active > 1 ? "s" : ""} on</span>}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPanel((p) => !p)}
              aria-expanded={panel}
              aria-controls={`${uid}-mobile`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors hover:border-gold lg:hidden"
            >
              <SlidersHorizontal aria-hidden className="size-4" /> Filters{active > 0 && ` (${active})`}
            </button>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted">Sort</span>
              <select
                value={f.sort}
                onChange={(e) => update("sort", e.target.value as Sort)}
                className="min-h-11 cursor-pointer rounded-full border border-line-strong bg-surface px-4 text-sm outline-none focus:border-gold"
              >
                {SORTS.map((s) => (
                  <option key={s.v} value={s.v}>
                    {s.l}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Mobile filters */}
        <AnimatePresence initial={false}>
          {panel && (
            <motion.div
              id={`${uid}-mobile`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 overflow-hidden lg:hidden"
            >
              <div className="rounded-lg border border-line bg-surface p-5">{FilterPanel}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {(f.category !== "all" || f.interest !== "all") && (
          <ul className="mb-6 flex flex-wrap gap-2" aria-label="Active collection filters">
            {f.category !== "all" && (
              <li>
                <button type="button" onClick={() => update("category", "all")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 text-sm text-gold">
                  {CATEGORY_LABEL[f.category]} <X aria-hidden className="size-3.5" /> <span className="sr-only">remove filter</span>
                </button>
              </li>
            )}
            {f.interest !== "all" && (
              <li>
                <button type="button" onClick={() => update("interest", "all")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 text-sm capitalize text-gold">
                  Interest: {f.interest} <X aria-hidden className="size-3.5" /> <span className="sr-only">remove filter</span>
                </button>
              </li>
            )}
          </ul>
        )}

        {results.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-dashed border-line-strong px-6 py-20 text-center">
            <p className="font-display text-4xl">Nothing matches yet</p>
            <p className="mx-auto mt-3 max-w-[44ch] text-muted">Try widening the duration or price, or let the AI Trip Planner sketch something custom for you.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button onClick={clear}>Clear filters</Button>
              <a href="/ai-trip-planner/" className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 text-[0.95rem] font-medium transition-colors hover:bg-fg/5">
                Open the planner
              </a>
            </div>
          </motion.div>
        ) : (
          <LayoutGroup>
            <motion.ul layout className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.slice(0, limit).map((t, i) => (
                  <motion.li
                    key={t.slug}
                    layout={reduce ? false : "position"}
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TourCard tour={t} priority={i < 2} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </LayoutGroup>
        )}

        {results.length > limit && (
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-muted" aria-live="polite">
              Showing <span className="tabular text-fg">{Math.min(limit, results.length)}</span> of <span className="tabular text-fg">{results.length}</span> journeys
            </p>
            <Button variant="secondary" size="lg" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
              Show {Math.min(PAGE_SIZE, results.length - limit)} more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
