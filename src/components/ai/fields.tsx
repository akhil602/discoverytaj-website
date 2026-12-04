"use client";

import { Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Stepper({
  value,
  min,
  max,
  onChange,
  label,
  unit,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  unit?: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-4 rounded-full border border-line-strong bg-surface p-1.5">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-40">
        <Minus aria-hidden className="size-4" />
      </button>
      <span aria-live="polite" className="tabular min-w-[4.5rem] text-center font-display text-3xl leading-none">
        {value}
        {unit && <span className="ml-1.5 font-sans text-sm text-muted">{unit}</span>}
      </span>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-40">
        <Plus aria-hidden className="size-4" />
      </button>
    </div>
  );
}

export function ChoiceCard({
  selected,
  onClick,
  title,
  desc,
  icon,
  role = "radio",
  className,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  desc?: string;
  icon?: ReactNode;
  role?: "radio" | "checkbox";
  className?: string;
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "group relative flex min-h-[4.5rem] items-start gap-4 rounded-lg border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 active:scale-[0.985]",
        selected ? "border-gold bg-gold/10 shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_20%,transparent)]" : "border-line-strong bg-surface hover:border-gold/60",
        className,
      )}
    >
      {icon && (
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-full border transition-colors", selected ? "border-gold bg-gold text-gold-fg" : "border-line-strong text-gold")}>
          {icon}
        </span>
      )}
      <span className="min-w-0">
        <span className="block font-medium">{title}</span>
        {desc && <span className="mt-0.5 block text-sm text-muted">{desc}</span>}
      </span>
    </button>
  );
}

export function Toggle({ options, value, onChange, label }: { options: { v: string; l: string }[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-line-strong bg-surface p-1">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={cn("min-h-10 rounded-full px-5 text-sm transition-colors", value === o.v ? "bg-gold text-gold-fg" : "text-muted hover:text-fg")}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}
