# Discovery Taj — Design System

AI-era luxury travel. Dark-first, hybrid theme (light toggle). Premium, minimal, cinematic photography, editorial type, restrained motion.

Stack: Next.js App Router (`output: "export"`), TypeScript, Tailwind v4, `motion` (Framer Motion), Lenis, lucide-react. GSAP not added unless a scroll-scrub need proves it.

## 1. Color tokens (semantic, CSS variables)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0B0D12` midnight | `#FAF6EE` warm ivory | page |
| `--surface` | `#12151D` | `#FFFFFF` | cards |
| `--surface-2` | `#1A1E29` | `#F2ECDF` | raised/inset |
| `--border` | `rgba(246,241,231,.10)` | `rgba(11,13,18,.10)` | hairlines |
| `--fg` | `#F6F1E7` | `#14161C` | text |
| `--fg-muted` | `#A7AAB4` | `#4A4E5A` | secondary text (>=4.5:1) |
| `--gold` | `#D9B873` champagne | `#8A6A2B` | primary accent, CTA |
| `--gold-fg` | `#14100A` | `#FFFFFF` | text on gold |
| `--rose` | `#D9707A` Jaipur pink | `#B14753` | secondary accent |
| `--indigo` | `#5B61D6` | `#3F45B0` | AI accent |
| `--emerald` | `#4FA391` | `#2F7A6A` | success / budget |
| `--danger` | `#F0707A` | `#B3261E` | errors |

AI gradient: `gold -> rose -> indigo` at low opacity, used only for aurora backgrounds, gradient borders, AI badge. No neon.

## 2. Typography

- UI/body: **Geist** (via `next/font/google`), 16px base, line-height 1.6, measure 60-72ch.
- Display/editorial: **Instrument Serif**, tight tracking, large.
- Mono/numbers: Geist Mono, `tabular-nums` for prices/budgets.

Scale (fluid, clamp): `display 56-120`, `h1 40-72`, `h2 32-52`, `h3 22-28`, `lead 18-20`, `body 16`, `small 14`, `micro 12`. Weights: 400 body, 500 labels, 600 UI headings; serif display at 400.

## 3. Spacing, radius, elevation

- 8px grid: 4/8/12/16/24/32/48/64/96/128.
- Container: max 1280px, gutters 16 / 24 / 32.
- Radius: `sm 10`, `md 16`, `lg 24`, `xl 32`, `pill 999`.
- Shadow: `e1` card rest, `e2` card hover, `e3` floating (nav, widget, assistant). Single ladder, no ad-hoc shadows.
- z-index: content 0, sticky 20, nav 40, drawer 50, assistant 60, toast 80.

## 4. Motion principles

- Purposeful: every motion shows cause/effect or hierarchy. Max 1-2 hero movers per viewport.
- Only `transform` + `opacity`. Backdrop blur limited to nav + 1-2 overlays.
- Tokens: `fast 150ms`, `base 300ms`, `slow 600ms`, `cinematic 1100ms`.
- Easings: `out = cubic-bezier(.22,1,.36,1)` (arrive), `in = cubic-bezier(.64,0,.78,0)` (leave), spring `{stiffness:260, damping:28}` for UI.
- Exit = ~65% of enter. Stagger 40-70ms. Interruptible, never blocks input.
- Reveal-on-scroll once (`viewport once`, margin -10%).
- `prefers-reduced-motion`: Lenis off, parallax off, reveals become instant fades, marquee paused, hero crossfade stops.

## 5. Component inventory

- layout: `SiteHeader`, `MobileDrawer`, `SiteFooter`, `Container`, `Section`, `SmoothScroll`, `ThemeToggle`
- hero: `Hero`, `HeroSearch` (AI widget), `FloatingChip`
- tours: `TourCard`, `TourGrid`, `TourFilters`, `TourHero`, `ItineraryTimeline`, `Gallery`, `StickyBooking`, `ReviewList`
- destinations: `GoldenTriangle` (animated route), `DestinationCard`
- experiences: `ExperienceBento`
- editorial: `ArticleCard`, `MagazineGrid`
- ai: `PlannerWizard`, `PlanResult`, `BudgetBreakdown`, `BudgetOptimizer`, `TravelMatch`, `AssistantFab`, `AssistantPanel`, `TypingDots`
- forms: `EnquiryForm`, `Field`, `Select`, `Chip`, `Newsletter`
- common: `Button`, `MagneticButton`, `Badge`, `Rating`, `Reveal`, `Counter`, `Marquee`, `SpotlightCard`, `Skeleton`, `Tooltip`, `AuroraBackground`, `SafeImage`

## 6. Information architecture

`/` home, `/tours`, `/tours/[slug]` (SSG), `/golden-triangle`, `/day-tours`, `/experiences`, `/ai-trip-planner`, `/about`, `/contact`, `/faqs`, `/terms`, `/privacy`. All nav and footer links resolve.

## 7. Data and services

- `src/data/*`: tours, destinations, experiences, articles, testimonials, faqs (typed, single source).
- `src/config/images.ts`: every image URL, alt, focal point. One image per use, no reuse across unrelated tours.
- `src/services/tripPlannerService.ts`: `generateTripPlan`, `generateBudgetBreakdown`, `recommendTours`, `generateTravelSuggestions`, `generateChatResponse`. Pure functions, async-shaped for later LLM swap. All output labelled **Demo recommendation, not live AI**. No secrets client-side.
- Enquiry form: client validation, no fake success. Submission goes through `submitEnquiry()` adapter; with no endpoint configured it shows "not connected yet" and offers `mailto:` fallback.

## 8. Accessibility and performance

- Contrast >= 4.5:1 text, 3:1 UI. Visible 2px gold focus ring. Skip link. One `h1` per page.
- 44px touch targets. Labels on every field. `aria-live` for assistant, form errors, plan generation.
- `next/image` unoptimized (static export) with explicit sizes, `loading=lazy` below fold, hero `priority`.
- Dynamic import for assistant panel, planner results, gallery lightbox.
- Responsive checks: 360, 390, 430, 768, 1024, 1280, 1440, 1920. No horizontal overflow.

## 9. Open items

- `./reference/` image not present in the repo at start. Direction taken from brief; swap tokens if reference arrives.
- Company logo not supplied. Wordmark "Discovery Taj" placeholder, easy to replace in `SiteHeader`.
- Prices, ratings, reviews are demo data and labelled as such.
