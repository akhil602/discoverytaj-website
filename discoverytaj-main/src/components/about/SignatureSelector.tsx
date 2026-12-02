"use client";

import Link from "@/components/common/Link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { site } from "@/config/site";
import type { ImageKey } from "@/config/images";
import { SafeImage } from "@/components/common/SafeImage";
import { SectionHeading } from "@/components/common/primitives";
import { buttonClass } from "@/components/common/Button";
import { cn } from "@/lib/cn";

export interface PickTour {
  slug: string;
  title: string;
  summary: string;
  duration: string;
  image: ImageKey;
}
export interface Mood {
  id: string;
  label: string;
  tours: PickTour[];
}

export function SignatureSelector({ moods }: { moods: Mood[] }) {
  const [id, setId] = useState(moods[0].id);
  const reduce = useReducedMotion();
  const mood = moods.find((m) => m.id === id) ?? moods[0];
  const text = `Hello Discovery Taj, my travel signature is "${mood.label}". I'm interested in: ${mood.tours.map((t) => t.title).join("; ")}. Could you help me plan it?`;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <section className="bg-surface/50 py-20 sm:py-28" aria-labelledby="sig-title">
      <div className="container-x">
        <SectionHeading eyebrow="Your concierge" title={<span id="sig-title">Find your travel <span className="italic text-gold">signature</span></span>} lead="Tell us what moves you. We'll suggest the journeys that fit, and open a WhatsApp chat with it ready to send." />

        <fieldset className="mt-10">
          <legend className="sr-only">What kind of traveller are you?</legend>
          <div className="flex flex-wrap gap-3">
            {moods.map((m) => (
              <label key={m.id} className="cursor-pointer">
                <input type="radio" name="signature" value={m.id} checked={m.id === id} onChange={() => setId(m.id)} className="peer sr-only" />
                <span className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-5 text-sm transition-colors hover:bg-fg/5 peer-checked:border-gold peer-checked:bg-gold peer-checked:font-medium peer-checked:text-gold-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                  {m.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" className="mt-10">
          <div className={cn("grid gap-5", mood.tours.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2")}>
            {mood.tours.map((t, i) => (
              <motion.article
                key={`${mood.id}-${t.slug}`}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.08 }}
                className="group/card relative overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-gold/50 focus-within:border-gold/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SafeImage name={t.image} alt="" sizes="(min-width: 768px) 30vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.05]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white">
                    <Clock aria-hidden className="size-3.5" /> {t.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl leading-snug">
                    <Link href={`/tours/${t.slug}/`} className="after:absolute after:inset-0 after:content-['']">{t.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-muted">{t.summary}</p>
                  <ArrowUpRight aria-hidden className="mt-3 size-5 text-gold" />
                </div>
              </motion.article>
            ))}
          </div>

          <a href={href} target="_blank" rel="noopener noreferrer" className={cn(buttonClass("primary", "lg"), "mt-8")}>
            <MessageCircle aria-hidden className="size-5" /> Plan this on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
