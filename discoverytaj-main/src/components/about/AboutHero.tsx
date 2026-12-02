"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { SafeImage } from "@/components/common/SafeImage";
import { buttonClass } from "@/components/common/Button";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const C = 100; // centre of the 200 x 200 motif
const ORIGIN = { transformOrigin: `${C}px ${C}px` };
const petals = Array.from({ length: 8 }, (_, i) => i * 45);
const star = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 === 0 ? 94 : 72;
  const a = (Math.PI * 2 * i) / 16 - Math.PI / 2;
  return `${(C + r * Math.cos(a)).toFixed(2)},${(C + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

const LINE_ONE = ["Born", "in", "the", "shadow"];
const LINE_TWO = ["of", "the"];

/** Pietra dura inspired inlay. Lines draw themselves in, then two rings turn in opposite directions with a small gold star orbiting. */
function InlayMotif({ reduce }: { reduce: boolean }) {
  const draw = (delay: number, duration = 1.8) =>
    reduce
      ? {}
      : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration, delay, ease: EASE } };
  const spin = (seconds: number, dir: 1 | -1) =>
    reduce ? {} : { animate: { rotate: 360 * dir }, transition: { duration: seconds, ease: "linear" as const, repeat: Infinity } };

  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="var(--gold)" strokeWidth="0.8" className="size-full" aria-hidden>
      <motion.g style={ORIGIN} {...spin(140, -1)}>
        <motion.polygon points={star} strokeLinejoin="round" {...draw(0.3, 2.2)} />
      </motion.g>
      <motion.g style={ORIGIN} {...spin(90, 1)}>
        <motion.circle cx={C} cy={C} r="98" strokeDasharray="1.5 4.5" {...draw(0.1, 2.4)} />
      </motion.g>
      {petals.map((deg, i) => (
        <g key={deg} transform={`rotate(${deg} ${C} ${C})`}>
          <motion.ellipse cx={C} cy={C - 52} rx="14" ry="30" strokeOpacity={0.55} {...draw(0.8 + i * 0.1)} />
        </g>
      ))}
      {/* orbiting star */}
      <motion.g style={ORIGIN} {...spin(26, 1)}>
        <circle cx={C} cy={C - 98} r="2.6" fill="var(--gold)" stroke="none" />
      </motion.g>
    </svg>
  );
}

function Chip({ label, className, delay, reduce }: { label: string; className: string; delay: number; reduce: boolean }) {
  return (
    <motion.div
      className={cn("absolute hidden items-center gap-1.5 rounded-full border border-gold/40 bg-bg/80 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-fg shadow-e2 backdrop-blur sm:inline-flex", className)}
      {...(reduce ? {} : { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.7, delay: 1.6 + delay, ease: EASE } })}
    >
      <motion.span
        className="inline-flex"
        {...(reduce ? {} : { animate: { y: [0, -5, 0] }, transition: { duration: 4 + delay, repeat: Infinity, ease: "easeInOut" as const } })}
      >
        <MapPin aria-hidden className="mr-1.5 size-3.5 text-gold" />
        {label}
      </motion.span>
    </motion.div>
  );
}

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Discovery Taj, I'd like help planning a journey.")}`;

export function AboutHero() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);

  const word = (i: number) =>
    reduce ? {} : { initial: { y: "110%" }, animate: { y: "0%" }, transition: { duration: 0.9, delay: 0.25 + i * 0.09, ease: EASE } };
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } };

  const renderWords = (words: string[], offset: number) =>
    words.map((w, i) => (
      <span key={`${w}-${i}`} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span className="inline-block" {...word(offset + i)}>
          {w}
        </motion.span>
      </span>
    ));

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div style={{ y: textY }}>
          <motion.p {...rise(0)} className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-gold">
            <motion.span
              aria-hidden
              className="block h-px w-10 origin-left bg-gold"
              {...(reduce ? {} : { initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { duration: 0.9, delay: 0.1, ease: EASE } })}
            />
            About Discovery Taj
          </motion.p>

          <h1 className="mt-5 font-display text-h1 leading-[1.08]" aria-label="Born in the shadow of the Taj Mahal">
            <span aria-hidden>
              {renderWords(LINE_ONE, 0)}
              <br />
              {renderWords(LINE_TWO, LINE_ONE.length)}
              <span className="mr-[0.25em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                <motion.span className="inline-block italic text-gold" {...word(LINE_ONE.length + LINE_TWO.length)}>
                  Taj Mahal
                </motion.span>
              </span>
            </span>
          </h1>

          <div className="relative mt-8 max-w-[52ch] pl-5">
            <motion.span
              aria-hidden
              className="absolute inset-y-0 left-0 w-0.5 origin-top bg-gold/70"
              {...(reduce ? {} : { initial: { scaleY: 0 }, animate: { scaleY: 1 }, transition: { duration: 1, delay: 0.9, ease: EASE } })}
            />
            <motion.p {...rise(1)} className="font-display text-2xl leading-snug text-fg/90 sm:text-3xl">
              We craft unscripted journeys across India&apos;s royal heartland, where iconic monuments meet living local stories.
            </motion.p>
          </div>

          <motion.div {...rise(1.25)} className="mt-10 flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "lg")}>
              <MessageCircle aria-hidden className="size-5" /> WhatsApp {site.phone}
            </a>
            <a href={`tel:${site.alternatePhone.replace(/\s/g, "")}`} className={buttonClass("secondary", "lg")}>
              <Phone aria-hidden className="size-5" /> Call {site.alternatePhone}
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: archY }} className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div className="absolute inset-0">
            <InlayMotif reduce={reduce} />
          </div>

          <motion.div
            className="absolute inset-x-[22%] bottom-[8%] top-[12%] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/50 shadow-e3"
            {...(reduce ? {} : { initial: { clipPath: "inset(100% 0% 0% 0%)" }, animate: { clipPath: "inset(0% 0% 0% 0%)" }, transition: { duration: 1.3, delay: 0.5, ease: EASE } })}
          >
            <motion.div className="absolute -inset-y-[8%] inset-x-0" style={{ y: photoY }}>
              <motion.div
                className="size-full"
                {...(reduce ? {} : { initial: { scale: 1.3 }, animate: { scale: 1.05 }, transition: { duration: 2.4, delay: 0.5, ease: EASE } })}
              >
                <SafeImage name="taj-hd" focal="50% 40%" priority sizes="(min-width: 1024px) 24vw, 70vw" alt="The Taj Mahal in morning light" />
              </motion.div>
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>

          <Chip label="Agra" delay={0} reduce={reduce} className="left-[2%] top-[34%]" />
          <Chip label="Jaipur" delay={0.4} reduce={reduce} className="right-[0%] top-[22%]" />
          <Chip label="Delhi" delay={0.8} reduce={reduce} className="bottom-[16%] right-[4%]" />
        </motion.div>
      </div>
    </section>
  );
}
