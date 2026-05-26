"use client";

import { DISCOUNT_TIERS } from "@/lib/challenge-config";
import { cn } from "@/lib/utils";

type TierProgressProps = {
  elapsedSeconds: number;
  isActive: boolean;
};

const MAX_DISPLAY_SECONDS = 75;

export function TierProgress({ elapsedSeconds, isActive }: TierProgressProps) {
  const pct = Math.min(100, (elapsedSeconds / MAX_DISPLAY_SECONDS) * 100);
  const minutes = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  return (
    <div className="space-y-3">
      {/* Timer */}
      <p
        className={cn(
          "text-center text-4xl font-bold text-white tabular-nums tracking-tight",
          isActive && elapsedSeconds > 0 && "animate-pulse"
        )}
      >
        {String(minutes).padStart(2, "0")}:{String(secs).padStart(2, "0")}
      </p>

      {/* Progress bar */}
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-purple-300 to-white transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Tier markers */}
      <div className="flex justify-between text-[10px] font-semibold">
        {DISCOUNT_TIERS.map((tier) => {
          const achieved = elapsedSeconds >= tier.seconds;
          return (
            <div
              key={tier.seconds}
              className={cn(
                "flex flex-col items-center gap-0.5 transition-all duration-200",
                achieved ? "text-white scale-110" : "text-white/40"
              )}
            >
              <span
                className={cn(
                  "size-5 rounded-full flex items-center justify-center text-[9px]",
                  achieved
                    ? "bg-white text-zepto-purple animate-stamp-in"
                    : "bg-white/10"
                )}
              >
                {achieved ? "✓" : tier.seconds}
              </span>
              <span>{tier.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
