// ─── Xyra (now) ──────────────────────────────────────────────────────────────
// What I'm building, with its live numbers (xyra.dev/api/public/stats, an hour
// old at most) on a dithered panel, the team, and how it gets built. Server
// component; the numbers count up on the client.

import { ArrowUpRight } from "lucide-react";
import AnnotatedPhoto from "@/components/AnnotatedPhoto";
import { CountUp, Reveal } from "@/components/motion";
import DitherPanel from "@/components/sections/DitherPanel";
import { PHOTOS } from "@/content/photos";
import type { XyraStats } from "@/lib/xyra";

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-black/55">{children}</div>
);

export default function Xyra({ stats, releases }: { stats: XyraStats | null; releases: { total: number; span: string } | null }) {
  // live when xyra.dev answers; otherwise three facts that never go stale
  const numbers: readonly (readonly [number, string, string])[] = stats
    ? [
        [stats.accounts, "people", "with a brain"],
        [stats.memories, "memories", "stored"],
        [stats.aiConnections, "AI apps", "connected"],
      ]
    : [
        [3, "AIs", "read one brain"],
        [2, "apps", "iPhone + web"],
        [100, "memories", "free to start"],
      ];

  return (
    <section id="xyra" className="relative scroll-mt-6 px-5 pb-28 pt-28 sm:px-8 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>now</Eyebrow>
          <h2 className="mt-4 text-[64px] font-semibold leading-[0.9] tracking-[-0.06em] sm:text-[112px] md:text-[150px]">xyra</h2>
        </Reveal>
        <div className="mt-8 grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <Reveal delay={0.1}>
            <p className="text-[26px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[34px]">
              One memory every AI you use can read.
            </p>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-black/60">
              Tell xyra about your life once, and Claude, ChatGPT and Gemini all know you. It lives on your iPhone and at app.xyra.dev, files what you say into a brain you can actually open, and plugs into your AIs over MCP so they read it and keep it current.
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-[1.65] text-black/60">
              The world at the top of this page is xyra&apos;s own brain view, pointed at my life instead of yours.
            </p>
            <a
              href="https://xyra.dev"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-[12px] tracking-wide text-white transition-colors hover:bg-black/80"
            >
              start your brain at xyra.dev <ArrowUpRight size={14} />
            </a>
            <div className="mt-3 font-mono text-[11px] text-black/55">free up to 100 memories. $10 a month after that.</div>
          </Reveal>

          {(
            <Reveal delay={0.2}>
              <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white">
                <DitherPanel />
                <div className="relative divide-y divide-black/10">
                  {numbers.map(([n, unit, tail]) => (
                    <div key={unit} className="flex items-baseline gap-3 px-6 py-6 sm:px-8">
                      <CountUp value={n} className="text-[56px] font-semibold leading-none tracking-[-0.05em] sm:text-[72px]" />
                      <span className="text-[20px] font-medium tracking-tight text-black/35 sm:text-[24px]">
                        {unit} <span className="hidden sm:inline">{tail}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative flex items-center gap-2 border-t border-black/10 px-6 py-3 font-mono text-[10px] text-black/55 sm:px-8">
                  {stats ? (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                  ) : null}
                  {stats ? "live from xyra.dev · refreshed hourly" : "claude · chatgpt · gemini"}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        <div className="mt-24 grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <AnnotatedPhoto photo={PHOTOS.team} sizes="(max-width: 768px) 100vw, 560px" />
          </Reveal>
          <Reveal delay={0.1} className="md:pt-6">
            <Eyebrow>how it gets built</Eyebrow>
            <p className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[30px]">
              Cole runs ops, Kamran runs growth, and I build the product.
            </p>
            <p className="mt-5 text-[17px] leading-[1.65] text-black/60">
              I&apos;m not a traditional engineer. I write xyra with AI coding tools: Claude Code does the typing, I do the deciding, and every release gets logged.
              {releases ? <> That&apos;s <span className="font-semibold text-ink">{releases.total} releases {releases.span}</span>.</> : null}
            </p>
            <a href="#shipping" className="mt-6 inline-flex font-mono text-[12px] text-black/60 underline decoration-black/20 underline-offset-4 hover:text-black hover:decoration-black">
              see the shipping log ↓
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
