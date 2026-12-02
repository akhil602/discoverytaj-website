"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Moon, Pause, Play, Sparkles, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useVisibleFlag } from "@/hooks/useVisibleFlag";
import { EASE_OUT } from "@/components/common/Reveal";
import { ButtonLink } from "@/components/common/Button";
import { img, type ImageKey } from "@/config/images";
import imageLoader from "@/lib/imageLoader";
import { SafeImage } from "@/components/common/SafeImage";
import { cn } from "@/lib/cn";
import { setTheme, useTheme } from "@/lib/theme";
import { HeroSearch } from "./HeroSearch";

type Slide = { key: ImageKey; place: string; focal?: string };
/** Sunrise set: daylight and golden-hour photographs only. */
const DAY_SLIDES: Slide[] = [
  { key: "hero-taj-sunset", place: "Taj Mahal, Agra", focal: "50% 50%" },
  { key: "hero-red-fort", place: "Red Fort, Delhi", focal: "50% 40%" },
  { key: "hero-amber", place: "Amber Fort, Jaipur", focal: "50% 55%" },
  { key: "hero-humayun", place: "Humayun's Tomb, Delhi", focal: "50% 45%" },
];
/** Night set: floodlit and blue-hour photographs only. */
const NIGHT_SLIDES: Slide[] = [
  { key: "hero-taj-sunrise", place: "Taj Mahal, Agra", focal: "50% 55%" },
  { key: "hero-night-amber", place: "Amber Fort, Jaipur", focal: "50% 40%" },
  { key: "hero-night-humayun", place: "Humayun's Tomb, Delhi", focal: "50% 40%" },
  { key: "hero-night-red-fort", place: "Red Fort, Delhi", focal: "50% 35%" },
];
const SLIDE_MS = 7000;

function Words({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={className} aria-hidden>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0.3 : 0.95, delay: reduce ? 0 : delay + i * 0.09, ease: EASE_OUT }}
          >
            {w}
            {i < text.split(" ").length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const theme = useTheme();
  const day = theme === "light";
  const slides = day ? DAY_SLIDES : NIGHT_SLIDES;
  const [index, setIndex] = useState(0);
  const [seenTheme, setSeenTheme] = useState(theme);
  if (seenTheme !== theme) {
    // New time of day: start on its signature photograph.
    setSeenTheme(theme);
    setIndex(0);
  }
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  useVisibleFlag(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [playing, inView, reduce, slides.length]);

  // Fetch and decode the next slide ahead of the cross-fade, so the swap never waits on the network or a large decode on the main thread.
  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const next = slides[(index + 1) % slides.length];
    const el = new Image();
    el.src = imageLoader({ src: img(next.key).src, width: Math.ceil(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2)) });
    el.decode?.().catch(() => {});
  }, [index, playing, inView, reduce, slides]);

  const slide = slides[index];

  return (
    <section ref={ref} data-theme={day ? "light" : "dark"} aria-labelledby="hero-title" className={cn("vt-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden transition-colors duration-[1400ms]", day ? "bg-[#faf6ee] text-[#14161c]" : "bg-[#0b0d12] text-white")}>
      {/* Cinematic image layer */}
      <div className={cn("parallax-hero absolute inset-x-0 -top-[8%] bottom-[-8%] -z-20 transition-[filter] duration-[1400ms] will-change-transform lg:left-[22%]", day ? "brightness-[1.08] contrast-[1.04] saturate-[1.15]" : "")}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.key}
            className="absolute inset-0 animate-kenburns"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <SafeImage name={slide.key} focal={slide.focal} priority={index === 0} sizes="100vw" alt="" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Blends the left edge of the photo into the page colour. A static overlay replaces a costly mask on the moving layer. */}
      <div aria-hidden className={cn("absolute inset-y-0 left-0 -z-10 hidden w-[52%] transition-opacity duration-[1400ms] lg:block", day ? "opacity-0" : "opacity-100")} style={{ backgroundImage: "linear-gradient(90deg,#0b0d12 0%,#0b0d12 42%,transparent 100%)" }} />
      {/* Legibility + atmosphere */}
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-black/35 transition-opacity duration-[1400ms] lg:hidden", day ? "opacity-0" : "opacity-100")} />
      <div aria-hidden className={cn("absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(11,13,18,0.78)_0%,rgba(11,13,18,0.4)_42%,transparent_72%)] transition-opacity duration-[1400ms] lg:block", day ? "opacity-0" : "opacity-100")} />
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,13,18,0.62)_0%,rgba(11,13,18,0.18)_38%,rgba(11,13,18,0.55)_72%,var(--bg)_100%)] transition-opacity duration-[1400ms]", day ? "opacity-0" : "opacity-100")} />
      {/* Sunrise: photographs stay vivid; cream appears only behind the words and at the page edge. */}
      <div aria-hidden className={cn("absolute inset-y-0 left-0 -z-10 hidden w-[72%] transition-opacity duration-[1400ms] lg:block", day ? "opacity-100" : "opacity-0")} style={{ backgroundImage: "linear-gradient(90deg,#faf6ee 0%,rgba(250,246,238,0.94) 40%,rgba(250,246,238,0.6) 62%,transparent 100%)" }} />
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-[#faf6ee]/50 transition-opacity duration-[1400ms] lg:hidden", day ? "opacity-100" : "opacity-0")} />
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(250,246,238,0.6)_0%,rgba(250,246,238,0)_26%,rgba(250,246,238,0)_62%,#faf6ee_100%)] transition-opacity duration-[1400ms]", day ? "opacity-100" : "opacity-0")} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_20%_90%,color-mix(in_oklab,var(--gold)_18%,transparent),transparent_70%)] mix-blend-screen" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 sm:pb-14 lg:pb-24 lg:pt-36">
        <div className="grid items-end gap-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
              className={cn("mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-700", day ? "border-[#14161c]/15 bg-white text-[#14161c]" : "border-white/20 bg-black/30 text-white/90")}
            >
              <Sparkles aria-hidden className="size-3.5 text-gold" /> AI-planned journeys across India
            </motion.p>

            <h1 id="hero-title" className={cn("font-display text-display text-balance transition-colors duration-700", day ? "text-[#14161c]" : "text-white")}>
              <span className="sr-only">Imagine India. We&apos;ll Design the Journey.</span>
              <Words text="Imagine India." delay={0.1} />
              <br />
              <Words text="We'll Design the Journey." delay={0.35} className={day ? "italic text-[#6b4f1e]" : "italic text-gradient [text-shadow:none]"} />
            </h1>

            <p className={cn("mt-5 max-w-[52ch] text-lg transition-colors duration-700 sm:text-xl", day ? "text-[#3a3d48]" : "text-white/80")}>
              Explore extraordinary journeys across India, intelligently designed around your interests, travel style, and pace.
            </p>

            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <ButtonLink href="/tours/" size="lg" variant="glass" className={day ? "!text-[#14161c] border-[#14161c]/15 !bg-white shadow-e2 hover:!bg-white/80" : "!text-white border-white/20 bg-black/25 hover:bg-white/15"}>
                Explore Tours
              </ButtonLink>
            </motion.div>
          </div>
        </div>

        {/* On the first screen, directly over the photograph */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE_OUT }}
          className="mt-6"
        >
          <HeroSearch dropUp className={day ? "!bg-white !backdrop-blur-none !shadow-e3 border border-[#14161c]/10" : undefined} />
        </motion.div>

        <div className={cn("mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm", day ? "text-[#3a3d48]" : "text-white/70")}>
          <div className="flex items-center gap-3">
            {!reduce && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause background slideshow" : "Play background slideshow"}
                className={cn("grid size-11 place-items-center rounded-full border transition-colors", day ? "border-[#14161c]/15 bg-white hover:bg-white/70" : "border-white/20 bg-black/30 hover:bg-white/15")}
              >
                {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              </button>
            )}
            <ul className="flex items-center gap-2" aria-label="Background photos">
              {slides.map((s, i) => (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${s.place}`}
                    aria-current={i === index}
                    className="group grid h-11 place-items-center px-1"
                  >
                    <span className={`block h-1 rounded-full transition-[width,background-color] duration-300 ${i === index ? "w-10 bg-gold" : "w-5 bg-white/40 group-hover:bg-white/70"}`} />
                  </button>
                </li>
              ))}
            </ul>
            <span className="hidden sm:inline" aria-live="off">
              {slide.place}
            </span>
          </div>
          <div role="group" aria-label="Time of day" className={cn("ml-auto flex rounded-full border p-1 backdrop-blur-sm", day ? "border-[#14161c]/15 bg-white" : "border-white/20 bg-black/30")}>
            {([["light", "Sunrise", Sun], ["dark", "Night", Moon]] as const).map(([v, label, Icon]) => (
              <button
                key={v}
                type="button"
                aria-pressed={theme === v}
                onClick={() => setTheme(v)}
                className={cn("inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors", theme === v ? "bg-gold text-gold-fg" : day ? "text-[#3a3d48] hover:text-[#14161c]" : "text-white/80 hover:text-white")}
              >
                <Icon aria-hidden className="size-3.5" /> {label}
              </button>
            ))}
          </div>
          <a href="#featured" className={cn("hidden items-center gap-2 transition-colors sm:inline-flex", day ? "hover:text-[#14161c]" : "hover:text-white")}>
            Scroll <ArrowDown aria-hidden className="size-4 animate-float" />
          </a>
        </div>
      </div>
    </section>
  );
}
