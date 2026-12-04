import type { Metadata } from "next";
import { generalFaqs } from "@/data/faqs";
import { PageHeader } from "@/components/common/PageHeader";
import { FaqList } from "@/components/common/FaqList";
import { ButtonLink } from "@/components/common/Button";

export const metadata: Metadata = { title: "FAQs", description: "Answers to common questions about booking, timing, pricing and the AI Trip Planner demo." };

export default function FaqsPage() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title={<>Questions, <span className="italic text-gold">answered</span></>} crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
      <div className="container-x max-w-4xl py-14 sm:py-20">
        <FaqList items={generalFaqs} />
        <div className="mt-14 rounded-xl border border-line bg-surface p-8 text-center">
          <p className="font-display text-3xl">Still wondering?</p>
          <p className="mt-2 text-muted">Ask us directly and we will reply personally.</p>
          <ButtonLink href="/contact/" className="mt-6">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
