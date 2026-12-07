"use client";

// The story's spine: a hairline down the left that inks itself in as you
// scroll through the chapters, and a dot per chapter that fills once the ink
// reaches it.

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

export default function Rail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const ink = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-0 left-[7px] top-2 w-px bg-black/10 md:left-[163px]" aria-hidden />
      <motion.div
        className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-ink md:left-[163px]"
        style={{ scaleY: still ? 1 : ink }}
        aria-hidden
      />
      {children}
    </div>
  );
}

export function Chapter({ id, when, title, children }: { id: string; when: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-10 pb-28 pl-8 md:grid md:grid-cols-[140px_1fr] md:gap-12 md:pl-0">
      <motion.span
        className="absolute left-[3px] top-[10px] h-[9px] w-[9px] rounded-full border border-ink bg-paper md:left-[159px]"
        initial={{ backgroundColor: "#fbfaf8" }}
        whileInView={{ backgroundColor: "#111111" }}
        viewport={{ margin: "0px 0px -30% 0px" }}
        transition={{ duration: 0.3 }}
        aria-hidden
      />
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-black/55 md:mb-0 md:pt-1.5 md:text-right">{when}</div>
      <div className="md:pl-10">
        <h3 className="text-[40px] font-semibold leading-none tracking-[-0.05em] sm:text-[56px]">{title}</h3>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
