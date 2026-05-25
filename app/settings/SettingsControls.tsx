"use client";

import * as React from "react";
import { Pause, RotateCcw, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resetRunAction } from "@/app/actions/orders";

const PAUSE_KEY = "zepto-yourun-paused";

export function SettingsControls() {
  const [paused, setPaused] = React.useState(false);
  const [resetting, setResetting] = React.useState(false);
  const [confirmingReset, setConfirmingReset] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setPaused(window.localStorage.getItem(PAUSE_KEY) === "1");
  }, []);

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    if (typeof window !== "undefined") {
      if (next) {
        window.localStorage.setItem(PAUSE_KEY, "1");
      } else {
        window.localStorage.removeItem(PAUSE_KEY);
      }
    }
  };

  const handleReset = async () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      return;
    }
    setResetting(true);
    try {
      await resetRunAction();
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("zepto-yourun-first-read-shown");
        window.localStorage.removeItem("zepto-yourun-first-share-shown");
      }
      setConfirmingReset(false);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="rounded-card border border-zepto-border bg-white divide-y divide-zepto-border">
      <button
        type="button"
        onClick={togglePause}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-zepto-surface transition"
      >
        <div className="flex items-center gap-3">
          {paused ? (
            <Play size={18} className="text-zepto-accent" />
          ) : (
            <Pause size={18} className="text-zepto-text-sec" />
          )}
          <div>
            <p className="text-sm font-medium text-zepto-text">
              {paused ? "Resume Your Run" : "Pause Your Run"}
            </p>
            <p className="text-xs text-zepto-text-sec">
              {paused
                ? "Your Run is currently paused. Resume to start adding again."
                : "Stop adding entries. Existing Run stays where it is."}
            </p>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={handleReset}
        disabled={resetting}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-zepto-surface transition disabled:opacity-60"
      >
        <div className="flex items-center gap-3">
          <RotateCcw size={18} className="text-zepto-danger" />
          <div>
            <p className="text-sm font-medium text-zepto-text">
              {confirmingReset ? "Tap again to confirm reset" : "Reset Your Run"}
            </p>
            <p className="text-xs text-zepto-text-sec">
              {confirmingReset
                ? "This deletes all entries. Cannot be undone."
                : "Start over from scratch."}
            </p>
          </div>
        </div>
        {confirmingReset && (
          <Button
            variant="danger"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
          >
            Reset
          </Button>
        )}
      </button>
    </div>
  );
}
