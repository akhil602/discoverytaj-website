import { BadgeCheck, Compass, HeartHandshake, Sparkles, Users } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section, SectionHeading, SpotlightCard } from "@/components/common/primitives";
import { SafeImage } from "@/components/common/SafeImage";
import type { ImageKey } from "@/config/images";
import { cn } from "@/lib/cn";

const features: {
  icon: typeof Compass;
  title: string;
  body: string;
  span: string;
  image: ImageKey;
  focal?: string;
  ai?: boolean;
}[] = [
  { icon: Compass, title: "Local Expertise", body: "Born here, planned here. Our team knows the lanes behind the landmarks, so you meet the real India, not just its postcards.", span: "lg:col-span-2", image: "why-local", focal: "60% 40%" },
  { icon: Users, title: "Flexible Journeys", body: "Private, family, luxury or fully custom. Your pace, your interests, your itinerary, and never a fixed script.", span: "", image: "why-flexible", focal: "55% 50%" },
  { icon: Sparkles, title: "AI-Powered Planning", body: "Tell us what moves you and get a first plan in seconds. A real expert then refines every detail.", span: "", image: "why-planning", focal: "55% 50%", ai: true },
  { icon: BadgeCheck, title: "Transparent Pricing", body: "One clear quotation before you commit. No surprises on the road, no fine print after you land.", span: "lg:col-span-2", image: "why-pricing", focal: "50% 50%" },
  { icon: HeartHandshake, title: "Personal Support", body: "A real person plans your trip and stays one message away. Never a script, never a ticket number.", span: "lg:col-span-2", image: "why-support", focal: "50% 45%" },
];

export function WhyUs() {
  return (
    <Section tone="raised">
      <div className="container-x">
        <Reveal>
          <SectionHeading align="center" eyebrow="Why Discovery Taj" title={<>Travel Better. <span className="italic text-gold">Experience More.</span></>} />
        </Reveal>

        <Stagger className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <StaggerItem key={f.title} className={cn(f.span, "h-full")}>
              <SpotlightCard className={cn("group/f relative isolate flex h-full min-h-[280px] flex-col justify-between overflow-hidden border-white/10 bg-[#0b0d12] p-7 text-white sm:p-8", f.ai && "gradient-border")}>
                <SafeImage
                  name={f.image}
                  alt=""
                  focal={f.focal}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="-z-20 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/f:scale-[1.03]"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,13,18,0.35)_0%,rgba(11,13,18,0.15)_35%,rgba(11,13,18,0.88)_100%)]" />
                <span className="grid size-12 place-items-center rounded-full border border-white/30 bg-black/35 text-gold backdrop-blur-sm transition-transform duration-500 group-hover/f:-rotate-6 group-hover/f:scale-[1.03]">
                  <f.icon aria-hidden className="size-5" />
                </span>
                <div className="mt-10">
                  <p className="mb-2 text-xs tabular text-white/70">0{i + 1}</p>
                  <h3 className="font-display text-3xl text-white">{f.title}</h3>
                  <p className="mt-3 max-w-[34ch] text-white/85">{f.body}</p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
