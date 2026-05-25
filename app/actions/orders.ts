"use server";

import { revalidatePath } from "next/cache";
import { createClient, DEMO_USER_ID } from "@/lib/supabase-server";
import { computeRead } from "@/lib/read-engine";
import type { Order } from "@/lib/supabase";

type SimulateInput = {
  sku: string;
  brand: string;
  category: string;
  orderedAt?: string;
};

export type SimulateResult = {
  ok: boolean;
  read: string | null;
  confidence: number;
  templateId: string | null;
  error?: string;
};

export async function simulateOrderAction(
  input: SimulateInput
): Promise<SimulateResult> {
  try {
    const supabase = await createClient();

    const orderedAt = input.orderedAt ?? new Date().toISOString();

    const { error: insertError } = await supabase.from("orders").insert({
      user_id: DEMO_USER_ID,
      sku: input.sku,
      brand: input.brand,
      category: input.category,
      ordered_at: orderedAt,
    });
    if (insertError) {
      return {
        ok: false,
        read: null,
        confidence: 0,
        templateId: null,
        error: insertError.message,
      };
    }

    const { data: orders } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", DEMO_USER_ID)
      .order("ordered_at", { ascending: false });

    const result = computeRead((orders ?? []) as Order[]);

    if (result.read && result.templateId) {
      await supabase.from("read_history").insert({
        user_id: DEMO_USER_ID,
        template_id: result.templateId,
        read_text: result.read,
        confidence: result.confidence,
      });
    }

    revalidatePath("/");
    revalidatePath("/settings");

    return {
      ok: true,
      read: result.read,
      confidence: result.confidence,
      templateId: result.templateId,
    };
  } catch (e) {
    return {
      ok: false,
      read: null,
      confidence: 0,
      templateId: null,
      error: (e as Error).message,
    };
  }
}

export async function resetRunAction(): Promise<{ ok: boolean }> {
  const supabase = await createClient();
  await supabase.from("orders").delete().eq("user_id", DEMO_USER_ID);
  await supabase.from("read_history").delete().eq("user_id", DEMO_USER_ID);
  revalidatePath("/");
  revalidatePath("/settings");
  return { ok: true };
}
