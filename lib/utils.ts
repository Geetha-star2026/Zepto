import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimeBand(date: Date): string {
  const h = date.getHours();
  if (h >= 23 || h < 1) return "past 11 PM";
  if (h >= 21) return "after 9 PM";
  if (h >= 18) return "in the evening";
  if (h >= 14) return "in the afternoon";
  if (h >= 11) return "around noon";
  return "in the morning";
}

export function getWeekday(date: Date): string {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[date.getDay()];
}

export function pluralize(word: string): string {
  // Tiny pluralizer — enough for our categories
  const map: Record<string, string> = {
    "ice_cream": "ice creams",
    "biscuit": "biscuits",
    "chocolate": "chocolates",
    "chip": "chips",
    "other": "others",
  };
  return map[word] ?? `${word}s`;
}

export function categoryLabel(cat: string): string {
  const map: Record<string, string> = {
    "ice_cream": "ice cream",
    "biscuit": "biscuit",
    "chocolate": "chocolate",
    "chip": "chips",
    "other": "snack",
  };
  return map[cat] ?? cat;
}
