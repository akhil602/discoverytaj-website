"use client";

import Image from "next/image";
import Link from "@/components/common/Link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "@/config/site";
import { buttonClass } from "@/components/common/Button";
import { cn } from "@/lib/cn";

interface Chapter {
  title: string;
  label: string;
  text: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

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

/** Screen heights of scrolling each chapter gets while the story is pinned. */
const VH_PER_CHAPTER = 75;

function loader({ width }: { src: string; width: number }) {
  return width <= 640 ? "/images/harry-w640.webp" : "/images/harry-w1200.webp";
}

/** A round passport stamp that thumps down onto the photo each time the chapter changes. */
function Stamp({ n, label, reduce, className }: { n: number; label: string; reduce: boolean; className?: string }) {
  return (
    <motion.div
      key={n}
      aria-hidden
      className={cn("relative grid size-24 place-items-center rounded-full border-2 border-gold/70 bg-bg/90 text-gold shadow-e2 backdrop-blur sm:size-28", className)}
      {...(reduce ? { style: { rotate: -10 } } : { initial: { rotate: -50, scale: 1.5, opacity: 0 }, animate: { rotate: -10, scale: 1, opacity: 1 }, transition: { type: "spring", stiffness: 300, damping: 16 } })}
    >
      <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/50" />
      <span className="relative text-center leading-none">
        <span className="block text-[0.6rem] font-medium uppercase tracking-[0.22em]">Stamp</span>
        <span className="mt-1 block font-display text-4xl [font-variant-numeric:lining-nums]">{String(n).padStart(2, "0")}</span>
        <span className="mt-1 block text-[0.58rem] font-medium uppercase tracking-[0.16em]">{label}</span>
      </span>
    </motion.div>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-gold/30" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/50 bg-surface shadow-e3">
        <Image loader={loader} src="/images/harry.webp" alt="Harry, founder of Discovery Taj, in a Discovery Taj polo shirt" fill sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
      <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-xl border border-gold/40 bg-bg/95 px-5 py-3 text-center shadow-e2 backdrop-blur">
        <p className="font-display text-2xl">Harry</p>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Founder &middot; Discovery Taj</p>
      </div>
    </div>
  );
}

/** Desktop: the story is pinned and the scroll wheel turns its pages. */
function PinnedStory({ reduce }: { reduce: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 18, reduce ? 0 : -18]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(chapters.length - 1, Math.max(0, Math.floor(v * chapters.length * 0.9999)))));

  const c = chapters[active];
  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + ((i + 0.5) / chapters.length) * scrollable, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div ref={track} className="relative hidden lg:block" style={{ height: `${chapters.length * VH_PER_CHAPTER + 25}vh` }}>
      <div className="sticky top-24 grid h-[calc(100svh-8rem)] grid-cols-[0.8fr_1.2fr] items-center gap-20">
        <motion.div style={{ y: photoY }} className="relative">
          <Portrait />
          <div className="absolute -right-6 -top-6">
            <Stamp n={active + 1} label={c.label} reduce={reduce} />
          </div>
        </motion.div>

        <div>
          <div aria-live="polite" className="relative min-h-[19rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -28, transition: { duration: 0.18 } }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <p aria-hidden className="font-display text-[8rem] leading-[0.8] text-gold/25 [font-variant-numeric:lining-nums]">{String(active + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-gold">Chapter {active + 1} of {chapters.length} &middot; {c.label}</p>
                <h3 className="mt-3 max-w-[18ch] font-display text-5xl leading-[1.05]">{c.title}</h3>
                <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-muted">{c.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* route: fills as you scroll; each stop can be clicked */}
          <div className="relative mt-12">
            <div aria-hidden className="absolute left-10 right-10 top-4 h-px bg-line-strong" />
            <motion.div aria-hidden className="absolute left-10 right-10 top-4 h-px origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
            <ol className="relative flex justify-between">
              {chapters.map((ch, i) => (
                <li key={ch.label}>
                  <button type="button" onClick={() => jump(i)} aria-current={i === active} aria-label={`Chapter ${i + 1}: ${ch.label}`} className="group flex w-20 flex-col items-center gap-2">
                    <span className={cn("grid size-8 place-items-center rounded-full border text-xs font-medium transition-[background-color,border-color,transform] duration-300", i <= active ? "border-gold bg-gold text-gold-fg" : "border-line-strong bg-bg", i === active && "scale-125")}>{i + 1}</span>
                    <span className={cn("text-xs transition-colors", i === active ? "text-fg" : "text-muted group-hover:text-fg")}>{ch.label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <p aria-hidden className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted">
            <ArrowDown className={cn("size-4 text-gold", !reduce && "animate-float")} /> {active < chapters.length - 1 ? "Keep scrolling to turn the page" : "That is the story so far"}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Phones and tablets: no pinning, each chapter is a card that rises into view. */
function StackedStory({ reduce }: { reduce: boolean }) {
  return (
    <div className="lg:hidden">
      <Portrait />
      <ol className="mt-14 space-y-6">
        {chapters.map((ch, i) => (
          <motion.li
            key={ch.label}
            className="relative rounded-xl border border-line bg-surface p-6 shadow-e2"
            {...(reduce ? {} : { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -15% 0px" }, transition: { duration: 0.6, ease: EASE } })}
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Stamp {String(i + 1).padStart(2, "0")} &middot; {ch.label}</p>
            <h3 className="mt-2 font-display text-3xl leading-tight">{ch.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{ch.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function MeetHarry() {
  const reduce = !!useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="harry-title">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Meet the founder</p>
          <h2 id="harry-title" className="mt-4 font-display text-h2">
            One passport, five <span className="italic text-gold">stamps</span>
          </h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted">I&apos;m Harry, and this is how a tour executive with a restless map ended up starting Discovery Taj.</p>
        </div>

        <div className="mt-12 lg:mt-8">
          <PinnedStory reduce={reduce} />
          <StackedStory reduce={reduce} />
        </div>

        <div className="mt-16 lg:mt-8">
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
    </section>
  );
}
