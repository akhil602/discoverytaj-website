import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { PageHeader } from "@/components/common/PageHeader";
import { InlineEnquiry } from "@/components/forms/InlineEnquiry";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? { title: s.title, description: s.summary } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title={s.title}
        lead={s.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.title }]}
      />
      <Section>
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-5 text-lg text-muted">
              {s.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {s.points.map((g) => (
                <div key={g.title} className="rounded-lg border border-line bg-surface p-6">
                  <h2 className="font-display text-2xl">{g.title}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((i) => (
                      <li key={i} className="flex gap-3 text-[0.95rem]">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-emerald" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {s.gallery && (
              <div className="mt-10">
                <h2 className="font-display text-2xl">Vehicle types</h2>
                <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {s.gallery.map((g) => (
                    <li key={g.label} className="overflow-hidden rounded-lg border border-line bg-surface">
                      <div className="relative aspect-[4/3]">
                        <SafeImage name={g.image} alt={g.label} sizes="(min-width: 1024px) 20vw, 45vw" />
                      </div>
                      <p className="px-3.5 py-3 text-sm font-medium">{g.label}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">Photos are illustrative examples of each vehicle type; the exact model is confirmed in your quotation.</p>
              </div>
            )}
            <div className="mt-10 rounded-lg border border-gold/30 bg-gold/5 p-6">
              <h2 className="font-display text-2xl">What we will ask you</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-gold">
                {s.enquiryAsks.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">No fixed prices are published for this service. Every request is answered with a personalised quotation.</p>
              <h2 id="enquire" className="mt-8 scroll-mt-24 font-display text-2xl">
                Request a quote
              </h2>
              <InlineEnquiry subject={s.enquiryLabel} kind={s.slug === "car-rental" ? "car" : s.slug === "hotel-booking" ? "hotel" : "service"} className="mt-4" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line shadow-e3">
              <SafeImage name={s.image} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
