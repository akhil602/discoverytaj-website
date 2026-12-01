"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Gem, Heart, Landmark, Mountain, Palette, Pencil, Sparkles, Trash2, User, UserRound, Users, UsersRound, Wallet, Baby, PiggyBank, Armchair } from "lucide-react";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import type { Interest } from "@/data/types";
import { cn } from "@/lib/cn";
import { CURRENCY_SYMBOL, FX, money, type Currency } from "@/lib/format";
import { DEFAULT_PREFS, parsePlannerQuery } from "@/lib/plannerQuery";
import { useCurrency } from "@/lib/currencyStore";
import {
  DEFAULT_TRAVELER_COUNT,
  budgetToTotalUsd,
  generateBudgetBreakdown,
  planToText,
  STYLE_LABEL,
  tripPlanner,
  type PlannerDestination,
  type PlannerStyle,
  type TravelerType,
  type TripPlan,
  type TripPreferences,
} from "@/services/tripPlannerService";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/primitives";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { ChoiceCard, Stepper, Toggle } from "./fields";
import { GeneratingView } from "./GeneratingView";
import { PlanResult } from "./PlanResult";

const STEPS = ["Destination", "Duration", "Travellers", "Interests", "Budget", "Style"] as const;
const SAVE_KEY = "dt-saved-plans-v1";

const DEST_OPTIONS: { v: PlannerDestination; t: string; d: string }[] = [
  { v: "golden-triangle", t: "Golden Triangle", d: "Delhi · Agra · Jaipur" },
  { v: "agra", t: "Agra", d: "Taj Mahal, Agra Fort" },
  { v: "delhi", t: "Delhi", d: "Mughal and imperial capital" },
  { v: "jaipur", t: "Jaipur", d: "Forts, palaces, bazaars" },
  { v: "mathura-vrindavan", t: "Mathura & Vrindavan", d: "Temples and ghats" },
  { v: "custom", t: "Somewhere else", d: "Tell us where" },
];
const TRAVELERS: { v: TravelerType; t: string; d: string; icon: React.ReactNode }[] = [
  { v: "solo", t: "Solo", d: "Just me", icon: <User aria-hidden className="size-5" /> },
  { v: "couple", t: "Couple", d: "Two of us", icon: <Heart aria-hidden className="size-5" /> },
  { v: "family", t: "Family", d: "With children or parents", icon: <Baby aria-hidden className="size-5" /> },
  { v: "friends", t: "Friends", d: "A small crew", icon: <UsersRound aria-hidden className="size-5" /> },
  { v: "group", t: "Group", d: "Five or more", icon: <Users aria-hidden className="size-5" /> },
];
const INTERESTS: { v: Interest; l: string }[] = [
  { v: "history", l: "History" },
  { v: "architecture", l: "Architecture" },
  { v: "food", l: "Food" },
  { v: "culture", l: "Culture" },
  { v: "photography", l: "Photography" },
  { v: "spirituality", l: "Spirituality" },
  { v: "shopping", l: "Shopping" },
  { v: "adventure", l: "Adventure" },
];
const STYLES: { v: PlannerStyle; d: string; icon: React.ReactNode }[] = [
  { v: "budget", d: "Simple stays, shared value", icon: <PiggyBank aria-hidden className="size-5" /> },
  { v: "comfort", d: "Good hotels, easy pace", icon: <Armchair aria-hidden className="size-5" /> },
  { v: "luxury", d: "Heritage and 5-star stays", icon: <Gem aria-hidden className="size-5" /> },
  { v: "cultural", d: "Depth, guides, craft", icon: <Landmark aria-hidden className="size-5" /> },
  { v: "adventure", d: "Early starts, off the path", icon: <Mountain aria-hidden className="size-5" /> },
  { v: "family", d: "Flexible, kid-friendly", icon: <UserRound aria-hidden className="size-5" /> },
  { v: "romantic", d: "Sunsets and special stays", icon: <Palette aria-hidden className="size-5" /> },
];
const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "INR"];

type Phase = "wizard" | "generating" | "result";

function loadSaved(): TripPlan[] {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? (JSON.parse(raw) as TripPlan[]) : [];
  } catch {
    return [];
  }
}

export function PlannerApp() {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const uid = useId();
  // Client-only subtree (useSearchParams bails out of prerendering), so reading the URL/storage here is safe.
  const initial = useMemo(() => parsePlannerQuery(new URLSearchParams(params.toString())), [params]);
  const [prefs, setPrefs] = useState<TripPreferences>(() => (initial.hasAny ? initial.prefs : DEFAULT_PREFS));
  const [step, setStep] = useState(() => (initial.hasAny ? 5 : 0));
  const [dir, setDir] = useState(1);
  const [phase, setPhase] = useState<Phase>("wizard");
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [prefilled] = useState(() => initial.hasAny);
  const [saved, setSaved] = useState<TripPlan[]>(() => (typeof window === "undefined" ? [] : loadSaved()));
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const seed = useRef(0);

  // The planner follows the site-wide currency. When it changes, convert the budget so it keeps its value.
  const { currency: siteCurrency, setCurrency: setSiteCurrency } = useCurrency();
  if (prefs.currency !== siteCurrency) {
    setPrefs((p) => ({ ...p, currency: siteCurrency, budget: Math.round((p.budget / FX[p.currency]) * FX[siteCurrency]) }));
  }

  const set = useCallback(<K extends keyof TripPreferences>(k: K, v: TripPreferences[K]) => setPrefs((p) => ({ ...p, [k]: v })), []);

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };

  const valid = useMemo(() => {
    switch (step) {
      case 0:
        return prefs.destination !== "custom" || (prefs.customDestination ?? "").trim().length >= 2;
      case 3:
        return prefs.interests.length > 0;
      case 4:
        return prefs.budget > 0;
      default:
        return true;
    }
  }, [step, prefs]);

  const generate = useCallback(
    async (p: TripPreferences) => {
      setError(null);
      setPhase("generating");
      lockScroll();
      try {
        const [result] = await Promise.all([tripPlanner.generateTripPlan(p), new Promise((r) => setTimeout(r, reduce ? 300 : 2800))]);
        setPlan(result);
        setPhase("result");
        requestAnimationFrame(() => {
          document.getElementById("plan-title")?.focus({ preventScroll: true });
          document.getElementById("planner-top")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        });
      } catch {
        setError("Something went wrong while building the plan. Please try again.");
        setPhase("wizard");
      } finally {
        unlockScroll();
      }
    },
    [reduce],
  );

  const next = () => {
    if (!valid) return;
    if (step < STEPS.length - 1) go(step + 1);
    else {
      seed.current = 0;
      generate({ ...prefs, seed: undefined });
    }
  };

  const regenerate = () => {
    seed.current += 1;
    generate({ ...prefs, seed: seed.current });
  };

  const editStep = (s: number) => {
    setPhase("wizard");
    setDir(-1);
    setStep(s);
    requestAnimationFrame(() => document.getElementById("planner-top")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }));
  };

  const isSaved = !!plan && saved.some((s) => s.id === plan.id);
  const persist = (list: TripPlan[]) => {
    setSaved(list);
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(list));
    } catch {
      setError("Couldn't save: browser storage is unavailable.");
    }
  };
  const save = () => {
    if (!plan) return;
    persist(isSaved ? saved.filter((s) => s.id !== plan.id) : [plan, ...saved.filter((s) => s.id !== plan.id)].slice(0, 8));
  };
  const copy = async () => {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(planToText(plan));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Couldn't copy automatically. Select the itinerary text and copy it manually.");
    }
  };

  const openSaved = (p: TripPlan) => {
    setPrefs(p.prefs);
    setPlan(p);
    setPhase("result");
    requestAnimationFrame(() => document.getElementById("planner-top")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }));
  };

  const live = useMemo(
    () => generateBudgetBreakdown({ totalUsd: budgetToTotalUsd(prefs), days: prefs.days, travelers: prefs.travelerCount, style: prefs.style }),
    [prefs],
  );

  const summaryChips = [
    { label: prefs.destination === "custom" ? prefs.customDestination?.trim() || "Custom" : DEST_OPTIONS.find((o) => o.v === prefs.destination)!.t, step: 0 },
    { label: `${prefs.days} ${prefs.days === 1 ? "day" : "days"}`, step: 1 },
    { label: `${prefs.travelerCount} ${prefs.travelerCount === 1 ? "traveller" : "travellers"}`, step: 2 },
    { label: prefs.interests.map((i) => INTERESTS.find((o) => o.v === i)!.l).join(", "), step: 3 },
    { label: `${CURRENCY_SYMBOL[prefs.currency]}${prefs.budget.toLocaleString("en-US")} ${prefs.budgetMode === "per-person" ? "per person" : "total"}`, step: 4 },
  ];

  return (
    <div id="planner-top" className="scroll-mt-28">
      {error && (
        <p role="alert" className="mb-6 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      {phase === "generating" && <GeneratingView minMs={reduce ? 300 : 2800} />}

      {phase === "result" && plan && (
        <PlanResult plan={plan} saved={isSaved} copied={copied} onEdit={(s) => editStep(s)} onRegenerate={regenerate} onSave={save} onCopy={copy} />
      )}

      {phase === "wizard" && (
        <div className="grid overflow-hidden rounded-xl border border-line bg-surface shadow-e3 lg:grid-cols-[280px_1fr]">
          {/* Step rail */}
          <nav aria-label="Planner steps" className="border-b border-line bg-surface-2/60 p-4 lg:border-b-0 lg:border-r lg:p-7">
            <p className="mb-5 hidden items-center gap-2 text-sm font-medium lg:flex">
              <Sparkles aria-hidden className="size-4 text-gold" /> AI Trip Planner <Badge tone="ai">Demo</Badge>
            </p>
            <ol className="flex gap-1 overflow-x-auto no-scrollbar lg:flex-col lg:gap-1 lg:overflow-visible">
              {STEPS.map((s, i) => {
                const done = i < step;
                const cur = i === step;
                return (
                  <li key={s} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => (i <= step || valid) && go(i)}
                      aria-current={cur ? "step" : undefined}
                      className={cn("flex min-h-11 w-full items-center gap-3 rounded-full px-3 py-1.5 text-left text-sm transition-colors lg:rounded-md", cur ? "bg-gold/15 text-fg" : "text-muted hover:text-fg")}
                    >
                      <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs transition-colors", done ? "border-gold bg-gold text-gold-fg" : cur ? "border-gold text-gold" : "border-line-strong")}>
                        {done ? <Check aria-hidden className="size-3.5" /> : i + 1}
                      </span>
                      <span className={cn(!cur && "max-lg:sr-only")}>{s}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 hidden rounded-md border border-line bg-surface p-4 text-sm lg:block">
              <p className="mb-1 text-xs uppercase tracking-[0.16em] text-muted">Live estimate</p>
              <p className="font-display text-3xl tabular">{money(live.perPersonPerDayUsd, prefs.currency)}</p>
              <p className="text-muted">per person per day</p>
            </div>
          </nav>

          {/* Step panel */}
          <div className="flex min-h-[560px] flex-col p-5 sm:p-9 lg:p-12">
            {prefilled && (
              <div className="mb-8 rounded-lg border border-gold/30 bg-gold/5 p-4">
                <p className="flex items-center gap-2 text-sm font-medium text-gold">
                  <Check aria-hidden className="size-4" /> We&apos;ve filled in your search. Pick a style to finish, or tap a detail to change it.
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Your search">
                  {summaryChips.map((c) => (
                    <li key={c.step}>
                      <button
                        type="button"
                        onClick={() => go(c.step)}
                        aria-label={`Edit: ${c.label}`}
                        className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm transition-colors hover:border-gold hover:text-gold"
                      >
                        {c.label}
                        <Pencil aria-hidden className="size-3 opacity-50 transition-opacity group-hover:opacity-100" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="relative flex-1">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: reduce ? 0 : dir * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : dir * -24, transition: { duration: 0.14 } }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                    Step {step + 1} of {STEPS.length}
                  </p>
                  <h2 ref={heading} tabIndex={-1} className="mt-3 font-display text-4xl outline-none sm:text-5xl">
                    {["Where would you like to go?", "How long are you staying?", "Who are you travelling with?", "What do you love?", "What is your estimated budget?", "What is your travel style?"][step]}
                  </h2>
                  <div className="mt-8">{renderStep()}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
              <Button variant="ghost" onClick={() => go(step - 1)} disabled={step === 0}>
                <ArrowLeft aria-hidden className="size-4" /> Back
              </Button>
              <Button onClick={next} disabled={!valid} size="lg">
                {step === STEPS.length - 1 ? (
                  <>
                    <Sparkles aria-hidden className="size-5" /> Generate itinerary
                  </>
                ) : (
                  <>
                    Continue <ArrowRight aria-hidden className="size-5" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {saved.length > 0 && phase !== "generating" && (
        <section aria-labelledby={`${uid}-saved`} className="mt-14">
          <h3 id={`${uid}-saved`} className="font-display text-3xl">
            Saved on this device
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {saved.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-4">
                <button type="button" onClick={() => openSaved(p)} className="min-w-0 text-left">
                  <span className="block truncate font-medium">{p.headline}</span>
                  <span className="text-sm text-muted">
                    {money(p.estimate.totalUsd, p.prefs.currency)} est. · {new Date(p.generatedAt).toLocaleDateString()}
                  </span>
                </button>
                <button type="button" onClick={() => persist(saved.filter((s) => s.id !== p.id))} aria-label={`Delete saved plan: ${p.headline}`} className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-danger/10 hover:text-danger">
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <div>
            <div role="radiogroup" aria-label="Destination" className="grid gap-3 sm:grid-cols-2">
              {DEST_OPTIONS.map((o) => (
                <ChoiceCard key={o.v} selected={prefs.destination === o.v} onClick={() => set("destination", o.v)} title={o.t} desc={o.d} />
              ))}
            </div>
            {prefs.destination === "custom" && (
              <div className="mt-5">
                <label htmlFor={`${uid}-custom`} className="mb-2 block text-sm font-medium">
                  Which destination?
                </label>
                <input
                  id={`${uid}-custom`}
                  value={prefs.customDestination ?? ""}
                  onChange={(e) => set("customDestination", e.target.value.slice(0, 60))}
                  placeholder="e.g. Varanasi, Udaipur, Rishikesh"
                  className="min-h-12 w-full rounded-full border border-line-strong bg-surface px-5 text-base outline-none transition-[border-color,box-shadow] focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)] sm:text-sm"
                />
                <p className="mt-2 text-sm text-muted">The demo planner has curated data for the Golden Triangle region only, so it will start from there and our team can tailor the rest.</p>
              </div>
            )}
          </div>
        );
      case 1:
        return (
          <div className="space-y-8">
            <Stepper label="days" value={prefs.days} min={1} max={14} onChange={(v) => set("days", v)} unit={prefs.days === 1 ? "day" : "days"} />
            <div>
              <label htmlFor={`${uid}-days`} className="sr-only">
                Number of days
              </label>
              <input id={`${uid}-days`} type="range" min={1} max={14} value={prefs.days} onChange={(e) => set("days", Number(e.target.value))} className="h-11 w-full cursor-pointer accent-[var(--gold)]" />
              <div className="flex justify-between text-xs text-muted tabular">
                <span>1</span>
                <span>7</span>
                <span>14</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {[3, 4, 5, 7, 10].map((d) => (
                <button key={d} type="button" aria-pressed={prefs.days === d} onClick={() => set("days", d)} className={cn("min-h-10 rounded-full border px-4 text-sm transition-colors", prefs.days === d ? "border-gold bg-gold/15 text-gold" : "border-line-strong hover:border-gold/60")}>
                  {d} days
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8">
            <div role="radiogroup" aria-label="Travelling with" className="grid gap-3 sm:grid-cols-2">
              {TRAVELERS.map((o) => (
                <ChoiceCard
                  key={o.v}
                  selected={prefs.travelerType === o.v}
                  onClick={() => setPrefs((p) => ({ ...p, travelerType: o.v, travelerCount: DEFAULT_TRAVELER_COUNT[o.v] }))}
                  title={o.t}
                  desc={o.d}
                  icon={o.icon}
                />
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Number of travellers</p>
              <Stepper label="travellers" value={prefs.travelerCount} min={1} max={30} onChange={(v) => set("travelerCount", v)} />
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <div role="group" aria-label="Interests" className="grid gap-3 sm:grid-cols-2">
              {INTERESTS.map((o) => {
                const on = prefs.interests.includes(o.v);
                return (
                  <ChoiceCard
                    key={o.v}
                    role="checkbox"
                    selected={on}
                    onClick={() => set("interests", on ? prefs.interests.filter((i) => i !== o.v) : [...prefs.interests, o.v])}
                    title={o.l}
                    icon={on ? <Check aria-hidden className="size-5" /> : undefined}
                  />
                );
              })}
            </div>
            {!valid && <p role="alert" className="mt-4 text-sm text-danger">Pick at least one interest so we can shape the days.</p>}
          </div>
        );
      case 4:
        return (
          <div className="space-y-7">
            <div className="flex flex-wrap gap-3">
              <div className="flex min-w-0 flex-1 items-center rounded-full border border-line-strong bg-surface pl-5 transition-[border-color,box-shadow] focus-within:border-gold focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)] sm:max-w-xs">
                <span aria-hidden className="text-muted">
                  {CURRENCY_SYMBOL[prefs.currency]}
                </span>
                <label htmlFor={`${uid}-bud`} className="sr-only">
                  Budget amount
                </label>
                <input
                  id={`${uid}-bud`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={50}
                  value={prefs.budget || ""}
                  onChange={(e) => set("budget", Math.max(0, Number(e.target.value)))}
                  className="tabular min-h-14 w-full bg-transparent px-2 text-2xl outline-none"
                />
              </div>
              <label htmlFor={`${uid}-cur`} className="sr-only">
                Currency
              </label>
              <select
                id={`${uid}-cur`}
                value={prefs.currency}
                onChange={(e) => {
                  // site-wide: the render-time sync above converts the budget
                  setSiteCurrency(e.target.value as Currency);
                }}
                className="min-h-14 cursor-pointer rounded-full border border-line-strong bg-surface px-5 outline-none focus:border-gold"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <Toggle
              label="Budget applies to"
              value={prefs.budgetMode}
              onChange={(v) => set("budgetMode", v as TripPreferences["budgetMode"])}
              options={[
                { v: "per-person", l: "Per person" },
                { v: "total", l: "Total trip" },
              ]}
            />
            <div>
              <p className="mb-2 text-sm font-medium">Quick range</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { l: "Lean", usd: 60 },
                  { l: "Balanced", usd: 130 },
                  { l: "Generous", usd: 250 },
                  { l: "No limits", usd: 450 },
                ].map((r) => {
                  const perPerson = r.usd * prefs.days;
                  const value = Math.round((prefs.budgetMode === "per-person" ? perPerson : perPerson * prefs.travelerCount) * FX[prefs.currency] / 10) * 10;
                  return (
                    <button key={r.l} type="button" onClick={() => set("budget", value)} className="min-h-10 rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-gold">
                      {r.l} · {CURRENCY_SYMBOL[prefs.currency]}
                      {value.toLocaleString("en-US")}
                    </button>
                  );
                })}
              </div>
            </div>
            <p aria-live="polite" className="flex gap-3 rounded-md bg-surface-2 p-4 text-sm text-muted">
              <Wallet aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                About <strong className="tabular text-fg">{money(live.perPersonPerDayUsd, prefs.currency)}</strong> per person per day. {live.advice}
              </span>
            </p>
          </div>
        );
      default:
        return (
          <div role="radiogroup" aria-label="Travel style" className="grid gap-3 sm:grid-cols-2">
            {STYLES.map((o) => (
              <ChoiceCard key={o.v} selected={prefs.style === o.v} onClick={() => set("style", o.v)} title={STYLE_LABEL[o.v]} desc={o.d} icon={o.icon} />
            ))}
          </div>
        );
    }
  }
}
