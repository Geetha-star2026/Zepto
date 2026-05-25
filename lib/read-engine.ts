import templatesData from "@/data/read-templates.json";
import type { Order } from "./supabase";
import { categoryLabel, formatTimeBand, getWeekday, pluralize } from "./utils";

type Template = {
  id: string;
  pattern: "brand_dominance" | "weekday" | "time_band" | "cross_category";
  toneCategory: "ice_cream" | "biscuit" | "chocolate" | "chip" | "cross" | "any";
  minOrders: number;
  windowDays: number;
  confidenceFloor: number;
  copy: string;
};

const TEMPLATES = templatesData as Template[];

export type ReadResult = {
  read: string | null;
  templateId: string | null;
  confidence: number;
};

export function computeRead(orders: Order[]): ReadResult {
  if (orders.length === 0) {
    return { read: null, templateId: null, confidence: 0 };
  }

  const now = new Date();
  const candidates: Array<{ template: Template; confidence: number; copy: string }> = [];

  for (const template of TEMPLATES) {
    const windowStart = new Date(now.getTime() - template.windowDays * 24 * 60 * 60 * 1000);
    const inWindow = orders.filter((o) => new Date(o.ordered_at) >= windowStart);
    if (inWindow.length < template.minOrders) continue;

    const fit = scoreTemplate(template, inWindow);
    if (fit && fit.confidence >= template.confidenceFloor) {
      candidates.push({ template, confidence: fit.confidence, copy: fit.copy });
    }
  }

  if (candidates.length === 0) {
    return { read: null, templateId: null, confidence: 0 };
  }

  candidates.sort((a, b) => b.confidence - a.confidence);
  const winner = candidates[0];

  return {
    read: winner.copy,
    templateId: winner.template.id,
    confidence: winner.confidence,
  };
}

function scoreTemplate(t: Template, orders: Order[]): { confidence: number; copy: string } | null {
  switch (t.pattern) {
    case "brand_dominance":
      return scoreBrandDominance(t, orders);
    case "weekday":
      return scoreWeekday(t, orders);
    case "time_band":
      return scoreTimeBand(t, orders);
    case "cross_category":
      return scoreCrossCategory(t, orders);
  }
}

function scoreBrandDominance(t: Template, orders: Order[]) {
  const filtered =
    t.toneCategory === "any" || t.toneCategory === "cross"
      ? orders
      : orders.filter((o) => o.category === t.toneCategory);
  if (filtered.length < t.minOrders) return null;

  const brandCounts = countBy(filtered, (o) => o.brand);
  const [topBrand, topCount] = topEntry(brandCounts);
  if (topCount < t.minOrders) return null;

  const confidence = Math.min(1, topCount / filtered.length + 0.1);
  const sameBrand = filtered.filter((o) => o.brand === topBrand);
  const topWeekday = mode(sameBrand.map((o) => getWeekday(new Date(o.ordered_at)))) ?? "weeknight";
  const timeBand = formatTimeBand(new Date(sameBrand[0].ordered_at));

  return {
    confidence,
    copy: interpolate(t.copy, {
      brand: topBrand,
      weekday: topWeekday,
      count: String(topCount),
      time_band: timeBand,
      brand_top: topBrand,
    }),
  };
}

function scoreWeekday(t: Template, orders: Order[]) {
  const weekdays = orders.map((o) => getWeekday(new Date(o.ordered_at)));
  const topWeekday = mode(weekdays);
  if (!topWeekday) return null;

  const sameDay = orders.filter((o) => getWeekday(new Date(o.ordered_at)) === topWeekday);
  if (sameDay.length < t.minOrders) return null;

  const confidence = Math.min(1, sameDay.length / orders.length + 0.15);
  const topCategory = mode(sameDay.map((o) => o.category)) ?? "ice_cream";
  const topBrand = mode(sameDay.map((o) => o.brand)) ?? sameDay[0].brand;

  return {
    confidence,
    copy: interpolate(t.copy, {
      weekday: topWeekday,
      count: String(sameDay.length),
      category: categoryLabel(topCategory),
      category_plural: pluralize(topCategory),
      brand_top: topBrand,
    }),
  };
}

function scoreTimeBand(t: Template, orders: Order[]) {
  const lateNight = orders.filter((o) => {
    const h = new Date(o.ordered_at).getHours();
    return h >= 21 || h <= 1;
  });
  if (lateNight.length < t.minOrders) return null;

  const confidence = Math.min(1, lateNight.length / orders.length + 0.1);
  const topBrand = mode(lateNight.map((o) => o.brand)) ?? lateNight[0].brand;
  const topCategory = mode(lateNight.map((o) => o.category)) ?? "ice_cream";
  const timeBand = formatTimeBand(new Date(lateNight[0].ordered_at));

  return {
    confidence,
    copy: interpolate(t.copy, {
      time_band: timeBand,
      brand_top: topBrand,
      category: categoryLabel(topCategory),
    }),
  };
}

function scoreCrossCategory(t: Template, orders: Order[]) {
  const categoryCounts = countBy(orders, (o) => o.category);
  if (categoryCounts.size < 2) return null;

  const sorted = [...categoryCounts.entries()].sort((a, b) => b[1] - a[1]);
  const [catA, countA] = sorted[0];
  const [catB, countB] = sorted[1];

  const total = countA + countB;
  if (total < t.minOrders) return null;

  const confidence = Math.min(1, total / orders.length + 0.1);
  const brandA =
    mode(orders.filter((o) => o.category === catA).map((o) => o.brand)) ?? "";
  const brandB =
    mode(orders.filter((o) => o.category === catB).map((o) => o.brand)) ?? "";
  const timeBand = formatTimeBand(new Date(orders[0].ordered_at));

  return {
    confidence,
    copy: interpolate(t.copy, {
      cat_a: categoryLabel(catA),
      cat_b: categoryLabel(catB),
      cat_a_plural: pluralize(catA),
      cat_b_plural: pluralize(catB),
      count_a: String(countA),
      count_b: String(countB),
      brand_a: brandA,
      brand_b: brandB,
      time_band: timeBand,
    }),
  };
}

// ===== Helpers =====

function countBy<T>(arr: T[], key: (item: T) => string): Map<string, number> {
  const m = new Map<string, number>();
  for (const item of arr) {
    const k = key(item);
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

function topEntry(counts: Map<string, number>): [string, number] {
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
}

function mode<T>(arr: T[]): T | null {
  if (arr.length === 0) return null;
  const counts = new Map<T, number>();
  for (const v of arr) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
}

function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? `{{${key}}}`);
}
