import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowRight, BedDouble, Car, Handshake, Mail, MapPin, MessageCircle, Phone, Map, UsersRound, type LucideIcon } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/config/site";
import { PageHeader } from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/common/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";
import { SafeImage } from "@/components/common/SafeImage";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Car rental, hotel booking, tour guide, tour escort and ground handling services from Discovery Taj in Agra.",
};

const ICONS: Record<string, LucideIcon> = {
  "car-rental": Car,
  "hotel-booking": BedDouble,
  "tour-guide": Map,
  "tour-escort": UsersRound,
  "ground-handling": Handshake,
};

const STEPS = [
  { title: "Tell us your plan", text: "Dates, cities and group size. Ten lines in a message is plenty to begin." },
  { title: "Get a personal quote", text: "A real person replies with a clear, itemised quotation. No bots, no pressure." },
  { title: "Relax, we arrange it", text: "Cars, rooms, guides and escorts, booked and coordinated by one team from start to finish." },
];

/** Plain facts from the published About copy. */
const PROMISES = [
  { icon: MapPin, title: "Rooted in Agra", text: "Our head office sits in the shadow of the Taj, with associate offices in Khajuraho, Varanasi and Rajasthan, so help is always close." },
  { icon: UsersRound, title: "Made for every traveller", text: "Solo travellers, families, groups and corporate clients all get the same care from the same expert team." },
  { icon: Handshake, title: "Ask once, get everything", text: "Transport, stays and guides are planned together, so nothing falls between the cracks." },
];

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title={<>Everything your <span className="italic text-gold">journey</span> needs</>}
        lead="A chauffeur who knows the road, a room that suits your route, a guide who makes stones speak. Take one service, or let us wrap them all into a single quote."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* 1. The services, as equal cards */}
      <Section>
        <div className="container-x">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">What we arrange</p>
            <h2 className="mt-3 max-w-[22ch] font-display text-h2 leading-[1.05]">Five ways we take the weight off your trip</h2>
          </Reveal>

          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((s) => {
              const Icon = ICONS[s.slug] ?? Handshake;
              return (
                <StaggerItem key={s.slug} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-e2 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-gold/60">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <SafeImage name={s.image} alt="" sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw" className="transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.05]" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col px-7 pb-7">
                    <span aria-hidden className="relative -mt-8 grid size-14 place-items-center rounded-xl border border-gold/50 bg-bg text-gold shadow-e2 transition-colors group-hover:bg-gold group-hover:text-gold-fg">
                      <Icon className="size-7" />
                    </span>
                    <h3 className="mt-5 font-display text-3xl leading-tight">
                      <Link href={`/services/${s.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-muted">{s.summary}</p>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-gold">Good for</p>
                    <p className="mt-1.5 text-sm text-muted">{s.goodFor}</p>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-gold">You can request</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {s.canRequest.map((o) => (
                        <li key={o} className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted">
                          {o}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium text-gold">
                      See details <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}

            {/* Sixth tile: keeps the grid even and gives an answer to "which one do I need?" */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-dashed border-gold/50 bg-gold/5">
                <div className="relative aspect-[16/10] shrink-0">
                  <SafeImage name="hero-taj-sunrise" alt="" sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Not sure yet?</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight">Share the dream. We will shape the rest.</h3>
                  <p className="mt-3 text-muted">Send your dates, cities and group size. We reply with a personal quotation for exactly what you need.</p>
                </div>
                <ButtonLink href="/contact/" className="mt-7 self-start">
                  Request a quote
                </ButtonLink>
                </div>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </Section>

      {/* 2. Why the same team */}
      <Section tone="raised">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto grid max-w-md grid-cols-5 grid-rows-6 gap-3 sm:max-w-lg">
              <div className="relative col-span-3 row-span-4 aspect-[3/4] overflow-hidden rounded-2xl border border-line shadow-e3">
                <SafeImage name="taj-reflection" alt="The Taj Mahal reflected in its pool at dawn" sizes="(min-width: 1024px) 22vw, 50vw" />
              </div>
              <div className="relative col-span-2 col-start-4 row-span-3 overflow-hidden rounded-2xl border border-line shadow-e2">
                <SafeImage name="jaipur-street" alt="A street in Jaipur" sizes="(min-width: 1024px) 14vw, 30vw" />
              </div>
              <div className="relative col-span-2 col-start-4 row-span-3 row-start-4 overflow-hidden rounded-2xl border border-line shadow-e2">
                <SafeImage name="thali" alt="A traditional Indian thali" sizes="(min-width: 1024px) 14vw, 30vw" />
              </div>
              <div className="relative col-span-3 row-span-2 row-start-5 overflow-hidden rounded-2xl border border-line shadow-e2">
                <SafeImage name="amber-hd" alt="Amber Fort above its lake" sizes="(min-width: 1024px) 22vw, 50vw" />
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Why book with us</p>
              <h2 className="mt-3 max-w-[22ch] font-display text-h2 leading-[1.05]">One team behind every vehicle, room and guide</h2>
              <p className="mt-4 max-w-[52ch] text-lg text-muted">Most trips go wrong in the gaps between suppliers. We close the gaps, so you deal with one team and never chase three.</p>
            </Reveal>
            <ul className="mt-8 grid gap-7">
              {PROMISES.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                    <p.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
                    <p className="mt-1.5 text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      {/* 3. How it works */}
      <section aria-labelledby="how-title" className="py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Simple from the start</p>
            <h2 id="how-title" className="mt-3 font-display text-h2 leading-tight">How it works</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              {STEPS.map((st, i) => (
                <li key={st.title} className="flex gap-4">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-gold text-sm font-medium text-gold">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{st.title}</h3>
                    <p className="mt-2 text-muted">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 4. Contact band */}
      <section aria-labelledby="talk-title" className="border-t border-line bg-surface/60 py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="talk-title" className="font-display text-h2 leading-tight">Prefer to talk it through?</h2>
            <p className="mt-3 max-w-[52ch] text-muted">Call, message or email us. A real person replies with a clear, personal quotation.</p>
            <ul className="mt-6 grid gap-1 text-sm sm:grid-cols-2">
              <li>
                <a href={tel(site.phone)} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                  <Phone aria-hidden className="size-4 text-gold" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={tel(site.alternatePhone)} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                  <Phone aria-hidden className="size-4 text-gold" /> {site.alternatePhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                  <Mail aria-hidden className="size-4 text-gold" /> {site.email}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.alternateEmail}`} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                  <Mail aria-hidden className="size-4 text-gold" /> {site.alternateEmail}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" size="lg">
              <MessageCircle aria-hidden className="size-5" /> WhatsApp us
            </ButtonLink>
            <ButtonLink href="/contact/" size="lg" variant="secondary">
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
