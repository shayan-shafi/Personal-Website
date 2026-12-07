// ─── Story ───────────────────────────────────────────────────────────────────
// How I got here, as one timeline: school, the consultancy, the music on the
// side, the stages, and back to now. Each chapter carries the id the hero's
// files point at ("full story").

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import AnnotatedPhoto from "@/components/AnnotatedPhoto";
import { Reveal } from "@/components/motion";
import MusicChart from "@/components/sections/MusicChart";
import Rail, { Chapter } from "@/components/sections/Rail";
import { Eyebrow } from "@/components/sections/Xyra";
import { PHOTOS, type Photo } from "@/content/photos";
import { SPOTIFY_ARTIST } from "@/content/world";

const Body = ({ children }: { children: React.ReactNode }) => <p className="max-w-2xl text-[17px] leading-[1.7] text-black/60">{children}</p>;

const Stat = ({ n, unit }: { n: string; unit: string }) => (
  <div className="flex items-baseline gap-2">
    <span className="text-[56px] font-semibold leading-none tracking-[-0.05em] sm:text-[72px]">{n}</span>
    <span className="text-[20px] font-medium tracking-tight text-black/35">{unit}</span>
  </div>
);

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-black/20 underline-offset-4 hover:decoration-black">{children}</a>
);

const STAGES: { photo: Photo; caption: string }[] = [
  { photo: PHOTOS.nextDecade, caption: "The Next Decade" },
  { photo: PHOTOS.capitalFactory, caption: "Capital Factory, Austin" },
  { photo: PHOTOS.georgetown, caption: "Georgetown Pakistan Policy Conclave" },
  { photo: PHOTOS.terry, caption: "UGA Terry College of Business" },
  { photo: PHOTOS.appna, caption: "APPNA Convention" },
  { photo: PHOTOS.conference, caption: "on the conference circuit" },
];

const fans: Photo = { ...PHOTOS.fans, notes: [{ label: "Positive impact on the youth", x: 0.5, y: 0.96 }] };
const article: Photo = { ...PHOTOS.article, notes: [{ label: "A brief editorial about my journey", x: 0.5, y: 0.96 }] };

export default function Story() {
  return (
    <section id="story" className="scroll-mt-6 border-t border-black/10 px-5 pb-8 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-20 md:pl-[204px]">
          <Eyebrow>how I got here</Eyebrow>
          <h2 className="mt-4 text-[52px] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-[88px]">the story so far</h2>
        </Reveal>

        <Rail>
          <Chapter id="ut" when="school" title="UT Austin">
            <Reveal>
              <Body>
                I went to the University of Texas at Austin and started a consultancy in my senior year. I&apos;m still in Austin, building what came next.
              </Body>
            </Reveal>
          </Chapter>

          <Chapter id="consult" when="senior year" title="Xyra Consult">
            <Reveal>
              <Body>
                It began as a performance marketing firm, helping businesses get customers and predictable demand, then grew into sales systems and operations. We worked with <Ext href="https://www.dohafestivalcity.com/home/">Al-Futtaim: Doha Festival City</Ext>, <Ext href="https://pre.dev/">pre.dev</Ext>, <Ext href="https://collegeconnectedusa.com/">College Connected</Ext> and more, in the US and abroad.
              </Body>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-x-14 gap-y-6">
              <Stat n="30" unit="clients" />
              <Stat n="18" unit="interns" />
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1fr] md:gap-8">
              <Reveal><AnnotatedPhoto photo={PHOTOS.consultFounders} sizes="(max-width: 768px) 100vw, 420px" /></Reveal>
              <div className="flex flex-col gap-8">
                <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
                  {[PHOTOS.consultPresenting, PHOTOS.consultShayan].map((p) => (
                    <div key={p.src} className="overflow-hidden rounded-xl bg-black/[0.04]">
                      <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 768px) 50vw, 210px" className="block h-auto w-full" />
                    </div>
                  ))}
                </Reveal>
                <Reveal delay={0.15}><AnnotatedPhoto photo={PHOTOS.consultCall} sizes="(max-width: 768px) 100vw, 420px" /></Reveal>
              </div>
            </div>
            <Reveal className="mt-10">
              <p className="text-[22px] font-medium leading-snug tracking-[-0.02em] text-black/40">That chapter ended when the idea for xyra showed up.</p>
            </Reveal>
          </Chapter>

          <Chapter id="music" when="on the side" title="Music">
            <Reveal>
              <Body>
                I produce and engineer my own records. It started under the name $hay and became Shayan Shafi, and somewhere along the way people in 96 countries started listening.
              </Body>
            </Reveal>
            <Reveal delay={0.1} className="mt-12 max-w-2xl">
              <MusicChart />
            </Reveal>
            <Reveal className="mt-14 max-w-2xl overflow-hidden rounded-xl">
              <iframe src={SPOTIFY_ARTIST} title="Shayan Shafi on Spotify" width="100%" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" className="block border-0" />
            </Reveal>
            <div className="mt-14 grid max-w-3xl gap-8 sm:grid-cols-2">
              <Reveal><AnnotatedPhoto photo={fans} sizes="(max-width: 640px) 100vw, 380px" /></Reveal>
              <Reveal delay={0.1}><AnnotatedPhoto photo={article} sizes="(max-width: 640px) 100vw, 380px" /></Reveal>
            </div>
          </Chapter>

          <Chapter id="stages" when="on stage" title="Rooms I've shown up in">
            <div className="columns-2 gap-3 md:columns-3 [&>*]:mb-3">
              {STAGES.map(({ photo, caption }, i) => (
                <Reveal key={photo.src} delay={(i % 3) * 0.08} className="break-inside-avoid">
                  <figure>
                    <div className="overflow-hidden rounded-xl bg-black/[0.04]">
                      <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="(max-width: 768px) 50vw, 300px" className="block h-auto w-full transition-transform duration-700 hover:scale-[1.03]" />
                    </div>
                    <figcaption className="mt-2 font-mono text-[10px] text-black/55">{caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </Chapter>

          <Chapter id="now" when="now" title="xyra">
            <Reveal>
              <Body>Which brings us back to the top: one memory every AI you use can read, built in Austin.</Body>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#xyra" className="inline-flex items-center rounded-full border border-black/15 px-5 py-2.5 font-mono text-[11px] text-black/70 hover:border-black hover:text-black">back to xyra ↑</a>
                <a href="https://xyra.dev" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] text-white hover:bg-black/80">start your brain at xyra.dev <ArrowUpRight size={13} /></a>
              </div>
            </Reveal>
          </Chapter>
        </Rail>
      </div>
    </section>
  );
}
