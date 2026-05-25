"use client";

import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type Variant = "first-read" | "share-confirm";

type PrivacyModalProps = {
  open: boolean;
  variant: Variant;
  onClose: () => void;
  onConfirm?: () => void;
};

const COPY: Record<
  Variant,
  { title: string; body: string; primary: string; secondary?: string }
> = {
  "first-read": {
    title: "You made this.",
    body: "Your Run is generated from your Zepto order history. Only you see it. Nothing is shared until you choose to share.",
    primary: "Got it",
  },
  "share-confirm": {
    title: "Share Your Run?",
    body: "This Card shows your order pattern. Anyone you share it with will see what is on it.",
    primary: "Generate Card",
    secondary: "Cancel",
  },
};

export function PrivacyModal({
  open,
  variant,
  onClose,
  onConfirm,
}: PrivacyModalProps) {
  const copy = COPY[variant];

  return (
    <Dialog open={open} onClose={onClose}>
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-zepto-text pr-6">
          {copy.title}
        </h2>
        <p className="text-sm text-zepto-text-sec leading-relaxed">
          {copy.body}
        </p>
        <div className="flex gap-2 pt-2 justify-end">
          {copy.secondary && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              {copy.secondary}
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
          >
            {copy.primary}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
