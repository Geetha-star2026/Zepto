export const CHALLENGE_HOURS = { start: 21, end: 2 } as const;

export const DISCOUNT_TIERS = [
  { seconds: 30, discount: 20, label: "₹20 off" },
  { seconds: 60, discount: 40, label: "₹40 off" },
  { seconds: 60, discount: 100, label: "₹100 off" },
] as const;

export const AMPLITUDE_THRESHOLD = 30;
export const GRACE_PERIOD_MS = 500;

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export type DiscountTier = (typeof DISCOUNT_TIERS)[number];

export type ChallengeResult = {
  letter: string;
  durationSeconds: number;
  discount: number;
  completedAt: string;
};

export function isWithinChallengeWindow(devOverride?: boolean): boolean {
  if (devOverride) return true;
  const hour = new Date().getHours();
  return hour >= CHALLENGE_HOURS.start || hour < CHALLENGE_HOURS.end;
}

export function getEarnedDiscount(seconds: number): DiscountTier | null {
  for (let i = DISCOUNT_TIERS.length - 1; i >= 0; i--) {
    if (seconds >= DISCOUNT_TIERS[i].seconds) return DISCOUNT_TIERS[i];
  }
  return null;
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
