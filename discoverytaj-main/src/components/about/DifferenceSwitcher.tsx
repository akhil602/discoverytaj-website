"use client";

import { motion, useReducedMotion } from "motion/react";
import { Compass, Hotel, Sunrise, BookOpen, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/common/primitives";
import { cn } from "@/lib/cn";

const pillars: { title: string; icon: LucideIcon; ordinary: string; ours: string }[] = [
  { title: "Dawn-First Timing", icon: Sunrise, ordinary: "Arrive mid-morning with every other coach: long queues, crowds in your frame and harsh midday light.", ours: "At the gates before first light. The Taj turns pearl-grey to molten gold while the world still sleeps." },
  { title: "Born-and-Raised Storytellers", icon: BookOpen, ordinary: "Rehearsed scripts from guides who rotate from city to city and recite the same facts.", ours: "Storytellers born and raised here, who know the lanes, the families and the legends first-hand." },
  { title: "Palace & Boutique Stays", icon: Hotel, ordinary: "Standard hotel corridors by the highway, indistinguishable from any other city.", ours: "Candlelit courtyards, carved jharokha balconies and aristocratic warmth in handpicked heritage stays." },
  { title: "Zero-Rush Bespoke Pacing", icon: Compass, ordinary: "A fixed schedule and a long list of stops, each ticked off in the same forty minutes.", ours: "Your pace, your private car. Linger where it moves you and skip what doesn't." },
];

const modes = [
  { id: "ordinary", label: "Ordinary Group Tours" },
  { id: "ours", label: "The Discovery Taj Way" },
] as const;

export function DifferenceSwitcher() {
  const [mode, setMode] = useState<"ordinary" | "ours">("ours");
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + modes.length) % modes.length;
    setMode(modes[n].id);
    refs.current[n]?.focus();
  };

  return (
    <section className="py-20 sm:py-28" aria-labelledby="diff-title">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="The Discovery Taj difference" title={<span id="diff-title">Same monuments. <span className="italic text-gold">Different</span> journey.</span>} lead="Switch between the two ways of seeing India across four pillars." />

        <div role="tablist" aria-label="Compare tour styles" className="relative mx-auto mt-10 grid w-full max-w-xl grid-cols-2 rounded-full border border-line-strong bg-surface p-1">
          <motion.span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gold"
            animate={{ x: mode === "ours" ? "100%" : "0%" }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
          />
          {modes.map((m, i) => (
            <button
              key={m.id}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`diff-tab-${m.id}`}
              aria-selected={mode === m.id}
              aria-controls="diff-panel"
              tabIndex={mode === m.id ? 0 : -1}
              onClick={() => setMode(m.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn("relative min-h-12 rounded-full px-3 text-sm font-medium transition-colors sm:text-base", mode === m.id ? "text-gold-fg" : "text-muted hover:text-fg")}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="diff-panel" aria-labelledby={`diff-tab-${mode}`} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <motion.article
              key={`${p.title}-${mode}`}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.06 }}
              className={cn("flex flex-col rounded-xl border p-7 shadow-e1", mode === "ours" ? "border-gold/50 bg-gold/[0.07]" : "border-line bg-surface")}
            >
              <p.icon aria-hidden className={cn("size-8", mode === "ours" ? "text-gold" : "text-muted")} />
              <h3 className="mt-6 font-display text-2xl">{p.title}</h3>
              <p className="mt-3 text-muted">{mode === "ours" ? p.ours : p.ordinary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
