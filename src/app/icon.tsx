import { ImageResponse } from "next/og";

// The tab icon: the world's center, a black globe on paper.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fbfaf8", borderRadius: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 40, background: "#111" }} />
      </div>
    ),
    size,
  );
}
