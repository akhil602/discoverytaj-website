# Discovery Taj

Static, AI-first tourism site for Golden Triangle, day and private tours (Agra, Delhi, Jaipur, Fatehpur Sikri, Mathura & Vrindavan).

Next.js 16 (App Router, `output: "export"`), TypeScript, Tailwind v4, `motion`, Lenis, lucide-react. No backend.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

Design tokens, motion principles and the component inventory are in [DESIGN.md](./DESIGN.md).

## Where things live

| Path | What |
|---|---|
| `src/data/*` | tours, destinations, experiences, articles, testimonials, FAQs (typed, single source) |
| `src/config/images.ts` | image registry with alt text and licence credits. Files are in `public/images` |
| `src/config/site.ts` | brand name, contact details, nav and footer links. **Placeholders: replace** |
| `src/services/tripPlannerService.ts` | planner, budget, recommendations, suggestions, chat. Pure functions |
| `src/components/{ai,hero,tours,...}` | UI by feature |

## Honest status of "AI"

Planner, budget optimizer, travel match and assistant are **rule-based demos on structured data**, labelled as such in the UI. To connect a real model, implement `TripPlannerProvider` (see the service file) against your own server endpoint and swap `tripPlanner`. Never put API keys in this front end.

## Forms

Enquiry and newsletter forms validate on the client. With no endpoint configured they do **not** report success; they explain nothing was sent and offer a `mailto:` fallback. Set `NEXT_PUBLIC_FORM_ENDPOINT` at build time to a server that accepts JSON `POST` to enable real submission (`src/lib/submit.ts`).

## Chat assistant

The chat window (bottom right) opens a help hub: chat, email, WhatsApp and phone. The chat is a website assistant that runs entirely in the browser, with no server and no AI service. `src/lib/chatEngine.ts` reads the visitor's message (days, places, themes, services, booking and contact questions) and answers from the same tours, destinations, services and FAQs the pages use, so replies stay in step with the site. It remembers earlier details for follow-ups such as "what about 7 days?". It never states a price, because none are published. Extend its knowledge by editing the data files, or add rules in `chatEngine.ts`.

## Content to replace before launch

Logo (`src/components/common/Logo.tsx`), contact details, prices/ratings/reviews (all demo), About copy and team, Terms/Privacy (placeholder text, needs legal review).

## Photos

Self-hosted WebP from Wikimedia Commons under CC BY / CC BY-SA / CC0 / Free Art licences. Credits are listed at `/credits/` and in the photo viewer.

## Scrolling and performance rules

- **Native scrolling only.** No smooth-scroll library and no wheel/touch handlers. `src/lib/scroll.ts` only toggles `overflow` for modals, with `scrollbar-gutter: stable` so locking never shifts layout.
- **Scroll-linked effects are CSS scroll timelines** (`.reveal`, `.parallax-hero`, `.draw-*`, `.travel-x` in `globals.css`), so there is no JavaScript per scroll frame. Browsers without `animation-timeline` just show the content.
- **No `backdrop-filter` on anything fixed, animated or over moving imagery.** Use `glass-lite`; reserve `glass` for the header and dropdowns.
- **Decorative loops pause offscreen** via `useVisibleFlag` / `VisibilityGate` (`data-visible="false"` pauses CSS animations).
- **Links do not prefetch by default** (`components/common/Link.tsx`); static-export hosts that do not map prefetch payload paths would otherwise 404 on every in-view link.
- Below-the-fold sections opt into `content-visibility` with `<Section cv={estimatedHeight}>`.
