# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Identity

Buildathon prototype of **Magic Moment** — Zepto's in-app voice challenge mechanic. Users say their favorite letter as long as they can (9 PM–2 AM) to earn tiered discounts (₹20/₹40/₹100). Built solo by Geetha Poosarla for the Zepto "Scream for Ice Cream" buildathon.

Single demo user, no auth (localStorage phone gate). Not a real Zepto build — no proprietary assets.

Source documents live in the parent directory (`../`): `PRD1.md`, `Plan1.md`, `UserFlows1.md`, `Grill-Me-Findings.md`, `Brand.md`, `Discovery.md`.

## Commands

```bash
pnpm dev          # Start dev server at http://localhost:3000
pnpm build        # Production build (type-checks + compiles)
pnpm start        # Serve production build
```

No test runner, linter, or formatter is configured.

## Stack

Next.js 16 (App Router) / React 19 / TypeScript / Tailwind v4 (CSS-based `@theme`) / pnpm / Vercel deploy.

**Next.js 16 is newer than most training data.** Before writing Server Actions, route handlers, middleware, or anything using `next/*` imports — consult `node_modules/next/dist/docs/` or the AGENTS.md warning. Do NOT assume Next.js 14/15 patterns transfer.

## Architecture

### Data flow

```
Browser → Static Server Component (app/page.tsx)
            → renders MockHomeFrame > CategoryGrid + PromoBanner + RunTile

User taps START CHALLENGE → RunTile (client)
            → PrivacyModal (mic-permission, first time only)
            → ChallengeScreen mounts
            → useAudioDetector hook: getUserMedia → AudioContext → AnalyserNode
            → requestAnimationFrame loop → amplitude detection → timer
            → User taps STOP → result computed → discount tier matched
            → Result saved to localStorage
            → RunTile shows results + "SHARE YOUR MAGIC MOMENT"
            → ShareCard generates PNG via html-to-image
```

**Entirely client-side.** No server actions, no database queries, no API calls. All state in React + localStorage.

### Component layers

- `components/zepto/MockHomeFrame` — fake Zepto app chrome (header, search bar, categories, footer). Wraps all pages via LoginGate.
- `components/zepto/LoginGate` — phone number gate (localStorage flag).
- `components/zepto/CategoryGrid` — scrollable category tiles with product images.
- `components/zepto/PromoBanner` — promotional section.
- `components/run/RunTile` — Magic Moment entry tile + results display + ShareCard integration.
- `components/run/ChallengeScreen` — orchestrator: letter picker → countdown → recording → results.
- `components/run/AudioVisualizer` — 32-bar real-time frequency visualization.
- `components/run/TierProgress` — progress bar with tier milestones + timer.
- `components/run/LetterPicker` — horizontal A-Z letter selector.
- `components/run/ShareCard` — PNG export via `html-to-image` (9:16 + 1:1 aspects).
- `components/run/PrivacyModal` — mic-permission + share-confirm modals.
- `components/run/Sparkles` — decorative SVG elements.
- `components/ui/` — inlined shadcn-equivalent primitives (Button, Dialog, Card).

### Audio engine (`lib/use-audio-detector.ts`)

Custom React hook wrapping Web Audio API. `getUserMedia` → `AudioContext` → `AnalyserNode` (fftSize: 256). Amplitude detection with 500ms grace period for breathing gaps. Returns `{ state, amplitudeData, elapsedSeconds, error, start, stop, reset, getElapsed }`. The `start()` function returns a boolean indicating success/failure. Double-start is guarded.

### Challenge config (`lib/challenge-config.ts`)

Constants: `CHALLENGE_HOURS` (9 PM–2 AM), `DISCOUNT_TIERS` (30s/60s/60s+), `AMPLITUDE_THRESHOLD` (30/255).
Helpers: `isWithinChallengeWindow()`, `getEarnedDiscount()`, `formatDuration()`.
Types: `ChallengeResult`, `DiscountTier`.

### localStorage keys

| Key | Purpose |
|-----|---------|
| `zepto-yourun-logged-in` | Phone gate bypass (LoginGate) |
| `zepto-magic-moment-mic-shown` | Mic permission modal (show once, set on confirm) |
| `zepto-magic-moment-result` | Last challenge result JSON |
| `zepto-magic-moment-dev-override` | Skip time window check (settings toggle) |

## Styling

Tailwind v4 with CSS-based `@theme` in `app/globals.css`. All brand tokens prefixed `zepto-` (e.g., `bg-zepto-accent`, `bg-zepto-purple`, `rounded-tile`, `rounded-pill`). Custom animations: `animate-stamp-in`, `animate-read-fade-in`, `animate-pulse-glow`, `animate-countdown-pop`, `animate-tier-unlock`.

Light mode only — dark mode is force-locked in CSS.

## Voice Rules (load-bearing for any copy changes)

- Fond, not analytical
- Specific, not generic
- Permission-earning before personality-declaring
- "You made this," never "we know you"
- No surveillance read, no metro-coded English insider voice
- No emoji in default product/transactional copy
- ALL CAPS reserved for primary product CTAs only (`START CHALLENGE`, `SHARE YOUR MAGIC MOMENT`)

## Design constraints (per PRD1)

- No payments, email, push notifications, or streaks
- No real Zepto wordmark or proprietary assets
- `localStorage` for all state (no backend)
- `html-to-image` for client-side PNG card export (9:16 and 1:1 aspect ratios)
- 9 PM–2 AM time window with dev override in settings
- Amplitude detection only — no audio recording or storage

## Legacy code (unused but present)

These files exist from the original "Your Run" accumulator mechanic but are not imported by any current code:
- `lib/supabase.ts`, `lib/supabase-server.ts` — Supabase clients (unused)
- `lib/utils.ts` — only `cn()` is used; other helpers (`formatTimeBand`, `getWeekday`, `pluralize`, `categoryLabel`) are dead code
- `supabase/schema.sql` — database schema for deleted order-tracking feature
