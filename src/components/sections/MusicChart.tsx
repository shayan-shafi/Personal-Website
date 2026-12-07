"use client";

// Listeners per year, straight off my Spotify Wrapped cards: three bars that
// grow when seen, each with its card underneath and the year's other numbers.

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PHOTOS } from "@/content/photos";

const YEARS = [
  { year: "2023", listeners: 4800, label: "4.8K", streams: "13.5K streams", extra: "as $hay", card: PHOTOS.wrapped2023 },
  { year: "2024", listeners: 15000, label: "15K", streams: "52K streams", extra: "71 countries", card: PHOTOS.wrapped2024 },
  { year: "2025", listeners: 35000, label: "35K", streams: "76.2K streams", extra: "96 countries", card: PHOTOS.wrapped2025 },
];
const MAX = 35000;

export default function MusicChart() {
  const still = useReducedMotion();
  return (
    <div>
      <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-black/55">
        <span>listeners a year</span>
        <span>7.3× in two years</span>
      </div>
      <div className="mt-4 grid h-[260px] grid-cols-3 items-end gap-3 border-b border-black/80 sm:h-[320px] sm:gap-6">
        {YEARS.map((y, i) => (
          <div key={y.year} className="flex h-full flex-col justify-end">
            <motion.div
              className="mb-2 text-center text-[28px] font-semibold tracking-[-0.04em] sm:text-[40px]"
              initial={still ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.2 }}
            >
              {y.label}
            </motion.div>
            <motion.div
              className="origin-bottom rounded-t-md bg-ink"
              style={{ height: `${Math.max(6, (y.listeners / MAX) * 78)}%` }}
              initial={still ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3 sm:gap-6">
        {YEARS.map((y) => (
          <div key={y.year} className="text-center">
            <div className="text-[15px] font-semibold">{y.year}</div>
            <div className="font-mono text-[10px] leading-relaxed text-black/55">{y.streams}<br />{y.extra}</div>
            <div className="mx-auto mt-3 w-[72%] overflow-hidden rounded-lg border border-black/10">
              <Image src={y.card.src} alt={y.card.alt} width={y.card.w} height={y.card.h} sizes="200px" className="block h-auto w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
