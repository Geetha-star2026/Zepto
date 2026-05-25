# Your Run — Zepto Buildathon Prototype

A clickable demo of **Your Run** — the in-app cross-order accumulator mechanic from the Zepto "Scream for Ice Cream" buildathon. Built solo by Geetha Poosarla, 2026-05-25.

> **What it is**: a home-tile mechanic that builds a private identity artifact from impulse orders, then offers a shareable Card. Mechanic spec lives in `../PRD.md`; voice rules in `../Brand.md`; demo flows in `../UserFlows.md`.

---

## Stack

Next.js 16 (App Router, Server Actions) · React 19 · Tailwind v4 · Supabase free tier · pnpm · Vercel-deployable.

## Local development

```bash
pnpm install
pnpm dev
# open http://localhost:3000
```

Requires `.env.local` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_DEMO_USER_ID`.

---

## First-time setup (3 steps)

### 1. Run the schema in Supabase

Open Supabase dashboard → SQL Editor → New query → paste the entire contents of `supabase/schema.sql` → Run.

Creates `users`, `orders`, `read_history` tables with RLS, seeds 3 demo orders so the tile lands hot on first load.

### 2. Verify locally

```bash
pnpm dev
```

Open http://localhost:3000. You should see:
- Run tile with 3 stamps (2 purple = ice cream, 1 yellow = biscuit)
- A Read line like *"You're a Wednesday-night Magnum kind of human."*
- "Share Your Run" button

### 3. Deploy to Vercel

**GitHub + Vercel UI (recommended):**

```bash
gh repo create zepto-yourun --private --source=. --remote=origin --push
```

Then vercel.com/new → import `zepto-yourun` → add the three `NEXT_PUBLIC_*` env vars → Deploy.

**Vercel CLI (no GitHub):**

```bash
pnpm dlx vercel
```

Follow prompts. Add env vars when asked or via the dashboard after.

---

## Demo path (for buildathon judging)

1. Land on `/` → Run tile shows seeded entries + Read
2. Tap **Simulate an impulse order** → pick a SKU + time → ADD → tile updates
3. Repeat 2–3 times → Read crystallises into a new line
4. Tap **Share Your Run** → see Card preview (9:16 or 1:1) → Download PNG
5. Open `/settings` → Pause or Reset Run → privacy controls visible

## Architecture

```
USER (browser)
    │
    ▼
Next.js 16 App Router (Vercel)
    ├── /                Mock Zepto home + RunTile + Simulator
    ├── /settings        Pause / Reset / "what we don't do"
    └── Server Actions   app/actions/orders.ts
            │
            ▼
        Supabase (free tier)
        ├── users          single demo user
        ├── orders         seeded + simulated
        └── read_history   audit log
```

- **Read engine**: `lib/read-engine.ts` — rule-based, 15 templates in `data/read-templates.json`, no LLM
- **Card export**: `html-to-image` client-side PNG render
- **Privacy surface**: First-Read modal + share-confirmation modal + Settings opt-out

## What this is NOT

- Not a real Zepto build — no proprietary assets, mock home chrome
- No payments, no email, no push notifications, no streaks (per PRD §12 + §15 design floor)
- Not legally reviewed for DPDP — privacy surface is demonstrated, not audited
- Not multi-user — single demo user (`00000000-0000-0000-0000-000000000001`)

---

## Source documents (parent folder)

- `../PRD.md` — what to build + success metrics
- `../Brand.md` — palette, voice, "what this brand is NOT"
- `../UserFlows.md` — Riya + Hostel Group demo paths
- `../IMPLEMENTATION_GUIDE.md` — full build spec
- `../Discovery.md` — problem framing
