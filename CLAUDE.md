@AGENTS.md

# Zepto Your Run — Project CLAUDE.md

## Project Identity

Buildathon prototype of **Your Run** — Zepto's in-app cross-order accumulator mechanic. Built solo by Geetha Poosarla for the Zepto "Scream for Ice Cream" buildathon submission.

Inputs / sources of truth at `/Users/geethasalem/Documents/Zepto/`:
- `PRD.md` — what to build, P0 / v1.5 split, success metrics
- `Brand.md` — visual tokens, voice rules, "what this brand is NOT"
- `UserFlows.md` — Riya (LN-1 ∩ P1) + Hostel Group (LN-3) demo paths
- `IMPLEMENTATION_GUIDE.md` — build steps + file structure
- `Discovery.md` — full problem framing

**Deadline**: 11:00 PM tonight (2026-05-25).

## Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Server Actions) — see AGENTS.md, has breaking changes from older versions |
| Runtime | React 19 |
| Language | TypeScript |
| Styling | Tailwind v4 (CSS-based `@theme` in `app/globals.css`) |
| DB | Supabase free tier (Postgres + RLS) |
| UI primitives | shadcn-equivalent components (manually inlined, no CLI) |
| Card export | `html-to-image` |
| Icons | `lucide-react` |
| Package manager | pnpm |
| Deploy | Vercel hobby (auto-deploy on `git push`) |

## Critical: Next.js 16 Reality

Per AGENTS.md: APIs, conventions, file structure may differ from training data. Before writing Server Actions, route handlers, middleware, or anything using `next/*` imports — consult `node_modules/next/dist/docs/` for the actual current API. Do NOT assume Next.js 14/15 patterns transfer cleanly.

## Build Philosophy (project overrides)

- **Speed over polish** until 11 PM ships. Iterate after.
- **No real Zepto wordmark or proprietary assets** — buildathon-safe (avoids IP issues).
- **Auto-commit per task** (user-approved at session start).
- **No payments, no email, no push, no streak** — per PRD §12 + §15 design floor.
- **localStorage fallback OK** at demo time if Supabase is slow.

## Voice Rules (from Brand.md — load-bearing)

- Fond, not analytical
- Specific, not generic
- Permission-earning before personality-declaring
- No surveillance read — "you made this," never "we know you"
- No metro-coded English insider voice
- No emoji in default product / transactional copy
- ALL CAPS reserved for primary product CTAs (`ADD`, `SHARE YOUR RUN`)

## File Structure

```
zepto-yourun/
├── app/
│   ├── layout.tsx              # Root: fonts, providers
│   ├── page.tsx                # Mock Zepto home with Your Run tile
│   ├── globals.css             # Tailwind v4 + Zepto brand tokens
│   ├── actions/
│   │   └── orders.ts           # simulateOrder, resetRun Server Actions
│   └── settings/
│       └── page.tsx            # Pause, Reset, "what we don't do"
├── components/
│   ├── ui/                     # Button, Card, Dialog (inlined shadcn-equiv)
│   ├── run/
│   │   ├── RunTile.tsx
│   │   ├── Tally.tsx
│   │   ├── ReadLine.tsx
│   │   ├── ShareCard.tsx
│   │   └── PrivacyModal.tsx
│   ├── simulator/
│   │   └── OrderSimulator.tsx
│   └── zepto/
│       └── MockHomeFrame.tsx
├── lib/
│   ├── supabase.ts             # Browser client
│   ├── supabase-server.ts      # Server client (Server Actions)
│   ├── read-engine.ts          # Rule library scoring
│   └── utils.ts                # cn helper + date / category helpers
├── data/
│   ├── read-templates.json     # 15 curated templates
│   └── sku-catalog.json        # SKUs for simulator
├── supabase/
│   └── schema.sql              # Schema + seed (paste into Supabase SQL editor)
└── .env.local                  # Secrets (gitignored)
```
