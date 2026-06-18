"use client";

import confetti from "canvas-confetti";

const ZEPTO_COLORS = ["#a855f7", "#7c3aed", "#ffffff", "#fbbf24"];
const SUCCESS_COLORS = ["#a855f7", "#7c3aed", "#f59e0b", "#10b981", "#ffffff"];

export function fireTierBurst() {
  confetti({
    particleCount: 60,
    spread: 70,
    origin: { y: 0.65 },
    colors: ZEPTO_COLORS,
    zIndex: 9999,
  });
}

export function fireDiscountApplied() {
  // Centre burst
  confetti({
    particleCount: 180,
    spread: 140,
    origin: { y: 0.5 },
    colors: SUCCESS_COLORS,
    zIndex: 9999,
  });
  // Left cannon after 350ms
  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 0, y: 0.55 },
      colors: SUCCESS_COLORS,
      zIndex: 9999,
    });
    // Right cannon
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 1, y: 0.55 },
      colors: SUCCESS_COLORS,
      zIndex: 9999,
    });
  }, 350);
}
