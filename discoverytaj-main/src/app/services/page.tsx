import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowUpRight, BedDouble, Car, Handshake, Map, MessageCircle, Phone, UsersRound, type LucideIcon } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/config/site";
import { PageHeader } from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";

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
  { title: "Tell us what you need", text: "Dates, city and group size. That is all we ask to begin." },
  { title: "Receive your quote", text: "A real person replies with a clear, personal quotation." },
  { title: "We take care of it", text: "Vehicles, rooms, guides and escorts arranged by one team." },
];

export default function ServicesPage() {
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const tel2 = `tel:${site.alternatePhone.replace(/\s/g, "")}`;
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title={<>Everything around your <span className="italic text-gold">journey</span></>}
        lead="Transport, hotels, guides and escorts, arranged by the same team that plans your tour."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">One team, one quote</p>
            <h2 className="mt-3 font-display text-h2 leading-[1.05]">Ask once. We arrange the rest.</h2>
            <p className="mt-4 text-muted">Based in Agra, with associate offices in Khajuraho, Varanasi and Rajasthan.</p>
            <div className="mt-7 space-y-3 text-sm">
              <a href={tel} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                <Phone aria-hidden className="size-4 text-gold" /> {site.phone}
              </a>
              <a href={tel2} className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                <Phone aria-hidden className="size-4 text-gold" /> {site.alternatePhone}
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 transition-colors hover:text-gold">
                <MessageCircle aria-hidden className="size-4 text-gold" /> WhatsApp us
              </a>
            </div>
            <ButtonLink href="/contact/" className="mt-7">Request a quote</ButtonLink>
          </aside>

          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-e2">
            {services.map((s) => {
              const Icon = ICONS[s.slug] ?? Handshake;
              const offers = (s.points[0]?.items ?? []).filter((o) => !/office/i.test(o)).slice(0, 4);
              return (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="group flex flex-col gap-5 p-6 transition-colors hover:bg-fg/[0.03] focus-visible:bg-fg/[0.03] sm:flex-row sm:items-start sm:p-8"
                  >
                    <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-gold-fg">
                      <Icon className="size-7" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-4">
                        <span className="font-display text-3xl leading-tight">{s.title}</span>
                        <ArrowUpRight aria-hidden className="mt-1.5 size-5 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-2 block max-w-[56ch] text-muted">{s.summary}</span>
                      {offers.length > 0 && (
                        <span className="mt-4 flex flex-wrap gap-2">
                          {offers.map((o) => (
                            <span key={o} className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted">
                              {o}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <section aria-labelledby="how-title" className="border-t border-line bg-surface/50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <h2 id="how-title" className="font-display text-h2 leading-tight">How it works</h2>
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
    </>
  );
}