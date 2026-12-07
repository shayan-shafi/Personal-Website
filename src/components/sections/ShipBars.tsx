"use client";

// One bar per day since the log started, as tall as that day's releases,
// across the full width. They grow in left to right the first time they're
// seen. Hover (or tap) a bar for its day.

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).toLowerCase();

export default function ShipBars({ days }: { days: { date: string; count: number }[] }) {
  const still = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...days.map((d) => d.count));
  const shown = hover !== null ? days[hover] : null;

  return (
    <div>
      <div className="mb-3 h-4 font-mono text-[11px] text-black/50">
        {shown ? `${day(shown.date)}: ${shown.count} release${shown.count === 1 ? "" : "s"}` : ""}
      </div>
      <div className="flex h-[180px] items-end gap-[3px] border-b border-black/80 sm:h-[220px] sm:gap-1.5" onMouseLeave={() => setHover(null)}>
        {days.map((d, i) => (
          <button
            key={d.date}
            type="button"
            aria-label={`${day(d.date)}: ${d.count} releases`}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onClick={() => setHover(i)}
            className="group flex h-full flex-1 items-end"
          >
            <motion.span
              className={`block w-full origin-bottom rounded-t-[3px] transition-colors ${d.count ? (hover === i ? "bg-black/60" : "bg-ink") : "bg-black/10"}`}
              style={{ height: d.count ? `${(d.count / max) * 100}%` : 3 }}
              initial={still ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.025, ease: [0.22, 1, 0.36, 1] }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-black/55">
        <span>{day(days[0].date)}</span>
        <span>today</span>
      </div>
    </div>
  );
}
