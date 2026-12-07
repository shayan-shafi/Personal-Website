"use client";

// ─── AnnotatedPhoto ──────────────────────────────────────────────────────────
// The old page's signature move (a photo with hand-drawn arrows naming who's
// in it), rebuilt so it works at any width: labels sit in a row under the
// picture, and from each one a thin line climbs into the photo and ends in a
// small arrowhead on its spot. The lines draw themselves the first time the
// photo comes into view.

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/photos";

const LABEL_ROOM = 64; // px under the photo for the labels

export default function AnnotatedPhoto({
  photo,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  rounded = "rounded-xl",
  priority = false,
}: {
  photo: Photo;
  sizes?: string;
  className?: string;
  rounded?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const still = useReducedMotion();
  const notes = photo.notes ?? [];
  const drawn = seen || !!still;
  // the lines are drawn in pixels, so measure the box
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !notes.length) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [notes.length]);

  return (
    <figure ref={ref} className={`relative ${className}`} style={{ paddingBottom: notes.length ? LABEL_ROOM : 0 }}>
      <div className={`relative overflow-hidden ${rounded} bg-black/[0.04]`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      </div>

      {notes.length > 0 && (
        <>
          {/* the lines: from the top of each label up to its spot */}
          {box && (
            <svg className="pointer-events-none absolute inset-0 overflow-visible" width={box.w} height={box.h} aria-hidden>
              {notes.map((n, i) => {
                const photoH = box.h - LABEL_ROOM;
                const x1 = (box.w * (i + 0.5)) / notes.length;
                const y1 = box.h - LABEL_ROOM + 12;
                const x2 = n.x * box.w;
                const y2 = n.y * photoH;
                const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
                return (
                  <path
                    key={n.label}
                    d={`M ${x1} ${y1} L ${x2} ${y2}`}
                    fill="none"
                    stroke="#111"
                    strokeWidth={1}
                    strokeDasharray={len}
                    strokeDashoffset={drawn ? 0 : len}
                    style={{ transition: still ? "none" : `stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1) ${0.25 + i * 0.18}s` }}
                  />
                );
              })}
            </svg>
          )}
          {/* the dots on each spot, as HTML so they stay round at any aspect */}
          {notes.map((n, i) => (
            <motion.span
              key={`${n.label}-dot`}
              aria-hidden
              className="pointer-events-none absolute h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-ink shadow"
              style={{ left: `${n.x * 100}%`, top: `calc((100% - ${LABEL_ROOM}px) * ${n.y})` }}
              initial={{ scale: still ? 1 : 0 }}
              animate={drawn ? { scale: 1 } : undefined}
              transition={{ duration: 0.35, delay: 1 + i * 0.18 }}
            />
          ))}
          <figcaption className="absolute inset-x-0 bottom-0 flex" style={{ height: LABEL_ROOM - 14 }}>
            {notes.map((n, i) => (
              <motion.span
                key={n.label}
                className="flex flex-1 flex-col items-center justify-end text-center leading-tight"
                initial={{ opacity: still ? 1 : 0, y: still ? 0 : 6 }}
                animate={drawn ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.18 }}
              >
                <span className="text-[13px] font-semibold tracking-tight text-ink">{n.label}</span>
                {n.sub ? <span className="font-mono text-[10px] text-black/55">{n.sub}</span> : null}
              </motion.span>
            ))}
          </figcaption>
        </>
      )}
    </figure>
  );
}
