"use client";

import * as React from "react";
import Link from "next/link";
import { Settings2 } from "lucide-react";
import { PrivacyModal } from "./PrivacyModal";
import { ShareCard } from "./ShareCard";
import { ChallengeScreen } from "./ChallengeScreen";
import {
  isWithinChallengeWindow,
  getEarnedDiscount,
  formatDuration,
  type ChallengeResult,
} from "@/lib/challenge-config";
import {
  StarPentagram,
  Sparkle4,
  Sparkle4Small,
  ShootingStar,
  HeartStar,
  Starburst,
} from "./Sparkles";

const MIC_MODAL_KEY = "zepto-magic-moment-mic-shown";
const DEV_OVERRIDE_KEY = "zepto-magic-moment-dev-override";

export function RunTile() {
  const [challengeActive, setChallengeActive] = React.useState(false);
  const [result, setResult] = React.useState<ChallengeResult | null>(null);
  const [cardOpen, setCardOpen] = React.useState(false);
  const [micModalOpen, setMicModalOpen] = React.useState(false);
  const [available, setAvailable] = React.useState(true);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const devOverride =
      window.localStorage.getItem(DEV_OVERRIDE_KEY) === "1";
    setAvailable(isWithinChallengeWindow(devOverride));

    const interval = setInterval(() => {
      const override =
        window.localStorage.getItem(DEV_OVERRIDE_KEY) === "1";
      setAvailable(isWithinChallengeWindow(override));
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    if (typeof window !== "undefined") {
      const shown = window.localStorage.getItem(MIC_MODAL_KEY);
      if (!shown) {
        setMicModalOpen(true);
        return;
      }
    }
    setChallengeActive(true);
  };

  const handleMicConfirm = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(MIC_MODAL_KEY, "1");
    }
    setChallengeActive(true);
  };

  const handleComplete = (r: ChallengeResult) => {
    setResult(r);
  };

  const tier = result ? getEarnedDiscount(result.durationSeconds) : null;

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden bg-zepto-purple p-6 shadow-lg">
        {/* Decorative sparkles */}
        <StarPentagram className="absolute top-6 left-3 size-10 text-white/15" />
        <StarPentagram className="absolute top-14 left-1 size-6 text-white/10" />
        <ShootingStar className="absolute top-20 left-6 size-12 text-white/12" />
        <HeartStar className="absolute top-1 left-1/2 -translate-x-1/2 size-5 text-white/20" />
        <Starburst className="absolute top-8 right-2 size-10 text-white/12" />
        <Sparkle4 className="absolute top-16 left-20 size-3 text-white/20" />
        <Sparkle4Small className="absolute top-12 right-16 size-3 text-white/25" />
        <Sparkle4 className="absolute bottom-16 left-1/3 size-2.5 text-white/15" />
        <Sparkle4Small className="absolute bottom-20 right-12 size-2 text-white/20" />
        <Sparkle4 className="absolute top-24 right-1/3 size-2 text-white/18" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-purple-200/60 font-medium">
              {available ? "LIVE NOW" : "9 PM – 2 AM"}
            </span>
            <Link
              href="/settings"
              className="text-purple-200/40 hover:text-white p-1 transition"
              aria-label="Settings"
            >
              <Settings2 size={16} />
            </Link>
          </div>

          {!challengeActive && !result && (
            <>
              {/* Title */}
              <p className="text-center text-[11px] text-purple-200/70 font-medium tracking-wide mb-2">
                — introducing —
              </p>
              <h2
                className="text-center leading-[1.1] mb-4"
                style={{
                  fontSize: "clamp(2.5rem, 8vw, 3.5rem)",
                  fontWeight: 900,
                  color: "white",
                  textShadow: "4px 4px 0 rgba(100, 50, 150, 0.5)",
                  letterSpacing: "-0.02em",
                }}
              >
                Magic
                <br />
                Moment
              </h2>

              <p className="text-center text-purple-200/70 text-sm mb-6">
                Say your favorite letter as loooong as you can
              </p>

              <div className="text-center">
                <button
                  type="button"
                  onClick={handleStart}
                  disabled={!available}
                  className="px-8 py-3 rounded-xl bg-white text-zepto-purple text-sm font-bold uppercase tracking-wide shadow-lg hover:bg-purple-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {available ? "START CHALLENGE" : "COME BACK AT 9 PM"}
                </button>
              </div>
            </>
          )}

          {challengeActive && !result && (
            <ChallengeScreen
              onComplete={handleComplete}
              onCancel={() => setChallengeActive(false)}
            />
          )}

          {result && (
            <div className="text-center space-y-4 animate-read-fade-in">
              {tier ? (
                <>
                  <p className="text-purple-200/60 text-xs uppercase tracking-widest">
                    You earned
                  </p>
                  <p
                    className="text-5xl font-black text-white"
                    style={{ textShadow: "0 0 30px rgba(251,191,36,0.4)" }}
                  >
                    {tier.label}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-purple-200/80 text-sm">Almost there!</p>
                  <p className="text-white/60 text-xs">
                    Hold for 30 seconds to earn a discount
                  </p>
                </>
              )}

              <p className="text-purple-200/70 text-xs">
                You said {result.letter.repeat(4)} for{" "}
                {formatDuration(result.durationSeconds)}
              </p>

              {/* Primary CTA: Share */}
              <button
                type="button"
                onClick={() => setCardOpen(true)}
                className="w-full px-6 py-3 rounded-xl bg-white text-zepto-purple text-sm font-bold uppercase tracking-wide shadow-lg hover:bg-purple-50 transition"
              >
                SHARE YOUR MAGIC MOMENT
              </button>

              {/* Secondary: Try Again */}
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setChallengeActive(false);
                }}
                className="text-purple-200/50 text-xs hover:text-white transition"
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>

      <PrivacyModal
        open={micModalOpen}
        variant="mic-permission"
        onClose={() => setMicModalOpen(false)}
        onConfirm={handleMicConfirm}
      />

      <ShareCard
        open={cardOpen}
        result={result}
        onClose={() => setCardOpen(false)}
      />
    </>
  );
}
