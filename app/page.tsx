import { createClient, DEMO_USER_ID } from "@/lib/supabase-server";
import { computeRead } from "@/lib/read-engine";
import type { Order } from "@/lib/supabase";
import { MockHomeFrame } from "@/components/zepto/MockHomeFrame";
import { RunTile } from "@/components/run/RunTile";
import { OrderSimulator } from "@/components/simulator/OrderSimulator";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", DEMO_USER_ID)
    .order("ordered_at", { ascending: false });

  const typedOrders = (orders ?? []) as Order[];
  const { read } = computeRead(typedOrders);

  return (
    <MockHomeFrame>
      <RunTile orders={typedOrders} read={read} />

      <div className="pt-4">
        <OrderSimulator />
      </div>

      <div className="pt-2">
        <h3 className="text-[11px] uppercase tracking-wide text-zepto-text-mute font-semibold mb-2">
          About this prototype
        </h3>
        <p className="text-xs text-zepto-text-sec leading-relaxed">
          Demo for the Zepto &quot;Scream for Ice Cream&quot; buildathon. Your
          Run is a cross-order accumulator that builds a private identity
          artifact from impulse orders. Mechanic spec in PRD.md; voice rules in
          Brand.md.
        </p>
      </div>
    </MockHomeFrame>
  );
}
