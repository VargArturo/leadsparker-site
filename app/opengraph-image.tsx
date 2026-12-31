import { ImageResponse } from "next/og";

export const alt = "LeadSparker: tried and tested processes to grow your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#2b50ee",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>LeadSparker</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2, maxWidth: 980 }}>
            Use tried & tested processes to grow your business
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#ffd02b" }}>Battle tested by 200+ successful founders</div>
        </div>
      </div>
    ),
    size,
  );
}
