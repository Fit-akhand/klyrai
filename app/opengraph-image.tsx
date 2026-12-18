import { ImageResponse } from "next/og";
import { BRAND } from "./brand";

export const alt = `${BRAND.full} — AI products, built to ship`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(109,93,252,0.45), transparent 70%), #04040c",
          color: "#ededf2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 600 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #6d5dfc, #b9b0ff)",
              color: "#04040c",
              fontWeight: 700,
            }}
          >
            {BRAND.name[0]}
          </div>
          {BRAND.full}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>AI products,</div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.05,
              backgroundImage: "linear-gradient(90deg, #6d5dfc, #b9b0ff)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            built to ship.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(237,237,242,0.65)" }}>
            Claude-powered agents, automations and web apps.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
