// Shayan's life as a xyra brain: the world the hero draws (World3D) and the
// files it opens (LifeFile). Same shape as the app: life areas around the
// center, each with memory shelves (lines + where they came from) and boards
// (a headline + latest rows). Hand-written, nothing read from the live brain;
// the two live boards (numbers, shipping) are filled from xyra.dev's public
// endpoints at build time and drop out when those are down.

import { compact, shipWindow, type Shipped, type XyraStats } from "@/lib/xyra";
import { PHOTOS, type Photo } from "./photos";

export type Line = [text: string, meta: string];

export type Moon = {
  kind: "shelf" | "board";
  id: string;
  title: string;
  /** boards: the one-line now */
  headline?: string;
  lines: Line[];
  photos?: Photo[];
  spotify?: string;
  links?: { label: string; href: string }[];
};

export type Area = {
  key: string;
  label: string;
  /** the long-form chapter below the hero, for "full story" */
  story?: string;
  blurb: string;
  moons: Moon[];
};

export type Selection = { kind: "you" } | { kind: "area"; key: string } | { kind: "moon"; key: string; id: string };

export const selId = (s: Selection) => (s.kind === "you" ? "you" : s.kind === "area" ? `area:${s.key}` : `moon:${s.key}/${s.id}`);

export const SPOTIFY_ARTIST = "https://open.spotify.com/embed/artist/56tkNBI1N9zQ6aCBd3eXUD?utm_source=generator&theme=0";

export const SOCIALS = {
  email: { label: "Email", value: "shayan@xyraconsult.com", href: "mailto:shayan@xyraconsult.com" },
  instagram: { label: "Instagram", value: "@shayansshafi", href: "https://www.instagram.com/shayansshafi/" },
  linkedin: { label: "LinkedIn", value: "Shayan Shafi", href: "https://www.linkedin.com/in/shayan-shafi/" },
  github: { label: "GitHub", value: "shayan-shafi", href: "https://github.com/shayan-shafi" },
  xyraInstagram: { label: "Xyra Instagram", value: "@use.xyra", href: "https://www.instagram.com/use.xyra/" },
  xyraLinkedin: { label: "Xyra LinkedIn", value: "Xyra", href: "https://www.linkedin.com/company/usexyra/" },
} as const;

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Chicago" }).toLowerCase();

export function buildWorld(stats: XyraStats | null, shipped: Shipped | null): Area[] {
  const win = shipped ? shipWindow(shipped) : null;
  const releases = win?.total || null;
  const span = !win || win.full || !win.since ? "in the last 12 weeks" : `since ${shortDate(`${win.since}T12:00:00Z`)}`;

  const xyraMoons: Moon[] = [
    {
      kind: "shelf",
      id: "what-it-is",
      title: "what it is",
      lines: [
        ["one memory every AI you use can read.", "the pitch"],
        ["tell xyra about your life once, and claude, chatgpt and gemini all know you.", "how it works"],
        ["an iPhone app and app.xyra.dev, plugged into your AIs over MCP.", "where it lives"],
        ["free up to 100 memories. $10 a month after that.", "pricing"],
      ],
      links: [{ label: "start your brain at xyra.dev", href: "https://xyra.dev" }],
    },
  ];
  if (stats) {
    xyraMoons.push({
      kind: "board",
      id: "live",
      title: "live numbers",
      headline: `${compact(stats.memories)} memories stored`,
      lines: [
        [`${stats.accounts.toLocaleString("en-US")} people with a brain`, "live"],
        [`${stats.memories.toLocaleString("en-US")} memories`, "live"],
        [`${stats.aiConnections.toLocaleString("en-US")} AI apps connected`, "live"],
      ],
    });
  }
  if (shipped && shipped.ships.length) {
    xyraMoons.push({
      kind: "board",
      id: "shipping",
      title: "shipping log",
      headline: shipped.ships[0].headline,
      lines: [
        ...(releases ? [[`${releases} releases ${span}`, "from the changelog"] as Line] : []),
        ...shipped.ships.slice(0, 4).map((s): Line => [s.headline, `${shortDate(s.shippedAt)} · ${s.surface}`]),
      ],
    });
  }
  xyraMoons.push(
    {
      kind: "shelf",
      id: "team",
      title: "the team",
      lines: [["Cole on ops, Kamran on growth, me on product.", "the team"]],
      photos: [PHOTOS.team],
    },
    {
      kind: "shelf",
      id: "how-i-build",
      title: "how I build it",
      lines: [
        ["I write every line of xyra with AI coding tools. Claude Code does the typing; I do the deciding.", "how"],
        ["the brain you're clicking around right now is xyra's own world view, lifted from the app.", "this page"],
      ],
    },
  );

  return [
    {
      key: "xyra",
      label: "Xyra",
      story: "xyra",
      blurb: "what I'm building now: shared memory for every AI you use.",
      moons: xyraMoons,
    },
    {
      key: "consult",
      label: "Xyra Consult",
      story: "consult",
      blurb: "the consultancy I ran in my senior year at UT.",
      moons: [
        {
          kind: "shelf",
          id: "clients",
          title: "clients",
          lines: [
            ["30 clients across marketing, sales systems and ops, in the US and abroad.", "the work"],
            ["Al-Futtaim: Doha Festival City", "client"],
            ["pre.dev", "client"],
            ["College Connected", "client"],
          ],
          links: [
            { label: "dohafestivalcity.com", href: "https://www.dohafestivalcity.com/home/" },
            { label: "pre.dev", href: "https://pre.dev/" },
            { label: "collegeconnectedusa.com", href: "https://collegeconnectedusa.com/" },
          ],
        },
        {
          kind: "shelf",
          id: "people",
          title: "the people",
          lines: [
            ["co-founded with Nathan.", "founders"],
            ["18 interns on one cross-function team. it's where I met Cole.", "the team"],
          ],
          photos: [PHOTOS.consultFounders, PHOTOS.consultCall],
        },
        {
          kind: "shelf",
          id: "ending",
          title: "how it ended",
          lines: [["that chapter ended when the idea for xyra showed up.", "the pivot"]],
          photos: [PHOTOS.consultPresenting],
        },
      ],
    },
    {
      key: "music",
      label: "Music",
      story: "music",
      blurb: "producer and engineer. 96 countries in my last wrapped.",
      moons: [
        {
          kind: "board",
          id: "listeners",
          title: "listeners",
          headline: "4.8K → 35K a year",
          lines: [
            ["35K listeners · 76.2K streams · 96 countries", "wrapped 2025"],
            ["15K listeners · 52K streams · 71 countries", "wrapped 2024"],
            ["4.8K listeners · 13.5K streams, back when I went by $hay", "wrapped 2023"],
          ],
          photos: [PHOTOS.wrapped2025],
        },
        {
          kind: "shelf",
          id: "releases",
          title: "releases",
          lines: [["everything's on spotify under Shayan Shafi.", "spotify"]],
          spotify: SPOTIFY_ARTIST,
          photos: [PHOTOS.timeCover],
        },
        {
          kind: "shelf",
          id: "press",
          title: "press",
          lines: [["\"Getting to know music artist Shayan Shafi\", an editorial about my journey.", "motivation, on vocal"]],
          photos: [PHOTOS.article],
        },
        {
          kind: "shelf",
          id: "fans",
          title: "fans",
          lines: [["meeting fans. a positive impact on the youth.", "fans"]],
          photos: [PHOTOS.fans],
        },
        {
          kind: "shelf",
          id: "studio",
          title: "studio",
          lines: [["producing and engineering my own records.", "the work"]],
          photos: [PHOTOS.studio, PHOTOS.studioPortrait],
        },
      ],
    },
    {
      key: "stages",
      label: "Stages",
      story: "stages",
      blurb: "talks, pitches and conferences I've been lucky to be part of.",
      moons: [
        { kind: "shelf", id: "next-decade", title: "The Next Decade", lines: [["speaking at The Next Decade.", "talk"]], photos: [PHOTOS.nextDecade] },
        { kind: "shelf", id: "capital-factory", title: "Capital Factory", lines: [["presenting at Capital Factory, Austin.", "pitch"]], photos: [PHOTOS.capitalFactory] },
        { kind: "shelf", id: "georgetown", title: "Georgetown", lines: [["Georgetown Pakistan Policy Conclave.", "conclave"]], photos: [PHOTOS.georgetown] },
        { kind: "shelf", id: "terry", title: "UGA Terry", lines: [["presenting at UGA's Terry College of Business.", "talk"]], photos: [PHOTOS.terry] },
        { kind: "shelf", id: "appna", title: "APPNA", lines: [["at the APPNA convention.", "conference"]], photos: [PHOTOS.appna] },
      ],
    },
    {
      key: "ut",
      label: "UT Austin",
      story: "ut",
      blurb: "where xyra consult started.",
      moons: [
        {
          kind: "shelf",
          id: "school",
          title: "school",
          lines: [
            ["graduated from the University of Texas at Austin.", "education"],
            ["ran Xyra Consult in my senior year: 30 clients, 18 interns, alongside classes.", "senior year"],
          ],
        },
        {
          kind: "shelf",
          id: "austin",
          title: "Austin",
          lines: [["still here. building xyra from Austin, TX.", "home base"]],
          photos: [PHOTOS.teamTall],
        },
      ],
    },
    {
      key: "elsewhere",
      label: "Elsewhere",
      story: "contact",
      blurb: "where to find me.",
      moons: [
        { kind: "shelf", id: "email", title: "email", lines: [[SOCIALS.email.value, "work"]], links: [{ label: "send an email", href: SOCIALS.email.href }] },
        { kind: "shelf", id: "linkedin", title: "LinkedIn", lines: [["Shayan Shafi", "work"]], links: [{ label: "linkedin.com/in/shayan-shafi", href: SOCIALS.linkedin.href }] },
        { kind: "shelf", id: "instagram", title: "Instagram", lines: [["@shayansshafi", "personal"]], links: [{ label: "instagram.com/shayansshafi", href: SOCIALS.instagram.href }] },
        { kind: "shelf", id: "github", title: "GitHub", lines: [["shayan-shafi", "personal"]], links: [{ label: "github.com/shayan-shafi", href: SOCIALS.github.href }] },
      ],
    },
  ];
}

export const shelvesOf = (a: Area) => a.moons.filter((m) => m.kind === "shelf");
export const boardsOf = (a: Area) => a.moons.filter((m) => m.kind === "board");
