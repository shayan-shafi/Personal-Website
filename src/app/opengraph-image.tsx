import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The cover every link to shayanshafi.com shows (iMessage, X, LinkedIn, Slack).
// Built at build time from the site's own fonts in ./_og.
export const alt = "Shayan Shafi, founder of xyra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/app/_og", file));

// a small dithered globe, drawn as 4px squares through a 4x4 Bayer matrix
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
function globeDots(cols: number, rows: number) {
  const dots: { x: number; y: number }[] = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const u = x / cols - 0.5, v = y / rows - 0.5;
      const r = Math.hypot(u, v);
      const ink = r < 0.48 ? 0.95 - r * 1.9 + (u + v) * 0.5 : 0;
      if (ink > BAYER[(y % 4) * 4 + (x % 4)]) dots.push({ x, y });
    }
  return dots;
}

export default async function Image() {
  const [regular, semibold, mono] = await Promise.all([font("schibsted-400.woff"), font("schibsted-600.woff"), font("JetBrainsMono_400Regular.ttf")]);
  const dots = globeDots(60, 60);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fbfaf8", padding: "72px 80px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: 4, color: "#8c8c8c" }}>AUSTIN, TX</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Schibsted", fontWeight: 600, fontSize: 132, lineHeight: 0.95, letterSpacing: -7, color: "#111" }}>Shayan</div>
            <div style={{ display: "flex", fontFamily: "Schibsted", fontWeight: 600, fontSize: 132, lineHeight: 0.95, letterSpacing: -7, color: "#111" }}>Shafi</div>
            <div style={{ display: "flex", marginTop: 26, fontFamily: "Schibsted", fontWeight: 400, fontSize: 34, color: "#666" }}>founder of xyra · producer · UT Austin</div>
          </div>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 24, color: "#111" }}>shayanshafi.com</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", position: "relative", width: 360, height: 360 }}>
            {dots.map((d) => (
              <div key={`${d.x}-${d.y}`} style={{ position: "absolute", left: d.x * 6, top: d.y * 6, width: 6, height: 6, background: "#111" }} />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted", data: regular, weight: 400, style: "normal" },
        { name: "Schibsted", data: semibold, weight: 600, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
