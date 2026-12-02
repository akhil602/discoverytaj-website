"use client";

import Image from "next/image";
import Link from "@/components/common/Link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin, MessageCircle, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/config/site";
import { buttonClass } from "@/components/common/Button";
import { cn } from "@/lib/cn";

interface Chapter {
  title: string;
  label: string;
  text: string;
}

/** Seconds each chapter stays on screen before the next one opens by itself. */
const CHAPTER_SECONDS = 8;

/** Written as passport stamps. Every fact comes from the published About copy; the voice is Harry's. */
const chapters: Chapter[] = [
  {
    label: "The map",
    title: "A tour executive with a restless map",
    text: "Before there was a company, there was a job I loved: tour executive. For years I walked India one place at a time, and every city I learned became another pin on a map I carried in my head.",
  },
  {
    label: "The guests",
    title: "Travellers from everywhere",
    text: "On those trips I met people from many different countries. Their questions were all different, but the answer behind them was the same: nobody wanted a checklist. They wanted a story to carry home.",
  },
  {
    label: "The nudge",
    title: "Friends kept saying the same thing",
    text: "My friends and colleagues kept suggesting it: take what you have learned and build a travel company of your own. I heard it often enough to take it seriously.",
  },
  {
    label: "The name",
    title: "Born in the shadow of the Taj",
    text: "With my business partner I started the company and called it Discovery Taj. Our aim was simple: to give every service a traveller needs, so a tour is full of memories and free of loose ends.",
  },
  {
    label: "Today",
    title: "Guests who keep coming back",
    text: "Today I have repeat guests from all over the world, and that is the best review I know. Our head office is in Agra, with associate offices in Khajuraho, Varanasi and Rajasthan.",
  },
];

const specialities = [
  { label: "Same Day Agra Tours", href: "/tours/?category=day-tour" },
  { label: "Golden Triangle Tours", href: "/tours/?category=golden-triangle" },
  { label: "Rajasthan Tours", href: "/tours/?category=rajasthan" },
  { label: "Wildlife Adventure Tours", href: "/tours/?category=wildlife" },
];

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Harry, I'd like to plan a journey with Discovery Taj.")}`;

function loader({ width }: { src: string; width: number }) {
  return width <= 640 ? "/images/harry-w640.webp" : "/images/harry-w1200.webp";
}

/** A round passport stamp that turns to the new chapter number each time the story moves on. */
function Stamp({ n, label, reduce }: { n: number; label: string; reduce: boolean }) {
  return (
    <motion.div
      key={n}
      aria-hidden
      className="relative grid size-24 shrink-0 place-items-center rounded-full border-2 border-gold/60 text-gold sm:size-28"
      {...(reduce ? {} : { initial: { rotate: -40, scale: 1.25, opacity: 0 }, animate: { rotate: -8, scale: 1, opacity: 1 }, transition: { type: "spring", stiffness: 260, damping: 18 } })}
      style={reduce ? { rotate: -8 } : undefined}
    >
      <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/50" />
      <span className="text-center leading-none">
        <span className="block text-[0.6rem] font-medium uppercase tracking-[0.22em]">Stamp</span>
        <span className="mt-1 block font-display text-4xl">{String(n).padStart(2, "0")}</span>
        <span className="mt-1 block text-[0.6rem] font-medium uppercase tracking-[0.18em]">{label}</span>
      </span>
    </motion.div>
  );
}

export function MeetHarry() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const holding = useRef(false);
  const reduce = !!useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const c = chapters[active];
  const auto = playing && !reduce;

  // Auto-advance: fill the progress bar over CHAPTER_SECONDS, then open the next chapter. Hovering or focusing the panel holds it still.
  useEffect(() => {
    const el = bar.current;
    if (el) el.style.transform = "scaleX(0)";
    if (!auto) return;
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      if (!holding.current) elapsed += now - last;
      last = now;
      const p = Math.min(elapsed / (CHAPTER_SECONDS * 1000), 1);
      if (el) el.style.transform = `scaleX(${p})`;
      if (p >= 1) setActive((a) => (a + 1) % chapters.length);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, auto]);

  const go = (i: number, focus = false) => {
    const n = (i + chapters.length) % chapters.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); }
  };

  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="harry-title">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <div className="relative mx-auto max-w-sm">
            <div aria-hidden className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-gold/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/50 bg-surface shadow-e3">
              <Image loader={loader} src="/images/harry.webp" alt="Harry, co-founder of Discovery Taj, in a Discovery Taj polo shirt" fill sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover object-top" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-xl border border-gold/40 bg-bg/95 px-5 py-3 text-center shadow-e2 backdrop-blur">
              <p className="font-display text-2xl">Harry</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Founder &middot; Discovery Taj</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Meet the founder</p>
          <h2 id="harry-title" className="mt-4 font-display text-h2">
            One passport, five <span className="italic text-gold">stamps</span>
          </h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted">I&apos;m Harry, and this is how a tour executive with a restless map ended up starting Discovery Taj.</p>

          <div className="mt-10 grid gap-8 md:grid-cols-[13rem_1fr]">
            <div role="tablist" aria-label="Harry's story" aria-orientation="vertical" className="relative flex gap-2 overflow-x-auto md:flex-col md:gap-0 md:overflow-visible">
              <span aria-hidden className="absolute bottom-3 left-[15px] top-3 hidden w-px bg-line-strong md:block" />
              <span
                aria-hidden
                className="absolute left-[15px] top-3 hidden w-px origin-top bg-gold md:block"
                style={{ height: "calc(100% - 1.5rem)", transform: `scaleY(${active / (chapters.length - 1)})`, transition: reduce ? undefined : "transform 600ms cubic-bezier(0.22,1,0.36,1)" }}
              />
              {chapters.map((ch, i) => (
                <button
                  key={ch.label}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`harry-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="harry-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn("relative flex min-h-12 shrink-0 items-center gap-3 rounded-full px-2 py-2 text-left text-sm transition-colors md:rounded-md", active === i ? "text-fg" : "text-muted hover:text-fg")}
                >
                  <span className={cn("relative z-10 grid size-8 shrink-0 place-items-center rounded-full border text-xs font-medium transition-colors", i <= active ? "border-gold bg-gold text-gold-fg" : "border-line-strong bg-bg")}>{i + 1}</span>
                  <span className="whitespace-nowrap md:whitespace-normal">{ch.label}</span>
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id="harry-panel"
              aria-labelledby={`harry-tab-${active}`}
              aria-live={auto ? "off" : "polite"}
              onPointerEnter={() => { holding.current = true; }}
              onPointerLeave={() => { holding.current = false; }}
              onFocus={() => { holding.current = true; }}
              onBlur={() => { holding.current = false; }}
              className="relative min-h-[22rem] overflow-hidden rounded-xl border border-line bg-surface p-7 pb-20 shadow-e2 sm:p-9 sm:pb-20"
            >
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Chapter {active + 1} of {chapters.length}</p>
                  <div className="mt-3 flex items-center justify-between gap-5">
                    <h3 className="font-display text-3xl leading-tight sm:text-4xl">{c.title}</h3>
                    <Stamp n={active + 1} label={c.label} reduce={reduce} />
                  </div>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{c.text}</p>
                </motion.div>
              </AnimatePresence>

              {!reduce && (
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-7 pb-4 sm:px-9">
                  <div aria-hidden className="h-0.5 flex-1 overflow-hidden rounded-full bg-line-strong">
                    <div ref={bar} className="h-full origin-left scale-x-0 bg-gold" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause the story" : "Play the story"}
                    className="grid size-11 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-gold hover:text-gold"
                  >
                    {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">What Harry&apos;s team specialises in</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {specialities.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-gold hover:text-gold">
                    {s.label} <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.22em] text-gold">Where to find us</p>
            <ul className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
              {["Agra (head office)", ...site.associateOffices].map((o) => (
                <li key={o} className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden className="size-4 text-gold" /> {o}
                </li>
              ))}
            </ul>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={cn(buttonClass("primary", "lg"), "mt-8")}>
              <MessageCircle aria-hidden className="size-5" /> Plan your journey with Harry&apos;s team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
