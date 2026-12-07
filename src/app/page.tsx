import Hero from "@/components/world/Hero";
import Contact from "@/components/sections/Contact";
import Shipping from "@/components/sections/Shipping";
import Story from "@/components/sections/Story";
import Xyra from "@/components/sections/Xyra";
import { buildWorld, shortDate } from "@/content/world";
import { compact, shipWindow, xyraShipped, xyraStats } from "@/lib/xyra";

// Rebuilt at most once an hour, so the live xyra numbers stay fresh without
// asking xyra.dev on every visit.
export const revalidate = 3600;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shayan Shafi",
  url: "https://www.shayanshafi.com",
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Xyra", url: "https://xyra.dev" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "The University of Texas at Austin" },
  sameAs: ["https://www.linkedin.com/in/shayan-shafi/", "https://www.instagram.com/shayansshafi/", "https://github.com/shayan-shafi"],
};

export default async function Home() {
  const [stats, shipped] = await Promise.all([xyraStats(), xyraShipped()]);
  const world = buildWorld(stats, shipped);
  const win = shipped ? shipWindow(shipped) : null;
  const releases = win && win.total > 0
    ? { total: win.total, span: win.full || !win.since ? "in the last 12 weeks" : `since ${shortDate(`${win.since}T12:00:00Z`)}` }
    : null;
  const footnote = [stats ? `${compact(stats.memories)} memories on xyra` : null, releases ? `${releases.total} releases ${releases.span}` : null]
    .filter(Boolean)
    .join(" · ") || null;

  return (
    <main className="paper-grid">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero world={world} footnote={footnote} />
      <div className="bg-paper">
        <Xyra stats={stats} releases={releases} />
        {shipped && shipped.ships.length > 0 && win && win.total > 0 ? <Shipping shipped={shipped} /> : null}
        <Story />
        <Contact />
      </div>
    </main>
  );
}
