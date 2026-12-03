import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BedDouble,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  Handshake,
  Map,
  Plane,
  Route,
  ShieldCheck,
  Star,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { getService, services, type IconKey } from "@/data/services";
import { cn } from "@/lib/cn";
import { PageHeader } from "@/components/common/PageHeader";
import { InlineEnquiry } from "@/components/forms/InlineEnquiry";
import { OptionButton } from "@/components/forms/OptionButton";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";

export const dynamicParams = false;

const ICONS: Record<IconKey, LucideIcon> = {
  shield: ShieldCheck,
  map: Map,
  clock: Clock,
  users: Users,
  bed: BedDouble,
  car: Car,
  star: Star,
  route: Route,
  plane: Plane,
  handshake: Handshake,
  wallet: Wallet,
  compass: Compass,
  calendar: CalendarDays,
  check: Check,
};

function Icon({ name, className }: { name: IconKey; className?: string }) {
  const I = ICONS[name];
  return <I aria-hidden className={className} />;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? { title: s.title, description: s.summary } : {};
}

/** Grid columns that keep cards equal-width for the number of items a service lists. */
const optionCols: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-3 xl:grid-cols-5",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const d = s.detail;
  const kind = s.slug === "car-rental" ? "car" : s.slug === "hotel-booking" ? "hotel" : "service";

  return (
    <>
      <PageHeader
        eyebrow={d.eyebrow}
        title={d.headline ?? s.title}
        lead={d.subtitle}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.title }]}
      >
        {d.badges.length > 0 && (
          <ul className="flex flex-wrap gap-2.5">
            {d.badges.map((b) => (
              <li key={b.text} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm backdrop-blur">
                <Icon name={b.icon} className="size-4 text-gold" /> {b.text}
              </li>
            ))}
          </ul>
        )}
      </PageHeader>

      {/* Overview: 60 / 40 */}
      <Section className="py-12 sm:py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-lg text-muted">
              {d.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {d.features.length > 0 && (
              <div className="mt-10">
                {d.featuresHeading && <h2 className="mb-5 font-display text-2xl">{d.featuresHeading}</h2>}
                <div className="grid gap-5 sm:grid-cols-2">
                  {d.features.map((f) => (
                    <div key={f.title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                        <Icon name={f.icon} className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg leading-snug">{f.title}</h3>
                        <p className="mt-1 text-sm text-muted">{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-e3 lg:aspect-[4/5]">
              <SafeImage name={s.image} alt="" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Photo strip */}
      <section aria-label={`${s.title} photographs`} className="pb-12 sm:pb-16">
        <ul className="container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {s.gallery.map((g) => (
            <li key={g} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line shadow-e1">
              <SafeImage name={g} sizes="(min-width: 1024px) 24vw, 48vw" className="transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] hover:scale-[1.05]" />
            </li>
          ))}
        </ul>
      </section>
      {/* Story */}
      <Section tone="raised" className="py-12 sm:py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-e3">
              <SafeImage name={d.story.image} alt="" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">{d.story.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{d.story.heading}</h2>
            <div className="mt-5 space-y-4 text-muted">
              {d.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {d.story.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
      {/* Options: fleet, hotel categories */}
      {d.options.length > 0 && (
        <Section className="py-12 sm:py-16">
          <div className="container-x">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">{d.optionsEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">{d.optionsHeading}</h2>
            <ul className={cn("mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2", optionCols[d.options.length] ?? "lg:grid-cols-3")}>
              {d.options.map((o) => (
                <li key={o.value} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-e1">
                  {o.image && (
                    <div className="relative aspect-[4/3]">
                      <SafeImage name={o.image} alt={o.title} sizes="(min-width: 1280px) 20vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl">{o.title}</h3>
                    {o.description && <p className="mt-2 text-sm text-muted">{o.description}</p>}
                    {(o.facts?.length || o.bestFor) && (
                      <dl className="mt-3 space-y-2 text-sm">
                        {o.facts?.map((f) => (
                          <div key={f.label}>
                            <dt className="text-xs font-medium uppercase tracking-wider text-gold">{f.label}</dt>
                            <dd className="text-muted">{f.value}</dd>
                          </div>
                        ))}
                        {o.bestFor && (
                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-gold">Best for</dt>
                            <dd className="text-muted">{o.bestFor}</dd>
                          </div>
                        )}
                      </dl>
                    )}
                    <div className="mt-auto pt-2">
                      <OptionButton value={o.value}>{d.optionButton}</OptionButton>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {d.optionsNote && <p className="mt-5 text-xs text-muted">{d.optionsNote}</p>}
          </div>
        </Section>
      )}

      {/* Popular services / heritage stays */}
      {d.popular.length > 0 && (
        <Section className="py-12 sm:py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl sm:text-4xl">{d.popularHeading}</h2>
            <ul className={cn("mt-8 grid gap-6", d.popular.length === 2 ? "md:grid-cols-2" : d.popular.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
              {d.popular.map((p) => (
                <li key={p.title} className="rounded-xl border border-line bg-surface p-6">
                  <span className="grid size-12 place-items-center rounded-full bg-gold/10 text-gold">
                    <Icon name={p.icon} className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-xl">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* FAQ */}
      <Section tone="raised" className="py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">Questions, answered</h2>
          <div className="mt-8 divide-y divide-line rounded-xl border border-line bg-surface">
            {d.faqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-gold transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-2 pt-1 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
      {/* Quote: 5 / 7 */}
      <Section className="py-12 sm:py-16">
        <div className="container-x mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl">{d.includedHeading}</h2>
            <ul className="mt-6 space-y-5">
              {d.included.map((i) => (
                <li key={i.title} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-emerald" />
                  <p className="text-[0.95rem] text-muted">
                    {i.text ? (
                      <>
                        <strong className="font-medium text-fg">{i.title}:</strong> {i.text}
                      </>
                    ) : (
                      <span className="text-fg">{i.title}</span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <ol className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {d.steps.map((step, n) => (
                <li key={step} className="rounded-lg border border-line bg-surface p-4">
                  <span className="font-display text-2xl text-gold [font-variant-numeric:lining-nums]">{String(n + 1).padStart(2, "0")}</span>
                  <p className="mt-1 text-sm">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-gold/30 bg-surface p-6 shadow-e2 sm:p-8 lg:col-span-7">
            <h2 id="enquire" className="scroll-mt-24 font-display text-3xl">
              Request a Quote
            </h2>
            <p className="mt-2 text-sm text-muted">{d.form.subtext}</p>
            <InlineEnquiry subject={s.enquiryLabel} kind={kind} service={{ form: d.form }} className="mt-6" />
          </div>
        </div>
      </Section>
    </>
  );
}
