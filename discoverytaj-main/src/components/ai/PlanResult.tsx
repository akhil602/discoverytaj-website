"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bookmark, BookmarkCheck, CalendarDays, Check, Clock, Copy, Lightbulb, Pencil, RefreshCw, Wallet, Users } from "lucide-react";
import Link from "@/components/common/Link";
import { useMemo, useState } from "react";
import { destinationById } from "@/data/destinations";
import type { DestinationId } from "@/data/types";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";
import { CITY_NAME, STYLE_LABEL, type DayPlan, type TripPlan } from "@/services/tripPlannerService";
import { Button, buttonClass } from "@/components/common/Button";
import { SafeImage } from "@/components/common/SafeImage";
import { Badge } from "@/components/common/primitives";
import { TourCard } from "@/components/tours/TourCard";
import { BudgetBars, AnimatedMoney } from "./BudgetBars";

type EditStep = 0 | 1 | 2 | 3 | 4 | 5;

interface Props {
  plan: TripPlan;
  saved: boolean;
  copied: boolean;
  onEdit: (step: EditStep) => void;
  onRegenerate: () => void;
  onSave: () => void;
  onCopy: () => void;
}

const TIME_ICON_CLASS: Record<string, string> = {
  Morning: "text-gold",
  Afternoon: "text-rose",
  Evening: "text-indigo",
  Transfer: "text-muted",
  Flexible: "text-muted",
};

export function PlanResult({ plan, saved, copied, onEdit, onRegenerate, onSave, onCopy }: Props) {
  const reduce = useReducedMotion();
  const { prefs } = plan;
  const [city, setCity] = useState<DestinationId | "all">("all");
  const [view, setView] = useState<"estimate" | "budget">("estimate");

  const days = useMemo(() => (city === "all" ? plan.days : plan.days.filter((d) => d.city === city)), [plan.days, city]);
  const delta = plan.estimate.totalUsd - plan.budget.totalUsd;
  const cur = prefs.currency;

  const prefChips: { label: string; step: EditStep }[] = [
    { label: prefs.destination === "custom" ? prefs.customDestination?.trim() || "Custom" : prefs.destination === "golden-triangle" ? "Golden Triangle" : CITY_NAME[prefs.destination], step: 0 },
    { label: `${prefs.days} day${prefs.days > 1 ? "s" : ""}`, step: 1 },
    { label: `${prefs.travelerType}, ${prefs.travelerCount}`, step: 2 },
    { label: prefs.interests.join(", "), step: 3 },
    { label: `${money(prefs.budgetMode === "per-person" ? plan.budget.totalUsd / prefs.travelerCount : plan.budget.totalUsd, cur)} ${prefs.budgetMode === "per-person" ? "pp" : "total"}`, step: 4 },
    { label: STYLE_LABEL[prefs.style], step: 5 },
  ];

  // Carries the plan into the enquiry form so the team sees what the visitor was looking at.
  const enquiryQuery = new URLSearchParams({
    intent: "custom",
    days: String(prefs.days),
    travelers: String(prefs.travelerCount),
    summary: `${plan.headline} | ${prefChips.map((c) => c.label).join(" | ")} | style: ${STYLE_LABEL[prefs.style]} | demo estimate ${money(plan.estimate.totalUsd, cur)}`.slice(0, 400),
  }).toString();

  return (
    <div className="space-y-14">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="ai">Demo recommendation, not live AI</Badge>
          <Badge>Generated {new Date(plan.generatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</Badge>
        </div>
        <h2 id="plan-title" tabIndex={-1} className="mt-5 max-w-4xl font-display text-h2 outline-none">
          {plan.headline}
        </h2>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Your preferences">
          {prefChips.map((c) => (
            <li key={c.step}>
              <button
                type="button"
                onClick={() => onEdit(c.step)}
                aria-label={`Edit: ${c.label}`}
                className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm capitalize transition-colors hover:border-gold hover:text-gold"
              >
                {c.label}
                <Pencil aria-hidden className="size-3 opacity-50 transition-opacity group-hover:opacity-100" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={onRegenerate}>
            <RefreshCw aria-hidden className="size-4" /> Regenerate
          </Button>
          <Button variant="secondary" onClick={onCopy}>
            {copied ? <Check aria-hidden className="size-4 text-emerald" /> : <Copy aria-hidden className="size-4" />}
            {copied ? "Copied" : "Copy itinerary"}
          </Button>
          <Button variant={saved ? "glass" : "secondary"} onClick={onSave} aria-pressed={saved}>
            {saved ? <BookmarkCheck aria-hidden className="size-4 text-gold" /> : <Bookmark aria-hidden className="size-4" />}
            {saved ? "Saved on this device" : "Save locally"}
          </Button>
          <Link href={`/contact/?${enquiryQuery}`} className={buttonClass("primary", "md")}>
            Request this journey
          </Link>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? "Itinerary copied to clipboard" : saved ? "Itinerary saved on this device" : ""}
        </p>
      </header>

      {plan.notes.length > 0 && (
        <ul className="space-y-2 rounded-lg border border-gold/30 bg-gold/5 p-5 text-sm text-muted">
          {plan.notes.map((n) => (
            <li key={n} className="flex gap-3">
              <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" /> {n}
            </li>
          ))}
        </ul>
      )}

      {/* Summary */}
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: CalendarDays, k: "Duration", v: `${prefs.days} day${prefs.days > 1 ? "s" : ""}` },
          { icon: Users, k: "Travellers", v: `${prefs.travelerCount}` },
          { icon: Wallet, k: "Estimated total", v: <AnimatedMoney usd={plan.estimate.totalUsd} currency={cur} /> },
          {
            icon: Clock,
            k: "Versus your budget",
            v: (
              <span className={cn(plan.withinBudget ? "text-emerald" : "text-danger")}>
                {plan.withinBudget ? `${money(Math.abs(delta), cur)} under` : `${money(delta, cur)} over`}
              </span>
            ),
          },
        ].map((s) => (
          <div key={s.k} className="rounded-lg border border-line bg-surface p-5">
            <dt className="flex items-center gap-2 text-sm text-muted">
              <s.icon aria-hidden className="size-4 text-gold" /> {s.k}
            </dt>
            <dd className="mt-2 font-display text-4xl">{s.v}</dd>
          </div>
        ))}
      </dl>

      {/* Destinations */}
      <section aria-labelledby="dest-h">
        <h3 id="dest-h" className="font-display text-3xl sm:text-4xl">
          Destinations on your route
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plan.cities.map((c) => {
            const d = destinationById[c];
            const n = plan.days.filter((x) => x.city === c).length;
            const on = city === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setCity(on ? "all" : c)}
                className={cn("group relative aspect-[16/10] overflow-hidden rounded-lg border text-left transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1", on ? "border-gold shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_30%,transparent)]" : "border-line")}
              >
                <SafeImage name={d.image} alt="" sizes="(min-width: 1024px) 30vw, 90vw" className="transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-display text-3xl">{d.name}</p>
                  <p className="text-sm text-white/80">
                    {n} day{n > 1 ? "s" : ""} · {on ? "showing only this city" : "tap to filter the itinerary"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Timeline + budget */}
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        <section aria-labelledby="days-h" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 id="days-h" className="font-display text-3xl sm:text-4xl">
              Day by day
            </h3>
            {city !== "all" && (
              <button type="button" onClick={() => setCity("all")} className="text-sm text-gold underline underline-offset-4">
                Show all days
              </button>
            )}
          </div>

          <ol className="relative mt-8 space-y-8 pl-10 sm:pl-14">
            <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-px bg-line-strong sm:left-[19px]" />
            <AnimatePresence mode="popLayout" initial={false}>
              {days.map((d) => (
                <DayCard key={`${plan.id}-${d.day}`} day={d} reduce={!!reduce} />
              ))}
            </AnimatePresence>
          </ol>
        </section>

        <aside aria-label="Budget" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-6 sm:p-7">
            <div role="tablist" aria-label="Budget view" className="mb-6 inline-flex rounded-full border border-line-strong p-1">
              {(
                [
                  ["estimate", "Plan estimate"],
                  ["budget", "Your budget split"],
                ] as const
              ).map(([v, l]) => (
                <button
                  key={v}
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={cn("min-h-10 rounded-full px-4 text-sm transition-colors", view === v ? "bg-gold text-gold-fg" : "text-muted hover:text-fg")}
                >
                  {l}
                </button>
              ))}
            </div>
            <div role="tabpanel">
              {view === "estimate" ? (
                <BudgetBars lines={plan.estimate.lines} currency={cur} total={plan.estimate.totalUsd} />
              ) : (
                <>
                  <BudgetBars lines={plan.budget.lines} currency={cur} total={plan.budget.totalUsd} />
                  <p className="mt-5 rounded-md bg-surface-2 p-4 text-sm text-muted">About {money(plan.budget.perPersonPerDayUsd, cur)} per person per day. {plan.budget.advice}</p>
                </>
              )}
            </div>
            <p className="mt-5 text-xs text-muted">Estimates are demo figures based on typical rates per person and shared transport. Real quotes are itemised.</p>
          </div>
        </aside>
      </div>

      {/* Tours */}
      <section aria-labelledby="rec-h">
        <h3 id="rec-h" className="font-display text-3xl sm:text-4xl">
          Tours that fit this plan
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {plan.recommendedTours.map((m) => (
            <div key={m.tour.slug} className="flex flex-col gap-3">
              <TourCard tour={m.tour} variant="compact" />
              <div className="rounded-md border border-line bg-surface px-4 py-3 text-sm">
                <p className="mb-1.5 flex items-center justify-between">
                  <span className="font-medium">Match</span>
                  <span className="tabular text-gold">{m.score}%</span>
                </p>
                <ul className="space-y-1 text-muted">
                  {m.reasons.map((r) => (
                    <li key={r} className="flex gap-2">
                      <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-emerald" /> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Suggestions */}
      <section aria-labelledby="sug-h">
        <h3 id="sug-h" className="font-display text-3xl sm:text-4xl">
          Smart suggestions
        </h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plan.suggestions.map((s) => (
            <li key={s.kind} className="rounded-lg border border-line bg-surface p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">{s.title}</p>
              <p className="mt-3 text-[0.95rem] text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function DayCard({ day, reduce }: { day: DayPlan; reduce: boolean }) {
  return (
    <motion.li
      layout={reduce ? false : "position"}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <span aria-hidden className="absolute -left-10 top-1 grid size-8 place-items-center rounded-full border-2 border-gold bg-bg text-xs font-semibold text-gold sm:-left-14 sm:size-10">
        {day.day}
      </span>
      <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
          Day {day.day} · {CITY_NAME[day.city]}
        </p>
        <h4 className="mt-1 font-display text-3xl">{day.title}</h4>
        <ul className="mt-5 space-y-4">
          {day.activities.map((a) => (
            <li key={a.id} className="grid grid-cols-[5.5rem_1fr] gap-x-4">
              <span className={cn("pt-0.5 text-xs font-medium uppercase tracking-wider", TIME_ICON_CLASS[a.time])}>{a.time}</span>
              <div>
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-muted">{a.note}</p>
                {a.costUsd > 0 && <p className="mt-1 text-xs text-muted tabular">Entry ~{money(a.costUsd)} pp</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
