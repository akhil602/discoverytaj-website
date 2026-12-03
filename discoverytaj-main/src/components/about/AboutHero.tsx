"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { TajLineArt } from "@/components/about/TajLineArt";
import { buttonClass } from "@/components/common/Button";

const EASE = [0.22, 1, 0.36, 1] as const;

const facts = [
  { k: "Head office", v: "Agra" },
  { k: "Associate offices", v: "Khajuraho, Varanasi, Rajasthan" },
  { k: "Signature journeys", v: "Four, each walked many times" },
];

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Discovery Taj, I'd like help planning a journey.")}`;

export function AboutHero() {
  const reduce = !!useReducedMotion();
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } };

  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40 lg:pb-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0">
          <motion.p {...rise(0)} className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-gold">
            <span aria-hidden className="block h-px w-10 bg-gold" />
            About Discovery Taj
          </motion.p>

          <motion.h1 {...rise(0.1)} className="mt-5 font-display text-h1 leading-[1.06]">
            Born in the shadow of the <span className="italic text-gold">Taj&nbsp;Mahal</span>
          </motion.h1>

          <motion.p {...rise(0.25)} className="mt-7 max-w-[34ch] border-l-2 border-gold/70 pl-5 font-display text-2xl leading-snug text-fg/90 sm:text-3xl">
            We don&apos;t sell tours. We show India the way a local shows a friend.
          </motion.p>

          <motion.p {...rise(0.35)} className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
            Discovery Taj is an Agra-based travel company built by a man who spent years leading guests across the country. Same-day Agra tours, the Golden Triangle, Rajasthan and wild safaris: planned by people who have walked every mile, and looked after from the first pick-up to the last goodbye.
          </motion.p>

          <motion.div {...rise(0.45)} className="mt-9 flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "lg")}>
              <MessageCircle aria-hidden className="size-5" /> WhatsApp {site.phone}
            </a>
            <a href={`tel:${site.alternatePhone.replace(/\s/g, "")}`} className={buttonClass("secondary", "lg")}>
              <Phone aria-hidden className="size-5" /> Call {site.alternatePhone}
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.2)} className="min-w-0">
          <TajLineArt className="mx-auto h-auto w-full max-w-[34rem]" />

          <dl className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="bg-surface px-4 py-3.5">
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-gold">{f.k}</dt>
                <dd className="mt-1 text-sm leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
