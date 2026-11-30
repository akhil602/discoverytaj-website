"use client";

import Link from "@/components/common/Link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { CHAT_STARTERS, tripPlanner, type ChatReply } from "@/services/tripPlannerService";
import { getTour } from "@/data/tours";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { TypingDots } from "./TypingDots";

interface Msg {
  id: number;
  role: "user" | "assistant";
  text: string;
  slugs?: string[];
  followUps?: string[];
}

const STORE_KEY = "dt-chat-v1";
const WELCOME: Msg = {
  id: 0,
  role: "assistant",
  text: "Namaste. I'm a demo assistant with prepared answers about timing, itineraries and budgets. Pick a question or type your own.",
  followUps: CHAT_STARTERS,
};

function load(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Msg[];
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    /* ignore */
  }
  return [WELCOME];
}

export function Assistant() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  // This component is loaded with ssr:false, so reading sessionStorage during init is safe.
  const [msgs, setMsgs] = useState<Msg[]>(() => load());
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [firstId] = useState(() => Math.max(...msgs.map((m) => m.id)) + 1);
  const idRef = useRef(firstId);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(msgs.slice(-40)));
    } catch {
      /* ignore */
    }
  }, [msgs]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, typing, open, reduce]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    if (isMobile) lockScroll();
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (isMobile) unlockScroll();
    };
  }, [open, close]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || typing) return;
      setDraft("");
      setMsgs((m) => [...m, { id: idRef.current++, role: "user", text: q }]);
      setTyping(true);
      const [reply] = await Promise.all([
        tripPlanner.generateChatResponse(q) as Promise<ChatReply>,
        new Promise((r) => (timer.current = setTimeout(r, reduce ? 150 : 650 + Math.random() * 500))),
      ]);
      setMsgs((m) => [...m, { id: idRef.current++, role: "assistant", text: reply.text, slugs: reply.tourSlugs, followUps: reply.followUps }]);
      setTyping(false);
    },
    [typing, reduce],
  );

  const reset = () => {
    idRef.current = 1;
    setMsgs([WELCOME]);
    setTyping(false);
  };

  // Keep the launcher clear of the sticky booking bar on tour pages (mobile).
  const raised = /^\/tours\/[^/]+\/?$/.test(pathname);
  const last = msgs[msgs.length - 1];

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open the travel assistant (demo)"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.8, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.9, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.6 }}
            className={cn(
              "gradient-border glass-lite fixed right-4 z-[60] flex min-h-14 items-center gap-2.5 rounded-full py-2 pl-3 pr-5 text-sm font-medium shadow-e3 sm:right-6",
              raised ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6",
            )}
          >
            <span className="relative grid size-9 place-items-center rounded-full bg-gold text-gold-fg">
              <Sparkles aria-hidden className="size-4" />
              <span aria-hidden className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-emerald ring-2 ring-bg" />
            </span>
            <span className="hidden sm:inline">Ask the assistant</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, transition: { duration: 0.16 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-0 bottom-0 z-[60] flex h-[min(86dvh,720px)] flex-col overflow-hidden rounded-t-xl border border-line bg-bg shadow-e3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-xl"
          >
            <header className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <span className="grid size-10 place-items-center rounded-full bg-gold text-gold-fg">
                <Sparkles aria-hidden className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id={titleId} className="text-sm font-semibold leading-tight">
                  Travel assistant
                </h2>
                <p className="text-xs text-muted">Demo: prepared answers, not live AI</p>
              </div>
              <button type="button" onClick={reset} aria-label="Clear conversation" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-fg/10 hover:text-fg">
                <RotateCcw aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={close} aria-label="Close assistant" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-fg/10">
                <X aria-hidden className="size-5" />
              </button>
            </header>

            <div ref={log} role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div className={cn("max-w-[88%] space-y-3", m.role === "user" && "items-end")}>
                    <p
                      className={cn(
                        "whitespace-pre-line rounded-2xl px-4 py-3 text-[0.92rem] leading-relaxed",
                        m.role === "user" ? "rounded-br-md bg-gold text-gold-fg" : "rounded-bl-md border border-line bg-surface",
                      )}
                    >
                      {m.text}
                    </p>
                    {m.slugs && m.slugs.length > 0 && (
                      <ul className="space-y-2">
                        {m.slugs.map((s) => {
                          const t = getTour(s);
                          if (!t) return null;
                          return (
                            <li key={s}>
                              <Link
                                href={`/tours/${t.slug}/`}
                                onClick={close}
                                className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-sm transition-colors hover:border-gold"
                              >
                                <span className="min-w-0">
                                  <span className="block truncate font-medium">{t.title}</span>
                                  <span className="text-xs text-muted">{t.durationLabel}</span>
                                </span>
                                <span className="tabular shrink-0 text-gold">{t.priceFrom !== undefined ? `from ${money(t.priceFrom)}` : "Request a quote"}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-2.5">
                    <TypingDots />
                  </div>
                </div>
              )}
            </div>

            {!typing && last?.role === "assistant" && last.followUps && (
              <div className="flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
                {last.followUps.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => ask(f)}
                    className="min-h-11 shrink-0 rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-gold hover:text-gold"
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(draft);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <label htmlFor={`${titleId}-in`} className="sr-only">
                Your question
              </label>
              <input
                ref={input}
                id={`${titleId}-in`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about timing, routes, budgets…"
                autoComplete="off"
                maxLength={200}
                className="min-h-12 min-w-0 flex-1 rounded-full border border-line-strong bg-surface px-5 text-base outline-none transition-[border-color,box-shadow] focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)] sm:text-sm"
              />
              <button
                type="submit"
                disabled={!draft.trim() || typing}
                aria-label="Send question"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-gold-fg transition-[filter,opacity,transform] hover:brightness-110 active:scale-95 disabled:opacity-40"
              >
                <ArrowUp aria-hidden className="size-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
