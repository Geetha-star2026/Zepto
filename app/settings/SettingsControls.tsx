"use client";

import * as React from "react";
import { RotateCcw, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const DEV_OVERRIDE_KEY = "zepto-magic-moment-dev-override";

export function SettingsControls() {
  const [resetting, setResetting] = React.useState(false);
  const [confirmingReset, setConfirmingReset] = React.useState(false);
  const [devOverride, setDevOverride] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setDevOverride(
      window.localStorage.getItem(DEV_OVERRIDE_KEY) === "1"
    );
  }, []);

  const toggleDevOverride = () => {
    const next = !devOverride;
    setDevOverride(next);
    if (typeof window !== "undefined") {
      if (next) {
        window.localStorage.setItem(DEV_OVERRIDE_KEY, "1");
      } else {
        window.localStorage.removeItem(DEV_OVERRIDE_KEY);
      }
    }
  };

  const handleReset = () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      return;
    }
    setResetting(true);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("zepto-magic-moment-result");
      window.localStorage.removeItem("zepto-magic-moment-mic-shown");
      window.localStorage.removeItem(DEV_OVERRIDE_KEY);
    }
    setConfirmingReset(false);
    setResetting(false);
    setDevOverride(false);
  };

  return (
    <div className="rounded-card border border-zepto-border bg-white divide-y divide-zepto-border">
      {/* Dev override toggle */}
      <button
        type="button"
        onClick={toggleDevOverride}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-zepto-surface transition"
      >
        <div className="flex items-center gap-3">
          {devOverride ? (
            <Zap size={18} className="text-zepto-warning" />
          ) : (
            <Clock size={18} className="text-zepto-text-sec" />
          )}
          <div>
            <p className="text-sm font-medium text-zepto-text">
              {devOverride
                ? "Time window override ON"
                : "Skip time window check"}
            </p>
            <p className="text-xs text-zepto-text-sec">
              {devOverride
                ? "Challenge available anytime. Tap to restore 9 PM - 2 AM limit."
                : "Enable to test the challenge outside 9 PM - 2 AM."}
            </p>
          </div>
        </div>
      </button>

      {/* Reset */}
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
              {confirmingReset
                ? "Tap again to confirm reset"
                : "Reset Magic Moment"}
            </p>
            <p className="text-xs text-zepto-text-sec">
              {confirmingReset
                ? "This clears your challenge history. Cannot be undone."
                : "Clear all challenge data and start fresh."}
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
