import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.shortName} — ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B192C", color: "#fff", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 64, fontWeight: 800, letterSpacing: -4 }}>
            CTO
            <div style={{ width: 14, height: 14, background: "#1D4ED8", marginLeft: 4, marginBottom: 12 }} />
          </div>
          <div style={{ width: 1, height: 56, background: "rgba(255,255,255,0.3)" }} />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 20, letterSpacing: 3, color: "rgba(255,255,255,0.7)", textTransform: "uppercase" }}>
            <span>Recrutement</span>
            <span>& Conseil RH</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02 }}>
          <span>Les talents d&apos;aujourd&apos;hui.</span>
          <span style={{ color: "#60A5FA" }}>La réussite de demain.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>
          <span>{siteConfig.legalName}</span>
          <span>Cabinet de recrutement · Cameroun</span>
        </div>
      </div>
    ),
    size,
  );
}
