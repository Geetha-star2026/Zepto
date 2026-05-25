"use client";

import * as React from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import skuCatalog from "@/data/sku-catalog.json";
import { simulateOrderAction } from "@/app/actions/orders";

type Sku = { sku: string; brand: string; category: string };

const CATEGORIES = [
  { id: "ice_cream", label: "Ice cream", icon: "🍦" },
  { id: "biscuit", label: "Biscuit", icon: "🍪" },
  { id: "chocolate", label: "Chocolate", icon: "🍫" },
  { id: "chip", label: "Chips", icon: "🥔" },
];

const TIME_BANDS = [
  { id: "now", label: "Right now", hoursOffset: 0 },
  { id: "late-night", label: "11:32 PM tonight", customHour: 23 },
  { id: "evening", label: "8 PM evening", customHour: 20 },
  { id: "afternoon", label: "3 PM afternoon", customHour: 15 },
];

export function OrderSimulator() {
  const skus = skuCatalog as Sku[];
  const [category, setCategory] = React.useState<string>("ice_cream");
  const [skuIdx, setSkuIdx] = React.useState<number>(0);
  const [timeBand, setTimeBand] = React.useState<string>("late-night");
  const [busy, setBusy] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filteredSkus = React.useMemo(
    () => skus.filter((s) => s.category === category),
    [skus, category]
  );

  React.useEffect(() => {
    setSkuIdx(0);
  }, [category]);

  const selectedSku = filteredSkus[skuIdx] ?? filteredSkus[0];

  const resolveOrderedAt = (): Date => {
    const band = TIME_BANDS.find((t) => t.id === timeBand);
    if (!band) return new Date();
    if (band.customHour !== undefined) {
      const d = new Date();
      d.setHours(band.customHour, Math.floor(Math.random() * 60), 0, 0);
      return d;
    }
    return new Date();
  };

  const handleSimulate = async () => {
    if (!selectedSku) return;
    setBusy(true);
    setFeedback(null);
    try {
      const result = await simulateOrderAction({
        sku: selectedSku.sku,
        brand: selectedSku.brand,
        category: selectedSku.category,
        orderedAt: resolveOrderedAt().toISOString(),
      });
      if (result.read) {
        setFeedback(`Order placed. New Read: "${result.read}"`);
      } else {
        setFeedback(`Order placed. Building your Run…`);
      }
    } catch (e) {
      setFeedback(`Couldn't simulate that order. ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-card border border-zepto-border bg-white p-4 space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-zepto-text mb-1">
          Simulate an impulse order
        </h3>
        <p className="text-xs text-zepto-text-sec">
          Demo control. Picks add to Your Run instantly.
        </p>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-wide text-zepto-text-mute mb-2 font-medium">
          Category
        </p>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={cn(
                "px-3 py-1.5 rounded-pill text-xs font-medium border transition",
                category === c.id
                  ? "bg-zepto-text text-white border-zepto-text"
                  : "bg-white text-zepto-text-sec border-zepto-border hover:border-zepto-text"
              )}
            >
              <span className="mr-1">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-wide text-zepto-text-mute mb-2 font-medium">
          SKU
        </p>
        <div className="flex gap-2 flex-wrap">
          {filteredSkus.map((s, i) => (
            <button
              key={s.sku}
              type="button"
              onClick={() => setSkuIdx(i)}
              className={cn(
                "px-3 py-1.5 rounded-button text-xs border transition",
                skuIdx === i
                  ? "bg-zepto-accent text-white border-zepto-accent"
                  : "bg-white text-zepto-text-sec border-zepto-border hover:border-zepto-accent"
              )}
            >
              {s.sku}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-wide text-zepto-text-mute mb-2 font-medium">
          Time
        </p>
        <div className="flex gap-2 flex-wrap">
          {TIME_BANDS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTimeBand(t.id)}
              className={cn(
                "px-3 py-1.5 rounded-button text-xs border transition",
                timeBand === t.id
                  ? "bg-zepto-text text-white border-zepto-text"
                  : "bg-white text-zepto-text-sec border-zepto-border hover:border-zepto-text"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleSimulate}
        disabled={busy || !selectedSku}
      >
        {busy ? (
          <>
            <Loader2 size={16} className="mr-2 animate-spin" />
            Placing…
          </>
        ) : (
          <>
            <Plus size={16} className="mr-1.5" />
            ADD {selectedSku?.sku}
          </>
        )}
      </Button>

      {feedback && (
        <p className="text-xs text-zepto-text-sec animate-read-fade-in">
          {feedback}
        </p>
      )}
    </div>
  );
}
