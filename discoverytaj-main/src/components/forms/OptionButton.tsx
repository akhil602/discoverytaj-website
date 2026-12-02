"use client";

import { OPTION_EVENT } from "@/components/forms/optionEvent";

/** Preselects an option in the enquiry form, then lets the #enquire anchor scroll there. */
export function OptionButton({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <a
      href="#enquire"
      onClick={() => window.dispatchEvent(new CustomEvent(OPTION_EVENT, { detail: value }))}
      className="mt-4 inline-flex min-h-10 items-center rounded-full bg-gold px-4 text-sm font-medium text-gold-fg hover:brightness-110"
    >
      {children}
    </a>
  );
}
