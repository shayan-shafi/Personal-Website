"use client";

// ─── Hero ────────────────────────────────────────────────────────────────────
// The top of the page is my life as a xyra brain (xyra.dev's old BrainHero,
// pointed at me): it turns on its own and opens a few files by itself until
// someone touches it; tap a globe or its label and the camera glides onto it
// and its file opens beside it. Wide screens: the file is a card on the right.
// Phones: a sheet over the bottom. No WebGL: the folder chips along the bottom
// still open every file.

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { isWebGLAvailable } from "@/lib/webgl";
import Dither from "@/components/Dither";
import LifeFile from "./LifeFile";
import type { WorldApi } from "./World3D";
import type { Area, Selection } from "@/content/world";

const World3D = dynamic(() => import("./World3D"), { ssr: false });

const CENTER = "shayan";
const STOPS: Selection[] = [
  { kind: "area", key: "xyra" },
  { kind: "moon", key: "music", id: "listeners" },
  { kind: "moon", key: "consult", id: "people" },
  { kind: "moon", key: "stages", id: "next-decade" },
];

const NAV = [
  ["xyra", "#xyra"],
  ["shipping", "#shipping"],
  ["story", "#story"],
  ["contact", "#contact"],
] as const;

// the no-WebGL stand-in: a dithered globe where the world would be
const globe = (u: number, v: number, cols: number, rows: number) => {
  const aspect = cols / rows;
  const x = (u - 0.5) * aspect, y = v - 0.62;
  const r = Math.hypot(x, y);
  return r < 0.26 ? 0.9 - r * 2.2 + (x + y) * 0.35 : 0;
};

export default function Hero({ world, footnote }: { world: Area[]; footnote: string | null }) {
  const apiRef = useRef<WorldApi | null>(null);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [touched, setTouched] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [gl, setGl] = useState<boolean | null>(null);

  useEffect(() => {
    // the 3D world waits for an idle moment after load, so the name, the line
    // and the buttons are interactive first (it's the heaviest thing here)
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const go = () => setGl(isWebGLAvailable());
    let timer = 0;
    const start = () => { if (ric) ric(go, { timeout: 1200 }); else timer = window.setTimeout(go, 300); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setSheet(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => {
      mq.removeEventListener("change", set);
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  const took = useCallback(() => {
    apiRef.current?.stopTour();
    setTouched(true);
  }, []);

  const onSelect = useCallback((s: Selection | null) => setSelection(s), []);
  const open = useCallback((s: Selection) => {
    if (!apiRef.current?.select(s)) setSelection(s);
  }, []);
  const close = useCallback(() => {
    if (apiRef.current) apiRef.current.deselect();
    else setSelection(null);
  }, []);
  const story = useCallback((id: string) => {
    close();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [close]);

  useEffect(() => {
    if (!selection) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selection, close]);

  return (
    <section onPointerDownCapture={took} className="relative h-[100svh] max-h-[1100px] min-h-[660px] w-full overflow-hidden">
      {/* the world: the whole section is its box, so nothing clips at an edge */}
      {gl ? (
        <World3D world={world} centerLabel={CENTER} stops={STOPS} apiRef={apiRef} onSelect={onSelect} sheet={sheet} lift={0.1} />
      ) : gl === false ? (
        <div className="absolute inset-0 opacity-80"><Dither field={globe} cell={3} label="a dithered globe" /></div>
      ) : null}

      <nav className="pointer-events-none absolute inset-x-0 top-0 z-[70] flex h-14 items-center justify-between px-5 sm:px-8">
        <span className="font-mono text-[11px] tracking-[0.18em] text-black/55">AUSTIN, TX</span>
        <div className="pointer-events-auto flex items-center gap-4 font-mono text-[11px] sm:gap-6">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-black/55 transition-colors hover:text-black">{label}</a>
          ))}
        </div>
      </nav>

      {/* the headline steps back while a file is open on a wide screen, so the card never sits on the name */}
      <motion.div
        initial={false}
        animate={{ opacity: selection && !sheet ? 0 : 1, y: selection && !sheet ? -16 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none relative z-30 flex flex-col items-center px-6 pt-[72px] text-center md:pt-20 ${selection && !sheet ? "[&_*]:!pointer-events-none" : ""}`}
      >
        <motion.h1
          initial={{ y: 10, filter: "blur(5px)" }}
          animate={{ y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[52px] font-semibold leading-[0.95] tracking-[-0.055em] text-ink sm:text-[80px] md:text-[104px]"
        >
          Shayan Shafi
        </motion.h1>
        <motion.p
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-[40rem] text-balance text-[17px] leading-snug text-black/70 sm:text-[19px]"
          style={{ textShadow: "0 0 12px #fbfaf8, 0 0 4px #fbfaf8" }}
        >
          I&apos;m building <a href="#xyra" className="pointer-events-auto text-ink underline decoration-black/25 underline-offset-4 hover:decoration-black">xyra</a>: one memory every AI you use can read. Before that, a consultancy and a few songs people actually played.
        </motion.p>
        <motion.div
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pointer-events-auto mt-6 flex items-center gap-3"
        >
          <a href="#xyra" className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] tracking-wide text-white transition-colors hover:bg-black/80">
            what I&apos;m building
          </a>
          <a href="#contact" className="inline-flex items-center rounded-full border border-black/15 bg-paper/80 px-5 py-2.5 font-mono text-[11px] tracking-wide text-black/70 backdrop-blur transition-colors hover:border-black/40 hover:text-black">
            say hi
          </a>
        </motion.div>
      </motion.div>

      {/* along the bottom: what you're looking at + every folder, as chips; steps aside for the file */}
      <motion.div
        initial={false}
        animate={{ opacity: selection ? 0 : 1, y: selection ? 8 : 0 }}
        transition={{ duration: 0.35 }}
        className={`absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-3 px-5 pb-5 sm:px-8 md:flex-row md:items-end md:justify-between ${selection ? "pointer-events-none" : ""}`}
      >
        <div className="pointer-events-none order-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-black/55 md:order-1 md:text-left">
          <div className={`transition-opacity duration-500 ${touched ? "opacity-0" : "opacity-100"}`}>{gl === false ? "open a folder" : "this is my brain, in xyra. tap anything."}</div>
          {footnote ? <div className="mt-1 text-black/55">{footnote}</div> : null}
        </div>
        <div className="order-1 flex max-w-full flex-wrap justify-center gap-1.5 md:order-2 md:justify-end">
          {world.map((a) => (
            <button key={a.key} onClick={() => { took(); open({ kind: "area", key: a.key }); }}
              className="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 font-mono text-[10px] text-black/60 backdrop-blur transition-colors hover:border-black/40 hover:text-black">
              {a.label.toLowerCase()}
            </button>
          ))}
        </div>
      </motion.div>

      {/* the file */}
      <AnimatePresence>
        {selection && (
          <LifeFile key="file" world={world} selection={selection} onSelect={open} onClose={close} onStory={story} sheet={sheet} centerLabel={CENTER} />
        )}
      </AnimatePresence>
    </section>
  );
}
