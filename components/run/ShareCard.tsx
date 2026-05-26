"use client";

import * as React from "react";
import { toPng } from "html-to-image";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  formatDuration,
  getEarnedDiscount,
  type ChallengeResult,
} from "@/lib/challenge-config";
import { Sparkle4, Sparkle4Small, StarPentagram } from "./Sparkles";

type ShareCardProps = {
  open: boolean;
  result: ChallengeResult | null;
  onClose: () => void;
};

type Aspect = "9:16" | "1:1";

export function ShareCard({ open, result, onClose }: ShareCardProps) {
  const [aspect, setAspect] = React.useState<Aspect>("9:16");
  const [busy, setBusy] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const [downloadError, setDownloadError] = React.useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setBusy(true);
    setDownloadError(false);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        backgroundColor: "#2c0a4a",
        cacheBust: true,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `magic-moment-${aspect.replace(":", "x")}.png`;
      a.click();
    } catch {
      setDownloadError(true);
    } finally {
      setBusy(false);
    }
  };

  React.useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open || !result) return null;

  const tier = getEarnedDiscount(result.durationSeconds);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-read-fade-in"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Share Your Magic Moment"
        className="relative w-full max-w-sm bg-white rounded-tile p-5 mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 text-zepto-text-mute hover:text-zepto-text z-10"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex items-center justify-between mb-4 pr-8">
          <h2 className="text-base font-semibold text-zepto-text">
            Share preview
          </h2>
          <div className="flex bg-zepto-surface rounded-pill border border-zepto-border text-xs">
            <button
              type="button"
              onClick={() => setAspect("9:16")}
              className={cn(
                "px-3 py-1 rounded-pill transition",
                aspect === "9:16"
                  ? "bg-zepto-text text-white"
                  : "text-zepto-text-sec"
              )}
            >
              9:16
            </button>
            <button
              type="button"
              onClick={() => setAspect("1:1")}
              className={cn(
                "px-3 py-1 rounded-pill transition",
                aspect === "1:1"
                  ? "bg-zepto-text text-white"
                  : "text-zepto-text-sec"
              )}
            >
              1:1
            </button>
          </div>
        </div>

        <div className="flex justify-center mb-4">
          <div
            ref={cardRef}
            data-share-card
            className={cn(
              "bg-gradient-to-br from-zepto-purple via-zepto-purple-mid to-zepto-accent rounded-tile p-6 flex flex-col justify-between relative overflow-hidden",
              aspect === "9:16"
                ? "w-[270px] h-[480px]"
                : "w-[360px] h-[360px]"
            )}
            style={{
              fontFamily:
                "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            {/* Decorative sparkles */}
            <StarPentagram className="absolute top-4 right-4 size-8 text-white/10" />
            <Sparkle4 className="absolute top-12 left-6 size-3 text-white/15" />
            <Sparkle4Small className="absolute bottom-16 right-8 size-2.5 text-white/12" />

            {/* Letter display */}
            <div>
              <p className="text-[11px] uppercase tracking-wide text-purple-200/70 font-medium">
                Magic Moment
              </p>
              <p
                className="text-4xl font-black text-white/20 mt-2 tracking-[0.3em]"
                style={{ letterSpacing: "0.2em" }}
              >
                {result.letter.repeat(aspect === "9:16" ? 7 : 9)}
              </p>
            </div>

            {/* Main copy */}
            <div className="flex-1 flex items-center">
              <div className="space-y-2">
                <p className="text-xl font-semibold text-white leading-snug">
                  I said {result.letter} for{" "}
                  {formatDuration(result.durationSeconds)}
                  {tier
                    ? ` and earned ${tier.label}!`
                    : "!"}
                </p>
                {tier && (
                  <div className="inline-block px-3 py-1 rounded-pill bg-yellow-400/90 text-zepto-purple text-sm font-black">
                    {tier.label}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-purple-200/60">
              <span className="font-medium text-white/80">
                your magic moment
              </span>
              <span>
                {new Date(result.completedAt).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleDownload}
            disabled={busy}
            className="flex-1"
          >
            <Download size={16} className="mr-1.5" />
            {busy ? "Saving..." : downloadError ? "Retry" : "Download"}
          </Button>
        </div>
      </div>
    </div>
  );
}
