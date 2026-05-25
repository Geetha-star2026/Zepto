"use client";

import * as React from "react";
import Link from "next/link";
import { Settings2, Share2 } from "lucide-react";
import { Tally } from "./Tally";
import { ReadLine } from "./ReadLine";
import { PrivacyModal } from "./PrivacyModal";
import { ShareCard } from "./ShareCard";
import type { Order } from "@/lib/supabase";

type RunTileProps = {
  orders: Order[];
  read: string | null;
};

const FIRST_READ_KEY = "zepto-yourun-first-read-shown";
const FIRST_SHARE_KEY = "zepto-yourun-first-share-shown";

export function RunTile({ orders, read }: RunTileProps) {
  const stamps = React.useMemo(
    () => orders.map((o) => ({ id: o.id, category: o.category })),
    [orders]
  );

  const [showFirstRead, setShowFirstRead] = React.useState(false);
  const [shareConfirmOpen, setShareConfirmOpen] = React.useState(false);
  const [cardOpen, setCardOpen] = React.useState(false);

  // First-Read disclosure modal: fires once when a Read appears for the first time
  React.useEffect(() => {
    if (!read) return;
    if (typeof window === "undefined") return;
    const shown = window.localStorage.getItem(FIRST_READ_KEY);
    if (!shown) {
      setShowFirstRead(true);
      window.localStorage.setItem(FIRST_READ_KEY, "1");
    }
  }, [read]);

  const handleShareClick = () => {
    if (!read) return;
    if (typeof window === "undefined") return;
    const shown = window.localStorage.getItem(FIRST_SHARE_KEY);
    if (!shown) {
      setShareConfirmOpen(true);
      window.localStorage.setItem(FIRST_SHARE_KEY, "1");
    } else {
      setCardOpen(true);
    }
  };

  const handleConfirmShare = () => setCardOpen(true);

  return (
    <>
      <div className="rounded-tile border border-zepto-accent-bord bg-gradient-to-br from-white to-zepto-accent-dim p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wide text-zepto-accent font-semibold">
              Your Run
            </span>
            <span className="text-[11px] text-zepto-text-mute">
              · {orders.length} {orders.length === 1 ? "entry" : "entries"}
            </span>
          </div>
          <Link
            href="/settings"
            className="text-zepto-text-mute hover:text-zepto-text -m-2 p-2"
            aria-label="Run settings"
          >
            <Settings2 size={16} />
          </Link>
        </div>

        <div className="mb-3">
          <Tally stamps={stamps} />
        </div>

        <div className="mb-3 min-h-[40px]">
          <ReadLine read={read} entriesCount={orders.length} />
        </div>

        {read && (
          <button
            type="button"
            onClick={handleShareClick}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zepto-accent hover:text-zepto-accent-hov"
          >
            <Share2 size={14} />
            Share Your Run
          </button>
        )}
      </div>

      <PrivacyModal
        open={showFirstRead}
        variant="first-read"
        onClose={() => setShowFirstRead(false)}
      />

      <PrivacyModal
        open={shareConfirmOpen}
        variant="share-confirm"
        onClose={() => setShareConfirmOpen(false)}
        onConfirm={handleConfirmShare}
      />

      <ShareCard
        open={cardOpen}
        read={read ?? ""}
        stamps={stamps}
        onClose={() => setCardOpen(false)}
      />
    </>
  );
}
