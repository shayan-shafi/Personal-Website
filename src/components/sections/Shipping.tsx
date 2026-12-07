// ─── Shipping log ────────────────────────────────────────────────────────────
// Every xyra release goes through one log (the admin changelog). This is the
// public cut of it (xyra.dev/api/public/shipped): one bar a day since the log
// started, then the latest releases in plain words. Hidden entirely when the feed is down.

import { Reveal } from "@/components/motion";
import ShipBars from "@/components/sections/ShipBars";
import { Eyebrow } from "@/components/sections/Xyra";
import { shortDate } from "@/content/world";
import { shipWindow, type Shipped } from "@/lib/xyra";

const SURFACE = { phone: "iPhone", web: "web app", server: "brain" } as const;

export default function Shipping({ shipped }: { shipped: Shipped }) {
  const { days, total, since, full } = shipWindow(shipped);
  const busiest = days.reduce((a, d) => (d.count > a.count ? d : a), days[0]);
  const active = days.filter((d) => d.count > 0).length;
  const span = full || !since ? "in 12 weeks" : `since ${shortDate(`${since}T12:00:00Z`)}`;

  return (
    <section id="shipping" className="scroll-mt-6 border-t border-black/10 px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>shipping log</Eyebrow>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[72px] font-semibold leading-none tracking-[-0.06em] sm:text-[96px]">{total}</span>
            <span className="text-[24px] font-medium tracking-tight text-black/35 sm:text-[30px]">releases {span}</span>
          </div>
          <div className="mt-3 font-mono text-[11px] text-black/55">
            {active} days with a release · busiest: {busiest.count} on {shortDate(`${busiest.date}T12:00:00Z`)}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <ShipBars days={days} />
        </Reveal>

        <div className="mt-16 divide-y divide-black/10 border-y border-black/10">
          {shipped.ships.map((s, i) => (
            <Reveal key={`${s.shippedAt}-${i}`} delay={Math.min(i, 4) * 0.05}>
              <article className="grid gap-2 py-6 md:grid-cols-[140px_1fr] md:gap-8">
                <div className="flex items-center gap-3 font-mono text-[11px] text-black/55 md:block">
                  <div>{shortDate(s.shippedAt)}</div>
                  <div className="md:mt-1"><span className="rounded-full border border-black/10 px-2 py-0.5 text-[10px]">{SURFACE[s.surface]}</span></div>
                </div>
                <div>
                  <h3 className="text-[20px] font-medium leading-snug tracking-[-0.02em] first-letter:uppercase">{s.headline}</h3>
                  {s.items.length ? (
                    <ul className="mt-3 space-y-1.5">
                      {s.items.slice(0, 3).map((it) => (
                        <li key={it} className="flex gap-3 text-[15px] leading-[1.55] text-black/55">
                          <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-black/30" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-4 font-mono text-[10px] text-black/55">straight from xyra&apos;s changelog{full ? "" : ", which started logging every release on that day"}. written up from the commits, refreshed hourly.</div>
      </div>
    </section>
  );
}
