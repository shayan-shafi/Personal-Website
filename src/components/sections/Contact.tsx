// ─── Contact ─────────────────────────────────────────────────────────────────
// The old page's two-column socials (work / personal), bigger, beside a photo.

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Eyebrow } from "@/components/sections/Xyra";
import { PHOTOS } from "@/content/photos";
import { SOCIALS } from "@/content/world";

const COLS = [
  { head: "work", items: [SOCIALS.email, SOCIALS.xyraInstagram, SOCIALS.xyraLinkedin] },
  { head: "personal", items: [SOCIALS.instagram, SOCIALS.linkedin, SOCIALS.github] },
];

export default function Contact() {
  const p = PHOTOS.portrait;
  return (
    <section id="contact" className="scroll-mt-6 border-t border-black/10 px-5 py-28 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-end gap-14 md:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="overflow-hidden rounded-2xl bg-black/[0.04]">
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 768px) 100vw, 520px" className="block h-auto w-full" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>say hi</Eyebrow>
            <h2 className="mt-4 text-[52px] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-[80px]">let&apos;s talk.</h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-black/60">Building something with AI, want to try xyra, or just want to compare notes on shipping fast? My inbox is open.</p>
          </Reveal>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {COLS.map((c, i) => (
              <Reveal key={c.head} delay={0.1 + i * 0.08}>
                <div className="border-b border-black/10 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-black/55">{c.head}</div>
                {c.items.map((it) => (
                  <a key={it.href} href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    className="group flex items-center justify-between border-b border-black/[0.07] py-3.5">
                    <span>
                      <span className="block font-mono text-[10px] text-black/55">{it.label}</span>
                      <span className="block text-[16px] font-medium tracking-tight">{it.value}</span>
                    </span>
                    <ArrowUpRight size={16} className="text-black/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black" />
                  </a>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <footer className="mx-auto mt-28 flex max-w-6xl flex-col gap-2 border-t border-black/10 pt-6 font-mono text-[10px] text-black/55 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Shayan Shafi</span>
        <span>
          the brain up top is xyra&apos;s. <a href="https://xyra.dev" target="_blank" rel="noreferrer" className="text-black/60 underline decoration-black/20 underline-offset-4 hover:text-black">start yours at xyra.dev</a>
        </span>
      </footer>
    </section>
  );
}
