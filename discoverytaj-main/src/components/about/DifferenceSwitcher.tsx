"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Compass, Hotel, Sunrise, BookOpen, X, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { SafeImage } from "@/components/common/SafeImage";
import type { ImageKey } from "@/config/images";
import { SectionHeading } from "@/components/common/primitives";
import { cn } from "@/lib/cn";

const pillars: { title: string; icon: LucideIcon; image: ImageKey; ordinary: string; ours: string }[] = [
  { title: "Dawn-First Timing", icon: Sunrise, image: "hero-taj-sunrise", ordinary: "Arrive mid-morning with every other coach: long queues, crowds in your frame and harsh midday light.", ours: "At the gates before first light. The Taj turns pearl-grey to molten gold while the world still sleeps." },
  { title: "Born-and-Raised Storytellers", icon: BookOpen, image: "why-local", ordinary: "Rehearsed scripts from guides who rotate from city to city and recite the same facts.", ours: "Storytellers born and raised here, who know the lanes, the families and the legends first-hand." },
  { title: "Palace & Boutique Stays", icon: Hotel, image: "city-palace", ordinary: "Standard hotel corridors by the highway, indistinguishable from any other city.", ours: "Candlelit courtyards, carved jharokha balconies and aristocratic warmth in handpicked heritage stays." },
  { title: "Zero-Rush Bespoke Pacing", icon: Compass, image: "why-flexible", ordinary: "A fixed schedule and a long list of stops, each ticked off in the same forty minutes.", ours: "Your pace, your private car. Linger where it moves you and skip what doesn't." },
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
          {pillars.map((p, i) =>
            mode === "ours" ? (
              <motion.article
                key={`${p.title}-ours`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.07 }}
                className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-xl border border-gold/50 shadow-e3"
              >
                <SafeImage name={p.image} alt="" sizes="(min-width: 1024px) 24vw, 90vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />
                <div className="relative p-6 text-white">
                  <span className="grid size-10 place-items-center rounded-full border border-gold/60 bg-black/30 text-gold backdrop-blur-sm">
                    <p.icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-3xl leading-tight">{p.title}</h3>
                  <p className="mt-3 flex gap-2.5 text-[0.95rem] leading-relaxed text-white/85">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-gold" /> {p.ours}
                  </p>
                </div>
              </motion.article>
            ) : (
              <motion.article
                key={`${p.title}-ordinary`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.07 }}
                className="flex min-h-[26rem] flex-col justify-end rounded-xl border border-dashed border-line-strong bg-fg/[0.03] p-6 grayscale"
              >
                <span className="grid size-10 place-items-center rounded-full border border-line-strong text-muted">
                  <X aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-medium text-muted">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted/80">{p.ordinary}</p>
              </motion.article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
