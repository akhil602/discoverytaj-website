"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";
import type { Tour } from "@/data/types";
import { hasPrice, money } from "@/lib/format";
import { useCurrency } from "@/lib/currencyStore";
import { buttonClass } from "@/components/common/Button";
import { Rating } from "@/components/common/primitives";
import { InlineEnquiry } from "@/components/forms/InlineEnquiry";

export function BookingCard({ tour }: { tour: Tour }) {
  useCurrency();
  return (
    <aside aria-label="Booking" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl border border-line bg-surface p-6 shadow-e2 gradient-border">
      {hasPrice(tour) ? (
        <>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">From</p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="tabular font-display text-5xl">{money(tour.priceFrom)}</span>
            <span className="text-muted">per person</span>
          </p>
          <p className="mt-2 text-xs text-muted">Starting rate for two travellers. A written quote confirms the final price.</p>
        </>
      ) : (
        <>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Pricing</p>
          <p className="mt-1 font-display text-4xl">Request a quote</p>
          <p className="mt-2 text-xs text-muted">Tell us your dates, group size and hotel level and we will send a personalised quotation.</p>
        </>
      )}
      <div className="mt-5 flex items-center justify-between border-y border-line py-4">
        {tour.rating !== undefined ? <Rating value={tour.rating} reviews={tour.reviews} /> : <span />}
        <span className="inline-flex items-center gap-1.5 text-sm text-muted">
          <Clock aria-hidden className="size-4" /> {tour.durationLabel}
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl">Enquire about this tour</h3>
      <p className="mb-4 mt-1 text-sm text-muted">Send your details here. We reply personally with a quotation.</p>
      <InlineEnquiry subject={tour.title} kind="tour" />
    </aside>
  );
}

/** Mobile/tablet sticky bar. Appears once the hero has scrolled away. */
export function StickyBookingBar({ tour }: { tour: Tour }) {
  useCurrency();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden"
        >
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
            <p className="min-w-0">
              <span className="block truncate text-sm font-medium">{tour.title}</span>
              <span className="text-sm text-muted">
                {hasPrice(tour) ? (
                  <>
                    from <span className="tabular text-fg">{money(tour.priceFrom)}</span> pp
                  </>
                ) : (
                  "Request a quote"
                )}
              </span>
            </p>
            <a href="#enquire" className={buttonClass("primary", "md", "shrink-0")}>
              Enquire
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** In-page enquiry form for phones and tablets, where the sidebar card is hidden. The sticky bar scrolls here. */
export function MobileEnquiry({ tour }: { tour: Tour }) {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-24 rounded-xl border border-line bg-surface p-6 shadow-e2 lg:hidden">
      <h2 id="enquire-title" className="font-display text-3xl">
        Enquire about this tour
      </h2>
      <p className="mb-5 mt-1 text-sm text-muted">Send your details here. We reply personally with a quotation.</p>
      <InlineEnquiry subject={tour.title} kind="tour" />
    </section>
  );
}
