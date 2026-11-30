import { ExternalLink } from "lucide-react";
import { TripAdvisorLogo, TripAdvisorMark } from "@/components/common/TripAdvisorLogo";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";

/**
 * Trust section. The only published review channel is the Discovery Taj TripAdvisor listing, so this links to it instead of
 * reproducing review text. No certificates, awards or ratings are published by the source, so none are claimed.
 */
export function ReviewsTrust() {
  return (
    <Section>
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow="Guest reviews" title={<>Read what travellers <span className="italic text-gold">say</span></>} className="mb-10" />
        </Reveal>
        <Reveal>
          <div className="flex flex-col items-start gap-8 rounded-xl border border-line bg-surface p-8 shadow-e2 sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div className="max-w-[56ch]">
              <TripAdvisorMark className="size-12" />
              <h3 className="mt-5 font-display text-3xl sm:text-4xl">Discovery Taj on <TripAdvisorLogo className="align-middle" markClassName="size-8" /></h3>
              <p className="mt-3 text-muted">Guest reviews are published on our TripAdvisor listing. Read them there, in the guests&apos; own words, and leave one after your trip.</p>
            </div>
            <ButtonLink href={site.tripadvisor} target="_blank" rel="noopener noreferrer" size="lg" variant="secondary">
              Read reviews <ExternalLink aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
