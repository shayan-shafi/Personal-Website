// Every photo on the site, with its real pixel size (next/image needs it) and,
// where the old page had them, the hand-drawn labels: `notes` point at a spot
// in the picture (x, y as 0..1 of its width and height) from a label set
// under it.

export type Note = { label: string; sub?: string; x: number; y: number };
export type Photo = { src: string; alt: string; w: number; h: number; notes?: Note[] };

const p = (file: string, alt: string, w: number, h: number, notes?: Note[]): Photo => ({ src: `/photos/${file}`, alt, w, h, notes });

export const PHOTOS = {
  portrait: p("portrait.png", "Shayan Shafi", 2048, 1533),
  studioPortrait: p("studio-portrait.png", "Shayan in the studio, seated by a microphone", 1024, 1024),
  team: p("team-photo.png", "The Xyra team: Cole, Shayan and Kamran", 956, 834, [
    { label: "Cole", sub: "Founding Ops", x: 0.2, y: 0.55 },
    { label: "Shayan", sub: "Founder", x: 0.5, y: 0.55 },
    { label: "Kamran", sub: "Founding Growth", x: 0.82, y: 0.55 },
  ]),
  teamTall: p("xyra-team-tall.png", "The Xyra team by the window", 768, 1024),
  consultFounders: p("consult-capital-factory.png", "Shayan and Nathan at Capital Factory", 1536, 2048, [
    { label: "Shayan", sub: "Co-Founder", x: 0.19, y: 0.64 },
    { label: "Nathan", sub: "Co-Founder", x: 0.43, y: 0.64 },
  ]),
  consultCall: p("consult-team-call.png", "Xyra Consult's intern team on a call", 1024, 519, [
    { label: "Cross-function intern team", sub: "where I met Cole", x: 0.5, y: 0.55 },
  ]),
  consultPresenting: p("consult-presenting.png", "Presenting to a client", 768, 1024),
  consultShayan: p("consult-shayan.png", "Shayan working", 768, 1024),
  consultLogo: p("xyra-consult-logo.png", "Xyra Consult", 1400, 1400),
  xyraLogo: p("xyra-logo.png", "Xyra", 476, 514),
  nextDecade: p("next-decade.png", "Speaking at The Next Decade", 1200, 1600),
  capitalFactory: p("capital-factory-stage.png", "Presenting at Capital Factory", 1536, 2048),
  georgetown: p("georgetown.png", "Georgetown Pakistan Policy Conclave", 768, 1024),
  terry: p("terry-college.png", "Presenting at UGA Terry College of Business", 1024, 680),
  appna: p("appna.png", "APPNA Convention", 768, 1024),
  conference: p("conference.png", "At a conference", 768, 1024),
  nycRooftop: p("nyc-rooftop.png", "NYC rooftop", 768, 1024),
  wrapped2023: p("music-2023.png", "Spotify Wrapped 2023 as $hay: 4.8K listeners, 13.5K streams", 1024, 1432),
  wrapped2024: p("music-2024.png", "Spotify Wrapped 2024: 15K listeners, 52K streams, 71 countries", 1080, 1920),
  wrapped2025: p("music-wrapped-full.png", "Spotify Wrapped 2025: 35K listeners, 76.2K streams, 96 countries", 1080, 1920),
  timeCover: p("music-time-cover.png", "Cover art for the single Time", 1024, 1024),
  article: p("music-article-full.png", "Getting to know music artist Shayan Shafi, on Motivation", 1080, 1084),
  fans: p("music-fans.png", "Meeting fans outside a school", 768, 1024),
  studio: p("music-vocal.png", "A late session in the studio", 768, 1024),
} as const;
