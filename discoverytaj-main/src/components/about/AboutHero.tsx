"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { SafeImage } from "@/components/common/SafeImage";
import { buttonClass } from "@/components/common/Button";
import { cn } from "@/lib/cn";

const C = 100; // centre of the 200 x 200 motif
const ORIGIN = { transformOrigin: `${C}px ${C}px` };
const petals = Array.from({ length: 8 }, (_, i) => i * 45);
const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
const star = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 === 0 ? 92 : 70;
  const a = (Math.PI * 2 * i) / 16 - Math.PI / 2;
  return `${(C + r * Math.cos(a)).toFixed(2)},${(C + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Pietra dura inspired inlay: bloom of petals inside an eight-pointed star. Animates opacity and transform only. */
function InlayMotif({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const bloom = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, scale: 0.4 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="var(--gold)" strokeWidth="0.9" className={cn("size-full", className)} aria-hidden>
      <motion.g style={ORIGIN} animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}>
        <motion.polygon points={star} style={ORIGIN} {...bloom(0.1)} />
        <motion.circle cx={C} cy={C} r="97" strokeDasharray="1.5 4" style={ORIGIN} {...bloom(0.2)} />
        {petals.map((deg, i) => (
          <g key={deg} transform={`rotate(${deg} ${C} ${C})`}>
            <motion.ellipse cx={C} cy={C - 46} rx="13" ry="30" style={ORIGIN} {...bloom(0.3 + i * 0.07)} />
          </g>
        ))}
        {innerPetals.map((deg, i) => (
          <g key={deg} transform={`rotate(${deg} ${C} ${C})`}>
            <motion.ellipse cx={C} cy={C - 26} rx="6" ry="14" style={ORIGIN} strokeOpacity={0.7} {...bloom(0.9 + i * 0.05)} />
          </g>
        ))}
        <motion.circle cx={C} cy={C} r="9" style={ORIGIN} {...bloom(1.3)} />
        <motion.circle cx={C} cy={C} r="3" fill="var(--gold)" style={ORIGIN} {...bloom(1.4)} />
      </motion.g>
    </svg>
  );
}

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Discovery Taj, I'd like help planning a journey.")}`;

export function AboutHero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.p {...rise(0)} className="text-xs font-medium uppercase tracking-[0.24em] text-gold">About Discovery Taj</motion.p>
          <motion.h1 {...rise(0.1)} className="mt-5 font-display text-h1 leading-[0.95]">
            Born in the shadow of the <span className="italic text-gold">Taj Mahal</span>
          </motion.h1>
          <motion.p {...rise(0.25)} className="mt-8 max-w-[52ch] border-l-2 border-gold/60 pl-5 font-display text-2xl leading-snug text-fg/90 sm:text-3xl">
            &ldquo;Born in the shadow of the Taj Mahal, Discovery Taj crafts unscripted journeys across India&apos;s royal heartland—where iconic monuments meet living local stories.&rdquo;
          </motion.p>
          <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "lg")}>
              <MessageCircle aria-hidden className="size-5" /> WhatsApp {site.phone}
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={buttonClass("secondary", "lg")}>
              <Phone aria-hidden className="size-5" /> Call us
            </a>
          </motion.div>
        </div>

        <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } })} className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div className="absolute inset-[9%] overflow-hidden rounded-full border border-gold/40 shadow-e3">
            <SafeImage name="taj-mehtab" priority sizes="(min-width: 1024px) 30vw, 80vw" alt="The Taj Mahal seen across the Yamuna from Mehtab Bagh" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          </div>
          <InlayMotif className="absolute inset-0" />
        </motion.div>
      </div>
    </section>
  );
}
