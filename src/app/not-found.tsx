import { ButtonLink } from "@/components/common/Button";
import { AuroraBackground } from "@/components/common/primitives";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-4 pt-32 text-center">
      <AuroraBackground className="-z-10" />
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Error 404</p>
        <h1 className="mt-4 font-display text-display">Lost in the <span className="italic text-gradient">lanes</span></h1>
        <p className="mx-auto mt-5 max-w-[44ch] text-lg text-muted">That page doesn&apos;t exist, but plenty of journeys do.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/tours/" size="lg" variant="secondary">
            Browse tours
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
