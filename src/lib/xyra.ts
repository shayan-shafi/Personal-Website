// Live numbers from xyra.dev's public endpoints (Xyra-Website
// src/app/api/public/*). Read on the server, cached for an hour with the page.
// A failed read is null and the section that needs it hides: never a zero.

const BASE = process.env.XYRA_PUBLIC_API ?? "https://xyra.dev/api/public";

export type XyraStats = { accounts: number; memories: number; aiConnections: number; generatedAt: string };
export type Ship = { shippedAt: string; surface: "phone" | "web" | "server"; headline: string; items: string[] };
export type Shipped = { ships: Ship[]; days: { date: string; count: number }[] };

async function read<T>(path: string, ok: (v: unknown) => v is T): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}/${path}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const body: unknown = await res.json();
    return ok(body) ? body : null;
  } catch {
    return null;
  }
}

const isStats = (v: unknown): v is XyraStats => {
  const s = v as XyraStats;
  return !!s && typeof s.accounts === "number" && typeof s.memories === "number" && typeof s.aiConnections === "number" && s.accounts > 0;
};
const isShipped = (v: unknown): v is Shipped => {
  const s = v as Shipped;
  return !!s && Array.isArray(s.ships) && Array.isArray(s.days);
};

export const xyraStats = () => read("stats", isStats);
export const xyraShipped = () => read("shipped", isShipped);

/** 1234 → "1.2K", 52000 → "52K" */
export function compact(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k >= 100 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, "")}K`;
}

/** The log only exists from its first entry: trim the empty days before it so
 *  the strip never implies weeks of nothing, and say "since <that day>". */
export function shipWindow(shipped: Shipped) {
  const start = Math.max(0, shipped.days.findIndex((d) => d.count > 0));
  const days = shipped.days.slice(start);
  const total = days.reduce((n, d) => n + d.count, 0);
  return { days, total, since: days[0]?.date ?? null, full: start === 0 };
}
