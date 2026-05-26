"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { AMPLITUDE_THRESHOLD, GRACE_PERIOD_MS } from "./challenge-config";

export type AudioState =
  | "idle"
  | "requesting"
  | "listening"
  | "finished"
  | "error";

export type AudioError = "permission-denied" | "not-supported" | null;

export function useAudioDetector() {
  const [state, setState] = useState<AudioState>("idle");
  const [amplitudeData, setAmplitudeData] = useState<number[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [error, setError] = useState<AudioError>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const activeRef = useRef(false);

  const sustainedStartRef = useRef<number | null>(null);
  const lastAboveRef = useRef<number>(0);
  const frameCountRef = useRef(0);
  const elapsedRef = useRef(0);

  const cleanup = useCallback(() => {
    activeRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioContextRef.current?.close().catch(() => {});
    audioContextRef.current = null;
    analyserRef.current = null;
    streamRef.current = null;
    dataArrayRef.current = null;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const start = useCallback(async (): Promise<boolean> => {
    if (typeof window === "undefined") return false;

    if (activeRef.current || audioContextRef.current) {
      return false;
    }

    if (
      typeof AudioContext === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setError("not-supported");
      setState("error");
      return false;
    }

    setState("requesting");
    setError(null);
    setElapsedSeconds(0);
    elapsedRef.current = 0;
    sustainedStartRef.current = null;
    lastAboveRef.current = 0;
    frameCountRef.current = 0;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const ctx = new AudioContext();
      await ctx.resume();
      audioContextRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      dataArrayRef.current = dataArray;

      activeRef.current = true;
      setState("listening");

      const tick = () => {
        if (!activeRef.current || !analyserRef.current || !dataArrayRef.current)
          return;
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);

        const now = performance.now();
        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
          sum += dataArrayRef.current[i];
        }
        const avg = sum / dataArrayRef.current.length;

        if (avg >= AMPLITUDE_THRESHOLD) {
          if (sustainedStartRef.current === null) {
            sustainedStartRef.current = now;
          }
          lastAboveRef.current = now;
        } else if (
          sustainedStartRef.current !== null &&
          now - lastAboveRef.current > GRACE_PERIOD_MS
        ) {
          // Silence exceeded grace period — freeze elapsed time and reset tracking
          // so the next sound burst starts a fresh sustained segment
          const frozen =
            lastAboveRef.current +
            GRACE_PERIOD_MS -
            sustainedStartRef.current;
          elapsedRef.current = Math.max(0, Math.floor(frozen / 1000));
          sustainedStartRef.current = null;
        }

        if (sustainedStartRef.current !== null) {
          const sustained =
            Math.min(now, lastAboveRef.current + GRACE_PERIOD_MS) -
            sustainedStartRef.current;
          const secs = Math.max(0, Math.floor(sustained / 1000));
          elapsedRef.current = secs;
          setElapsedSeconds(secs);
        }

        frameCountRef.current++;
        if (frameCountRef.current % 3 === 0) {
          setAmplitudeData(Array.from(dataArrayRef.current));
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
      return true;
    } catch (err) {
      cleanup();
      if (err instanceof DOMException && err.name === "NotAllowedError") {
        setError("permission-denied");
      } else {
        setError("not-supported");
      }
      setState("error");
      return false;
    }
  }, [cleanup]);

  const stop = useCallback(() => {
    cleanup();
    setState("finished");
  }, [cleanup]);

  const getElapsed = useCallback(() => elapsedRef.current, []);

  const reset = useCallback(() => {
    cleanup();
    setState("idle");
    setAmplitudeData([]);
    setElapsedSeconds(0);
    elapsedRef.current = 0;
    setError(null);
  }, [cleanup]);

  return {
    state,
    amplitudeData,
    elapsedSeconds,
    error,
    start,
    stop,
    reset,
    getElapsed,
  };
}
