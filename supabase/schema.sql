-- =============================================================
-- Zepto "Your Run" — Supabase schema + seed
-- =============================================================
-- Paste this whole file into Supabase SQL Editor (https://supabase.com/dashboard)
-- → SQL Editor → New Query → paste → Run.
-- Idempotent: safe to run multiple times.
-- =============================================================

-- Custom enum for impulse categories
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_category') THEN
    CREATE TYPE order_category AS ENUM ('ice_cream', 'biscuit', 'chocolate', 'chip', 'other');
  END IF;
END$$;

-- =============================================================
-- TABLES
-- =============================================================

CREATE TABLE IF NOT EXISTS users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  sku         TEXT NOT NULL,
  brand       TEXT NOT NULL,
  category    order_category NOT NULL,
  ordered_at  TIMESTAMPTZ NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_user_time ON orders(user_id, ordered_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_brand     ON orders(user_id, brand);
CREATE INDEX IF NOT EXISTS idx_orders_category  ON orders(user_id, category);

CREATE TABLE IF NOT EXISTS read_history (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  template_id   TEXT NOT NULL,
  read_text     TEXT NOT NULL,
  confidence    NUMERIC(3,2) NOT NULL,
  surfaced_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_read_history_user_time
  ON read_history(user_id, surfaced_at DESC);

-- =============================================================
-- ROW LEVEL SECURITY (Prototype: open anon)
-- =============================================================
-- v1.1 note: replace open policies with auth.uid() = user_id once
-- real Supabase Auth is wired.

ALTER TABLE users        ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders       ENABLE ROW LEVEL SECURITY;
ALTER TABLE read_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon all users"        ON users;
DROP POLICY IF EXISTS "anon all orders"       ON orders;
DROP POLICY IF EXISTS "anon all read_history" ON read_history;

CREATE POLICY "anon all users"        ON users        FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "anon all orders"       ON orders       FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "anon all read_history" ON read_history FOR ALL USING (true) WITH CHECK (true);

-- =============================================================
-- SEED DATA — demo user + 3 seeded orders
-- =============================================================
-- Demo user UUID matches NEXT_PUBLIC_DEMO_USER_ID in .env.local.

INSERT INTO users (id, display_name) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Demo User')
ON CONFLICT (id) DO NOTHING;

-- Reset demo data for idempotent re-runs
DELETE FROM orders        WHERE user_id = '00000000-0000-0000-0000-000000000001';
DELETE FROM read_history  WHERE user_id = '00000000-0000-0000-0000-000000000001';

-- Seed three orders so the tile lands with a Read on first demo open
INSERT INTO orders (user_id, sku, brand, category, ordered_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Magnum Almond',         'Magnum',  'ice_cream', NOW() - INTERVAL '12 days 23 hours'),
  ('00000000-0000-0000-0000-000000000001', 'Magnum Double Caramel', 'Magnum',  'ice_cream', NOW() - INTERVAL '5 days 23 hours'),
  ('00000000-0000-0000-0000-000000000001', 'Parle-G',               'Parle',   'biscuit',   NOW() - INTERVAL '3 days');

-- =============================================================
-- Verification query (run separately to confirm)
-- =============================================================
-- SELECT count(*) AS orders FROM orders WHERE user_id = '00000000-0000-0000-0000-000000000001';
-- Expected: 3
