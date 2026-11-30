"use client";

import { motion, useReducedMotion } from "motion/react";
import { CalendarDays, Sparkles, Wallet } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TypingDots } from "@/components/ai/TypingDots";

interface Plan {
  prompt: string;
  rows: { d: string; t: string; c: string }[];
  days: string;
  price: string;
}

/** Demo scenarios. The widget shows the next one on every loop. */
const PLANS: Plan[] = [
  {
    prompt: "5 days, couple, love photography",
    rows: [
      { d: "Day 1", t: "Delhi · Humayun's Tomb", c: "bg-gold" },
      { d: "Day 2", t: "Agra · Taj Mahal sunrise", c: "bg-rose" },
      { d: "Day 3", t: "Jaipur · Amber Fort", c: "bg-indigo" },
    ],
    days: "5 days",
    price: "est. from $640 pp",
  },
  {
    prompt: "3 days, family with kids, relaxed pace",
    rows: [
      { d: "Day 1", t: "Delhi · India Gate & Red Fort", c: "bg-gold" },
      { d: "Day 2", t: "Agra · Taj Mahal & Agra Fort", c: "bg-rose" },
      { d: "Day 3", t: "Fatehpur Sikri · back to Delhi", c: "bg-indigo" },
    ],
    days: "3 days",
    price: "est. from $420 pp",
  },
  {
    prompt: "4 days, foodies, street food and markets",
    rows: [
      { d: "Day 1", t: "Old Delhi · Chandni Chowk food walk", c: "bg-gold" },
      { d: "Day 2", t: "Agra · Taj Mahal & Mughlai dinner", c: "bg-rose" },
      { d: "Day 3", t: "Jaipur · bazaars & thali lunch", c: "bg-indigo" },
    ],
    days: "4 days",
    price: "est. from $520 pp",
  },
  {
    prompt: "6 days, history lovers, forts and palaces",
    rows: [
      { d: "Day 1", t: "Delhi · Qutub Minar & Red Fort", c: "bg-gold" },
      { d: "Day 2", t: "Agra · Fort & Itimad-ud-Daulah", c: "bg-rose" },
      { d: "Day 3", t: "Jaipur · City Palace & Jantar Mantar", c: "bg-indigo" },
    ],
    days: "6 days",
    price: "est. from $780 pp",
  },
  {
    prompt: "2 days, solo traveller, spiritual and culture",
    rows: [
      { d: "Day 1", t: "Mathura · Krishna Janmabhoomi", c: "bg-gold" },
      { d: "Day 2", t: "Vrindavan · Prem Mandir & ghats", c: "bg-rose" },
    ],
    days: "2 days",
    price: "est. from $190 pp",
  },
];

/** Decorative hero widget: loops a short, clearly demo-only "plan being drawn" animation. */
export function FloatingPlanner() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"typing" | "thinking" | "done">(reduce ? "done" : "typing");
  const [planIndex, setPlanIndex] = useState(0);
  const plan = PLANS[planIndex];
  const [chars, setChars] = useState(reduce ? plan.prompt.length : 0);
  const rootRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef(0); // index of the plan the next loop will show; survives scroll-away restarts
  // The typing loop re-renders every ~55ms, so it only runs while the widget is actually on screen
  // (display:none on mobile and scrolled-away states never intersect).
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !active) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(() => !cancelled && fn(), ms));

    const run = () => {
      const next = nextRef.current;
      nextRef.current = (next + 1) % PLANS.length;
      const len = PLANS[next].prompt.length;
      setPlanIndex(next);
      setPhase("typing");
      setChars(0);
      for (let i = 1; i <= len; i++) later(() => setChars(i), 55 * i);
      later(() => setPhase("thinking"), 55 * len + 300);
      later(() => setPhase("done"), 55 * len + 1700);
      later(run, 55 * len + 1700 + 6500);
    };
    later(run, 1800);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reduce, active]);

  return (
    <div
      ref={rootRef}
      className="glass-lite relative w-full max-w-md animate-float justify-self-end rounded-xl p-5 text-fg shadow-e3 xl:ml-auto"
      aria-label="Illustration of the AI Trip Planner (demo)"
      role="img"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-medium">
          <span className="grid size-7 place-items-center rounded-full bg-gold text-gold-fg">
            <Sparkles aria-hidden className="size-3.5" />
          </span>
          AI Trip Planner
        </span>
        <span className="rounded-full border border-indigo/40 bg-indigo/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-indigo">Demo</span>
      </div>

      <div className="mt-4 rounded-md border border-line-strong bg-surface/70 px-4 py-3 text-sm">
        <span className="text-muted">“</span>
        {plan.prompt.slice(0, chars)}
        {phase === "typing" && <span aria-hidden className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-gold" />}
        <span className="text-muted">”</span>
      </div>

      <div className="mt-4 min-h-[188px]">
        {phase === "thinking" && (
          <div className="flex items-center gap-2 text-sm text-muted">
            <TypingDots label="Drafting itinerary" /> Drafting your itinerary
          </div>
        )}
        {phase === "done" && (
          <motion.ul key={planIndex} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }} className="space-y-2.5">
            {plan.rows.map((r) => (
              <motion.li
                key={r.d}
                variants={{ hidden: { opacity: 0, x: reduce ? 0 : -12 }, show: { opacity: 1, x: 0 } }}
                className="flex items-center gap-3 rounded-md border border-line bg-surface/70 px-3.5 py-2.5 text-sm"
              >
                <span className={`size-2.5 rounded-full ${r.c}`} aria-hidden />
                <span className="w-12 text-muted">{r.d}</span>
                <span className="font-medium">{r.t}</span>
              </motion.li>
            ))}
            <motion.li
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              className="flex items-center justify-between pt-2 text-sm text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays aria-hidden className="size-4" /> {plan.days}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet aria-hidden className="size-4" /> {plan.price}
              </span>
            </motion.li>
          </motion.ul>
        )}
      </div>
    </div>
  );
}
