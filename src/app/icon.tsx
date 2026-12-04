import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B192C", color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: -2 }}>
        CTO
        <div style={{ width: 6, height: 6, background: "#1D4ED8", marginLeft: 2, marginTop: 14 }} />
      </div>
    ),
    size,
  );
}
