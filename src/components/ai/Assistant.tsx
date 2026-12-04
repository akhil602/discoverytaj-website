"use client";

import Link from "@/components/common/Link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUp, Mail, MessageCircle, Phone, RotateCcw, Sparkles, X } from "lucide-react";
import { Fragment, useCallback, useEffect, useId, useRef, useState } from "react";
import { getTour } from "@/data/tours";
import { site } from "@/config/site";
import { answer, CHAT_STARTERS, GREETING, type ChatLink, type ChatMemory } from "@/lib/chatEngine";
import { cn } from "@/lib/cn";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { TypingDots } from "./TypingDots";

interface Msg {
  id: number;
  role: "user" | "assistant";
  text: string;
  slugs?: string[];
  followUps?: string[];
  links?: ChatLink[];
}

type View = "hub" | "chat";

const STORE_KEY = "dt-chat-v3";
const TEASER_KEY = "dt-chat-teaser";

const WELCOME: Msg = { id: 0, role: "assistant", text: GREETING, followUps: CHAT_STARTERS };

const WHATSAPP_HREF = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}! I'm interested in planning a trip to India and would like help creating a customised itinerary.`)}`;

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

/** Turns site paths such as /contact/ in a reply into links. */
function Rich({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const parts = text.split(/(\/(?:contact|ai-trip-planner|tours|day-tours|golden-triangle|services|destinations|journal)\/[\w\-/?=&]*)/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <Link key={i} href={p} onClick={onNavigate} className="text-gold underline underline-offset-4">
            {p}
          </Link>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function Assistant() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("hub");
    // This component is loaded with ssr:false, so reading sessionStorage during init is safe.
  const [msgs, setMsgs] = useState<Msg[]>(() => load());
  const [busy, setBusy] = useState(false);
  const memory = useRef<ChatMemory>({});
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const hubFirst = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idRef = useRef(Math.max(...msgs.map((m) => m.id)) + 1);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(msgs.filter((m) => m.text).slice(-40)));
    } catch {
      /* ignore */
    }
  }, [msgs]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: busy || reduce ? "auto" : "smooth" });
  }, [msgs, busy, view, reduce]);

  const close = useCallback(() => setOpen(false), []);

  // A short friendly nudge, shown once per browser session, then gone.
  const [teaser, setTeaser] = useState(false);
  const dismissTeaser = useCallback(() => {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      if (sessionStorage.getItem(TEASER_KEY)) return;
    } catch {
      return;
    }
    const show = setTimeout(() => setTeaser(true), 5000);
    const hide = setTimeout(dismissTeaser, 15000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [dismissTeaser]);

  useEffect(() => {
    if (!open) return;
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    if (isMobile) lockScroll();
    (view === "chat" ? input.current : hubFirst.current)?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (isMobile) unlockScroll();
    };
  }, [open, view, close]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = useCallback(
    (text: string) => {
      const q = text.trim().slice(0, 2000);
      if (!q || busy) return;
      setDraft("");
      setMsgs((m) => [...m, { id: idRef.current++, role: "user", text: q }]);
      setBusy(true);
      // The answer is instant; a short pause makes the reply feel like a conversation rather than a flash.
      timer.current = setTimeout(
        () => {
          const { reply, memory: next } = answer(q, memory.current);
          memory.current = next;
          setMsgs((m) => [...m, { id: idRef.current++, role: "assistant", text: reply.text, slugs: reply.tourSlugs, followUps: reply.followUps, links: reply.links }]);
          setBusy(false);
        },
        reduce ? 120 : 450 + Math.random() * 350,
      );
    },
    [busy, reduce],
  );

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    idRef.current = 1;
    memory.current = {};
    setMsgs([WELCOME]);
    setBusy(false);
  };
  // Keep the launcher clear of the sticky booking bar on tour pages (mobile).
  const raised = /^\/tours\/[^/]+\/?$/.test(pathname);
  const last = msgs[msgs.length - 1];

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.8, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.9, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.6 }}
            className={cn("fixed right-4 z-[60] flex items-center gap-3 sm:right-6", raised ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6")}
          >
            {teaser && (
              <div role="status" className="relative hidden max-w-[13rem] rounded-2xl sm:block rounded-r-md border border-line bg-surface px-4 py-3 pr-9 text-sm shadow-e3">
                Hi! Need help planning your trip?
                <button
                  type="button"
                  onClick={dismissTeaser}
                  aria-label="Dismiss"
                  className="absolute right-1 top-1 grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-fg/10 hover:text-fg"
                >
                  <X aria-hidden className="size-3.5" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                dismissTeaser();
                setOpen(true);
              }}
              aria-label="Open chat and contact options"
              className="group relative flex h-12 w-12 items-center justify-center gap-2.5 rounded-full bg-gold sm:h-14 sm:w-auto sm:justify-start sm:pl-4 sm:pr-5 text-[0.95rem] font-semibold text-gold-fg shadow-[0_10px_30px_-8px_color-mix(in_oklab,var(--gold)_75%,transparent)] transition-[filter,transform] hover:brightness-110 active:scale-95"
            >
              <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-gold opacity-40 motion-safe:animate-ping [animation-duration:2.6s]" />
              <MessageCircle aria-hidden className="size-6 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-[1.03]" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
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
              {view === "chat" && (
                <button type="button" onClick={() => setView("hub")} aria-label="Back to contact options" className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-fg/10">
                  <ArrowLeft aria-hidden className="size-5" />
                </button>
              )}
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-gold-fg">
                <Sparkles aria-hidden className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id={titleId} className="text-sm font-semibold leading-tight">
                  {view === "hub" ? "How can we help?" : "Trip assistant"}
                </h2>
                <p className="truncate text-xs text-muted">
                  {view === "hub" ? "We're here to assist with your trip." : "Answers from our published tours"}
                </p>
              </div>
              {view === "chat" && (
                <button type="button" onClick={reset} aria-label="Clear conversation" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-fg/10 hover:text-fg">
                  <RotateCcw aria-hidden className="size-4" />
                </button>
              )}
              <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-fg/10">
                <X aria-hidden className="size-5" />
              </button>
            </header>

            {view === "hub" ? (
              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                <p className="text-sm text-muted">Ask about tours, destinations, itineraries, bookings or anything else about travelling with us.</p>
                <button
                  ref={hubFirst}
                  type="button"
                  onClick={() => setView("chat")}
                  className="group flex w-full items-center gap-4 rounded-xl border border-line bg-surface p-4 text-left transition-colors hover:border-gold"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Sparkles aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Chat with our assistant</span>
                    <span className="block text-sm text-muted">Instant answers about our tours</span>
                  </span>
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                </button>
                <Link
                  href="/contact/?intent=custom"
                  onClick={close}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-gold"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Mail aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Email our team</span>
                    <span className="block text-sm text-muted">A trip designer replies personally</span>
                  </span>
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                </Link>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-[#25D366]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                    <MessageCircle aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Chat on WhatsApp</span>
                    <span className="block text-sm text-muted">{site.phone}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
                </a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center gap-2 px-1 text-sm text-muted transition-colors hover:text-fg">
                  <Phone aria-hidden className="size-4" /> Prefer to talk? Call {site.phone}
                </a>
              </div>
            ) : (
              <>
                <div ref={log} role="log" aria-live="polite" aria-relevant="additions text" className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5">
                  {msgs.map((m) => {
                    return (
                      <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                        <div className={cn("max-w-[88%] space-y-3", m.role === "user" && "items-end")}>
                          <p
                            className={cn(
                              "whitespace-pre-line rounded-2xl px-4 py-3 text-[0.92rem] leading-relaxed",
                              m.role === "user" ? "rounded-br-md bg-gold text-gold-fg" : "rounded-bl-md border border-line bg-surface",
                            )}
                          >
                            {m.role === "assistant" ? <Rich text={m.text} onNavigate={close} /> : m.text}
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
                                      className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-sm transition-colors hover:border-gold"
                                    >
                                      <span className="min-w-0">
                                        <span className="block truncate font-medium">{t.title}</span>
                                        <span className="text-xs text-muted">{t.durationLabel}</span>
                                      </span>
                                      <span className="inline-flex shrink-0 items-center gap-1 text-gold">
                                        View <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                          {m.links && m.links.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {m.links.map((l) =>
                                l.href.startsWith("http") ? (
                                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-gold hover:text-gold">
                                    {l.label}
                                  </a>
                                ) : (
                                  <Link key={l.href} href={l.href} onClick={close} className="inline-flex min-h-10 items-center rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-gold hover:text-gold">
                                    {l.label}
                                  </Link>
                                ),
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {busy && (
                    <div className="flex justify-start">
                      <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-2.5 text-sm text-muted">
                        <TypingDots /> Looking through our tours
                      </div>
                    </div>
                  )}
                </div>

                {!busy && last?.role === "assistant" && last.followUps && last.followUps.length > 0 && (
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
                  className="border-t border-line p-3"
                >
                  <div className="flex items-end gap-2">
                    <label htmlFor={`${titleId}-in`} className="sr-only">
                      Your question
                    </label>
                    <textarea
                      ref={input}
                      id={`${titleId}-in`}
                      value={draft}
                      rows={1}
                      onChange={(e) => {
                        setDraft(e.target.value);
                        e.target.style.height = "auto";
                        e.target.style.height = `${Math.min(e.target.scrollHeight, 112)}px`;
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          ask(draft);
                        }
                      }}
                      placeholder="Ask about tours, dates, regions…"
                      maxLength={2000}
                      className="min-h-12 min-w-0 flex-1 resize-none rounded-3xl border border-line-strong bg-surface px-5 py-3 text-base leading-snug outline-none transition-[border-color,box-shadow] focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)] sm:text-sm"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim() || busy}
                      aria-label="Send question"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-gold-fg transition-[filter,opacity,transform] hover:brightness-110 active:scale-95 disabled:opacity-40"
                    >
                      <ArrowUp aria-hidden className="size-5" />
                    </button>                  </div>
                  <p className="mt-2 px-2 text-center text-[0.7rem] leading-snug text-muted">Answers come from our published tour information. Prices and availability are confirmed by our team.</p>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
