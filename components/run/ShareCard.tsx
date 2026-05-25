"use client";

import * as React from "react";
import { toPng } from "html-to-image";
import { Download, X } from "lucide-react";
import { Tally } from "./Tally";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Stamp = { id: string; category: string };

type ShareCardProps = {
  open: boolean;
  read: string;
  stamps: Stamp[];
  onClose: () => void;
};

type Aspect = "9:16" | "1:1";

export function ShareCard({ open, read, stamps, onClose }: ShareCardProps) {
  const [aspect, setAspect] = React.useState<Aspect>("9:16");
  const [busy, setBusy] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
        cacheBust: true,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `your-run-${aspect.replace(":", "x")}.png`;
      a.click();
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

  if (!open) return null;

  const periodAnchor = "Your week so far";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-read-fade-in"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Share Your Run"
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
          <h2 className="text-base font-semibold text-zepto-text">Share preview</h2>
          <div className="flex bg-zepto-surface rounded-pill border border-zepto-border text-xs">
            <button
              type="button"
              onClick={() => setAspect("9:16")}
              className={cn(
                "px-3 py-1 rounded-pill transition",
                aspect === "9:16" ? "bg-zepto-text text-white" : "text-zepto-text-sec"
              )}
            >
              9:16
            </button>
            <button
              type="button"
              onClick={() => setAspect("1:1")}
              className={cn(
                "px-3 py-1 rounded-pill transition",
                aspect === "1:1" ? "bg-zepto-text text-white" : "text-zepto-text-sec"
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
              "bg-gradient-to-br from-white to-zepto-accent-dim border border-zepto-accent-bord rounded-tile p-6 flex flex-col justify-between",
              aspect === "9:16" ? "w-[270px] h-[480px]" : "w-[360px] h-[360px]"
            )}
            style={{
              fontFamily:
                "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wide text-zepto-text-mute font-medium">
                {periodAnchor}
              </p>
              <div className="pt-2">
                <Tally stamps={stamps} />
              </div>
            </div>

            <div className="flex-1 flex items-center">
              <p className="text-xl font-semibold text-zepto-text leading-snug">
                {read}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-zepto-text-sec">
              <span className="font-medium">your run</span>
              <span className="text-zepto-text-mute">
                {new Date().toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="flex-1"
          >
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
            {busy ? "Saving…" : "Download"}
          </Button>
        </div>
      </div>
    </div>
  );
}
