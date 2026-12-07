"use client";

// ─── LifeFile ────────────────────────────────────────────────────────────────
// A node's file: xyra.dev's BrainFile (the app's BrainNodePanel) with what a
// life needs on top: photos (with their drawn labels), the Spotify player,
// links out, and "full story" down to the chapter below the hero. The center
// is the index, an area is a folder of its shelves and boards, a shelf is its
// memories (each with where it came from), a board is its latest rows.

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Folder, LayoutGrid, X } from "lucide-react";
import AnnotatedPhoto from "@/components/AnnotatedPhoto";
import { boardsOf, selId, shelvesOf, type Area, type Line, type Moon, type Selection } from "@/content/world";

const EASE = [0.22, 1, 0.36, 1] as const;

const Section = ({ children, right }: { children: ReactNode; right?: ReactNode }) => (
  <div className="mb-1 mt-7 flex items-baseline justify-between border-b border-black/10 pb-1.5">
    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/55">{children}</div>
    {right !== undefined ? <div className="font-mono text-[10px] text-black/55">{right}</div> : null}
  </div>
);

const Properties = ({ rows }: { rows: [string, ReactNode][] }) => (
  <div className="mt-4 grid grid-cols-[84px_1fr] gap-x-4 gap-y-1.5 font-mono text-[11px]">
    {rows.map(([k, val]) => (
      <div key={k} className="contents">
        <div className="text-black/35">{k}</div>
        <div className="text-black/80">{val}</div>
      </div>
    ))}
  </div>
);

const FileRow = ({ icon, name, preview, meta, onClick }: { icon: ReactNode; name: string; preview?: string; meta?: string; onClick: () => void }) => (
  <button onClick={onClick} className="group flex w-full items-start gap-3 border-b border-black/[0.06] py-3 text-left transition-colors hover:bg-black/[0.03]">
    <span className="mt-[3px] text-black/40 group-hover:text-black">{icon}</span>
    <span className="min-w-0 flex-1">
      <span className="block text-[16px] font-medium leading-tight tracking-tight">{name}</span>
      {preview ? <span className="mt-1 block truncate font-mono text-[10px] text-black/55">{preview}</span> : null}
    </span>
    {meta ? <span className="shrink-0 pt-[3px] font-mono text-[10px] text-black/55">{meta}</span> : null}
  </button>
);

const Lines = ({ lines }: { lines: Line[] }) => (
  <>
    {lines.map(([text, meta], i) => (
      <motion.div key={text} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }} className="flex gap-3 py-2">
        <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full border border-black/40" />
        <span className="min-w-0">
          <span className="block text-[15px] leading-[1.55] text-black/85">{text}</span>
          <span className="mt-0.5 block font-mono text-[10px] text-black/55">{meta}</span>
        </span>
      </motion.div>
    ))}
  </>
);

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function MoonBody({ moon }: { moon: Moon }) {
  return (
    <>
      {moon.kind === "board" && moon.headline ? <Properties rows={[["now", moon.headline], ["entries", moon.lines.length]]} /> : null}
      <Section right={moon.kind === "shelf" ? moon.lines.length : undefined}>{moon.kind === "board" ? "latest" : "memories"}</Section>
      <Lines lines={moon.lines} />
      {moon.spotify ? (
        <div className="mt-4 overflow-hidden rounded-xl">
          <iframe src={moon.spotify} title="Shayan Shafi on Spotify" width="100%" height="232" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" className="block border-0" />
        </div>
      ) : null}
      {moon.photos?.length ? (
        <div className="mt-5 space-y-5">
          {moon.photos.map((p) => (
            <AnnotatedPhoto key={p.src} photo={p} sizes="440px" rounded="rounded-lg" />
          ))}
        </div>
      ) : null}
      {moon.links?.length ? (
        <>
          <Section>links</Section>
          {moon.links.map((l) => (
            <a key={l.href} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="group flex items-center justify-between border-b border-black/[0.06] py-3 text-[15px] hover:bg-black/[0.03]">
              <span className="underline decoration-black/20 underline-offset-4 group-hover:decoration-black">{l.label}</span>
              <ArrowUpRight size={14} className="text-black/40 group-hover:text-black" />
            </a>
          ))}
        </>
      ) : null}
    </>
  );
}

export default function LifeFile({
  world,
  selection,
  onSelect,
  onClose,
  onStory,
  sheet,
  centerLabel,
}: {
  world: Area[];
  selection: Selection;
  onSelect: (s: Selection) => void;
  onClose: () => void;
  /** scroll to a chapter below the hero */
  onStory: (id: string) => void;
  sheet: boolean;
  centerLabel: string;
}) {
  const area = selection.kind === "you" ? null : world.find((a) => a.key === selection.key) ?? null;
  const moon = area && selection.kind === "moon" ? area.moons.find((m) => m.id === selection.id) ?? null : null;

  const crumbs: { label: string; go?: () => void }[] = [{ label: centerLabel, go: selection.kind === "you" ? undefined : () => onSelect({ kind: "you" }) }];
  if (area && selection.kind !== "area") crumbs.push({ label: area.label.toLowerCase(), go: () => onSelect({ kind: "area", key: area.key }) });

  const title = selection.kind === "you" ? "Shayan Shafi" : moon ? moon.title : area?.label ?? "";
  const fileKind = selection.kind === "you" ? "index" : selection.kind === "area" ? "folder" : moon?.kind === "board" ? "board" : "page";

  let body: ReactNode = null;
  if (selection.kind === "you") {
    const memories = world.reduce((n, a) => n + shelvesOf(a).reduce((k, s) => k + s.lines.length, 0), 0);
    body = (
      <>
        <p className="mt-3 text-[15px] leading-[1.6] text-black/70">
          Founder of xyra. Producer and engineer. UT Austin. This is my life as a xyra brain: every globe is a part of it, and every file opens.
        </p>
        <Properties rows={[["areas", world.length], ["memories", memories], ["based in", "Austin, TX"]]} />
        <Section>folders</Section>
        {world.map((a) => (
          <FileRow key={a.key} icon={<Folder size={14} />} name={a.label} preview={a.blurb} meta={count(a.moons.length, "file", "files")}
            onClick={() => onSelect({ kind: "area", key: a.key })} />
        ))}
      </>
    );
  } else if (area && selection.kind === "area") {
    const shelves = shelvesOf(area), boards = boardsOf(area);
    body = (
      <>
        <p className="mt-3 text-[15px] leading-[1.6] text-black/70">{area.blurb}</p>
        {boards.length > 0 && (
          <>
            <Section>boards</Section>
            {boards.map((b) => (
              <FileRow key={b.id} icon={<LayoutGrid size={14} />} name={b.title} preview={b.headline} meta={count(b.lines.length, "row", "rows")}
                onClick={() => onSelect({ kind: "moon", key: area.key, id: b.id })} />
            ))}
          </>
        )}
        {shelves.length > 0 && (
          <>
            <Section>shelves</Section>
            {shelves.map((s) => (
              <FileRow key={s.id} icon={<FileText size={14} />} name={s.title} preview={s.lines[0]?.[0]} meta={count(s.lines.length, "memory", "memories")}
                onClick={() => onSelect({ kind: "moon", key: area.key, id: s.id })} />
            ))}
          </>
        )}
      </>
    );
  } else if (moon) {
    body = <MoonBody moon={moon} />;
  }

  return (
    <motion.aside
      key={selId(selection)}
      initial={sheet ? { opacity: 0, y: 28 } : { opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={sheet ? { opacity: 0, y: 20 } : { opacity: 0, x: 20 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={
        sheet
          ? "pointer-events-auto absolute inset-x-3 bottom-3 z-40 flex max-h-[56%] flex-col rounded-2xl border border-black/10 bg-white text-ink"
          : "pointer-events-auto absolute bottom-6 right-6 top-[88px] z-40 flex w-[min(440px,40%)] flex-col rounded-2xl border border-black/10 bg-white text-ink"
      }
      style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.10)" }}
      aria-label={`${title} ${fileKind}`}
    >
      <div className="flex items-center justify-between px-6 pb-2 pt-5 sm:px-8">
        <nav className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-black/55">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5 whitespace-nowrap">
              {i > 0 ? <span className="text-black/20">/</span> : null}
              {c.go ? <button onClick={c.go} className="hover:text-black">{c.label}</button> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        <button onClick={onClose} aria-label="close" title="close (esc)" className="rounded p-1 text-black/40 hover:bg-black/[0.06] hover:text-black"><X size={16} /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-8 sm:px-8" data-lenis-prevent>
        <div className="font-mono text-[10px] text-black/55">{fileKind}</div>
        <h2 className="mt-1 text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[34px]">{title}</h2>
        {body}
        {area?.story ? (
          <button onClick={() => onStory(area.story!)} className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 font-mono text-[11px] text-black/70 transition-colors hover:border-black hover:text-black">
            full story <ArrowDown size={12} />
          </button>
        ) : null}
      </div>
    </motion.aside>
  );
}
