import { Check, Sparkles, Wallet } from "lucide-react";
import { ButtonLink, Magnetic } from "@/components/common/Button";
import { AuroraBackground } from "@/components/common/primitives";
import { Reveal } from "@/components/common/Reveal";
import { TypingDots } from "@/components/ai/TypingDots";
import { VisibilityGate } from "@/components/common/VisibilityGate";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden py-24 sm:py-36 noise">
      <div className="container-x">
        <VisibilityGate className="relative isolate overflow-hidden rounded-xl border border-line bg-surface px-6 py-20 text-center shadow-e3 sm:px-16 sm:py-28">
          <AuroraBackground className="-z-10" />

          {/* floating interface fragments (decorative) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="glass-lite absolute left-[6%] top-[18%] flex animate-float items-center gap-2.5 rounded-full px-4 py-2.5 text-sm shadow-e2">
              <span className="grid size-6 place-items-center rounded-full bg-emerald/20 text-emerald">
                <Check className="size-3.5" />
              </span>
              Taj Mahal at sunrise
            </div>
            <div className="glass-lite absolute right-[7%] top-[24%] flex animate-float items-center gap-2.5 rounded-full px-4 py-2.5 text-sm shadow-e2 [animation-delay:-2.5s]">
              <Wallet className="size-4 text-gold" /> Quote on request
            </div>
            <div className="glass-lite absolute bottom-[20%] left-[10%] animate-float rounded-2xl rounded-bl-md px-4 py-2 shadow-e2 [animation-delay:-4s]">
              <TypingDots label="" />
            </div>
            <div className="glass-lite absolute bottom-[16%] right-[9%] flex animate-float items-center gap-2.5 rounded-full px-4 py-2.5 text-sm shadow-e2 [animation-delay:-1s]">
              <Sparkles className="size-4 text-gold" /> 5 days · Delhi → Jaipur
            </div>
          </div>

          <Reveal>
            <h2 id="cta-title" className="font-display text-display mx-auto max-w-4xl">
              Your India Story <span className="italic text-gradient">Starts Here.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[48ch] text-lg text-muted sm:text-xl">Tell us what you are dreaming of. We will turn it into a journey you will talk about for years.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <ButtonLink href="/ai-trip-planner/" size="lg">
                  <Sparkles aria-hidden className="size-5" /> Plan My Trip
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/contact/" size="lg" variant="secondary">
                Talk to a person
              </ButtonLink>
            </div>
          </Reveal>
        </VisibilityGate>
      </div>
    </section>
  );
}
