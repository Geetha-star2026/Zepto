"use client";

import * as React from "react";
import { useAudioDetector } from "@/lib/use-audio-detector";
import {
  getEarnedDiscount,
  DISCOUNT_TIERS,
  type ChallengeResult,
} from "@/lib/challenge-config";
import { fireTierBurst } from "@/lib/use-confetti";
import { LetterPicker } from "./LetterPicker";
import { AudioVisualizer } from "./AudioVisualizer";
import { TierProgress } from "./TierProgress";
import { Sparkle4, Starburst } from "./Sparkles";

type Stage = "pick-letter" | "countdown" | "recording" | "results";

type ChallengeScreenProps = {
  onComplete: (result: ChallengeResult) => void;
  onCancel: () => void;
};

const RESULT_KEY = "zepto-magic-moment-result";

export function ChallengeScreen({ onComplete, onCancel }: ChallengeScreenProps) {
  const [stage, setStage] = React.useState<Stage>("pick-letter");
  const [letter, setLetter] = React.useState<string | null>(null);
  const [countdownNum, setCountdownNum] = React.useState(3);
  const audio = useAudioDetector();
  const countdownRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  React.useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  const prevElapsedRef = React.useRef(0);

  React.useEffect(() => {
    if (stage !== "recording") return;
    const prev = prevElapsedRef.current;
    const curr = audio.elapsedSeconds;

    const tierCrossed = DISCOUNT_TIERS.find(
      (t) => curr >= t.seconds && prev < t.seconds
    );

    if (tierCrossed) {
      fireTierBurst();
    }

    prevElapsedRef.current = curr;
  }, [audio.elapsedSeconds, stage]);

  const startChallenge = React.useCallback(async () => {
    if (!letter) return;
    setStage("countdown");
    setCountdownNum(3);

    const ok = await audio.start();
    if (!ok) return;

    let count = 3;
    countdownRef.current = setInterval(() => {
      count--;
      setCountdownNum(count);
      if (count <= 0) {
        if (countdownRef.current) clearInterval(countdownRef.current);
        countdownRef.current = null;
        setStage("recording");
      }
    }, 1000);
  }, [letter, audio.start]);

  const stopChallenge = React.useCallback(() => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    const finalSeconds = audio.getElapsed();
    audio.stop();
    const tier = getEarnedDiscount(finalSeconds);
    const result: ChallengeResult = {
      letter: letter!,
      durationSeconds: finalSeconds,
      discount: tier?.discount ?? 0,
      completedAt: new Date().toISOString(),
    };
    if (typeof window !== "undefined") {
      window.localStorage.setItem(RESULT_KEY, JSON.stringify(result));
    }
    onComplete(result);
    setStage("results");
  }, [audio.getElapsed, audio.stop, letter, onComplete]);

  if (audio.error === "permission-denied") {
    return (
      <div className="text-center space-y-3 py-6">
        <p className="text-white text-sm">
          Microphone access is needed for the challenge.
        </p>
        <p className="text-purple-200/70 text-xs">
          Please allow microphone access in your browser settings.
        </p>
        <button
          type="button"
          onClick={() => {
            audio.reset();
          }}
          className="px-5 py-2 rounded-xl bg-white text-zepto-purple text-xs font-bold uppercase"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (audio.error === "not-supported") {
    return (
      <div className="text-center space-y-3 py-6">
        <p className="text-white text-sm">
          Your browser doesn&apos;t support microphone features.
        </p>
        <p className="text-purple-200/70 text-xs">
          Try Chrome or Safari on your phone.
        </p>
      </div>
    );
  }

  if (stage === "pick-letter") {
    return (
      <div className="space-y-5">
        <p className="text-center text-purple-200/80 text-sm">
          Pick your favorite letter
        </p>
        <LetterPicker
          selectedLetter={letter}
          onSelect={setLetter}
          disabled={false}
        />
        {letter && (
          <div className="text-center animate-read-fade-in">
            <p className="text-white/60 text-xs mb-3">
              Say &ldquo;{letter.repeat(8)}&rdquo; as long as you can
            </p>
            <button
              type="button"
              onClick={startChallenge}
              className="px-8 py-3 rounded-xl bg-white text-zepto-purple text-sm font-bold uppercase tracking-wide shadow-lg hover:bg-purple-50 transition"
            >
              START CHALLENGE
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={onCancel}
          className="block mx-auto text-purple-200/40 text-xs hover:text-white transition"
        >
          Cancel
        </button>
      </div>
    );
  }

  if (stage === "countdown") {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Sparkle4 className="absolute top-4 left-8 size-4 text-white/20" />
        <Starburst className="absolute top-8 right-6 size-8 text-white/15" />
        <p className="text-purple-200/60 text-xs mb-4 uppercase tracking-widest">
          Get ready
        </p>
        <span
          key={countdownNum}
          className="text-7xl font-black text-white animate-countdown-pop"
        >
          {countdownNum}
        </span>
        <p className="text-white/60 text-sm mt-4">
          Say &ldquo;{letter?.repeat(4)}&hellip;&rdquo;
        </p>
      </div>
    );
  }

  if (stage === "recording") {
    return (
      <div className="space-y-5">
        <div className="text-center">
          <p
            className="text-3xl font-black text-white tracking-widest animate-pulse-glow"
            style={{ textShadow: "0 0 20px rgba(255,255,255,0.3)" }}
          >
            {letter?.repeat(6)}&hellip;
          </p>
        </div>

        <AudioVisualizer
          amplitudeData={audio.amplitudeData}
          isActive={audio.state === "listening"}
        />

        <TierProgress
          elapsedSeconds={audio.elapsedSeconds}
          isActive={audio.state === "listening"}
        />

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={stopChallenge}
            className="px-8 py-3 rounded-xl bg-white/20 text-white text-sm font-bold uppercase tracking-wide border border-white/30 hover:bg-white/30 transition"
          >
            STOP
          </button>
        </div>
      </div>
    );
  }

  return null;
}
