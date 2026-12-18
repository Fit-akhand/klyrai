import { ImageResponse } from "next/og";
import { BRAND } from "./brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "linear-gradient(135deg, #6d5dfc, #b9b0ff)",
          color: "#04040c",
          fontSize: 42,
          fontWeight: 700,
        }}
      >
        {BRAND.name[0]}
      </div>
    ),
    size,
  );
}
