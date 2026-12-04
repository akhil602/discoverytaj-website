"use client";

import { ArrowRight, Loader2, Mail } from "lucide-react";
import { useId, useState } from "react";
import { submitNewsletter, type SubmitResult } from "@/lib/submit";
import { cn } from "@/lib/cn";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter a valid email address, like name@example.com.");
      return;
    }
    setError(null);
    setBusy(true);
    setResult(await submitNewsletter(email.trim()));
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Newsletter">
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        Travel notes, once a month
      </label>
      <div
        className={cn(
          "flex items-center gap-2 rounded-full border bg-surface p-1.5 pl-4 transition-[border-color,box-shadow] duration-300 focus-within:border-gold focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]",
          error ? "border-danger" : "border-line-strong",
        )}
      >
        <Mail aria-hidden className="size-4 shrink-0 text-muted" />
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={`${id}-msg`}
          className="min-h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={busy}
          aria-label="Subscribe"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-gold-fg transition-[filter,transform] hover:brightness-110 active:scale-95 disabled:opacity-60"
        >
          {busy ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <ArrowRight aria-hidden className="size-4" />}
        </button>
      </div>
      <div id={`${id}-msg`} aria-live="polite" className="mt-2 min-h-5 text-sm">
        {error && <p className="text-danger">{error}</p>}
        {result && (
          <p className={result.ok ? "text-emerald" : "text-muted"}>
            {result.message}{" "}
            {!result.ok && result.fallbackHref && (
              <a href={result.fallbackHref} className="text-gold underline underline-offset-4">
                Email us
              </a>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
