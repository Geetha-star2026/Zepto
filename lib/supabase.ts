"use client";

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export const DEMO_USER_ID =
  process.env.NEXT_PUBLIC_DEMO_USER_ID ??
  "00000000-0000-0000-0000-000000000001";

export type OrderCategory = "ice_cream" | "biscuit" | "chocolate" | "chip" | "other";

export type Order = {
  id: string;
  user_id: string;
  sku: string;
  brand: string;
  category: OrderCategory;
  ordered_at: string;
  created_at: string;
};

export type ReadHistory = {
  id: string;
  user_id: string;
  template_id: string;
  read_text: string;
  confidence: number;
  surfaced_at: string;
};
