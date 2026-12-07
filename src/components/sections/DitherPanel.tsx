"use client";

// The one texture, behind the live numbers: a slow dithered swell rising from
// the panel's bottom-right corner, redrawn ~10 times a second while on screen
// (still for reduced motion). Light enough that the numbers stay the point.

import { useEffect, useRef, useState } from "react";
import Dither, { type Field } from "@/components/Dither";

export default function DitherPanel() {
  const box = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current;
    if (!el) return;
    let on = false;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!on || now - last < 100) return;
      last = now;
      setT(now / 1000);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const field: Field = (u, v) => {
    const d = Math.hypot(1 - u, (1 - v) * 0.7);
    const wave = Math.sin(d * 9 - t * 0.9) * 0.08 + Math.sin(u * 5 + t * 0.4) * 0.04;
    return Math.max(0, 0.42 - d * 0.55 + wave);
  };

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 opacity-[0.22]">
      <Dither field={field} frame={Math.round(t * 10)} cell={3} />
    </div>
  );
}
