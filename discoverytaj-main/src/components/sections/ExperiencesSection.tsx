import { ExperienceBento } from "@/components/experiences/ExperienceBento";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";

export function ExperiencesSection({ heading = true }: { heading?: boolean }) {
  return (
    <Section>
      <div className="container-x">
        {heading && (
          <Reveal>
            <SectionHeading
              eyebrow="Experiences"
              title={<>Experience India <span className="italic text-gold">Beyond</span> the Ordinary</>}
              lead="Eight ways in. Choose a theme and we will show you the journeys that lean into it."
              className="mb-14"
            />
          </Reveal>
        )}
        <ExperienceBento />
      </div>
    </Section>
  );
}
