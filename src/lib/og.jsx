import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Satori can't shape Arabic, so OG cards stay Latin: glyph + file name + brand.
export function ogCard({ glyph = "</>", label = "skillora.dev", accent = "37 99 235", meta = [] }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#060a14", color: "white", fontFamily: "monospace", position: "relative", padding: 64 }}>
        <div style={{ position: "absolute", top: -160, left: -120, width: 620, height: 620, borderRadius: 9999, background: `rgba(${accent.replace(/ /g, ",")},0.45)`, filter: "blur(90px)" }} />
        <div style={{ position: "absolute", bottom: -200, right: -100, width: 520, height: 520, borderRadius: 9999, background: "rgba(34,211,238,0.18)", filter: "blur(90px)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "linear-gradient(135deg,#2563eb,#22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700 }}>{"</>"}</div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
            SKILL<span style={{ color: "#22d3ee" }}>ORA</span>
            <span style={{ marginLeft: 14, fontSize: 18, color: "#94a3b8", alignSelf: "center", letterSpacing: 6 }}>ACADEMY</span>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", fontSize: 24, color: "#cbd5e1", background: "rgba(255,255,255,0.06)", padding: "10px 18px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)" }}>{label}</div>
            <div style={{ display: "flex", gap: 14 }}>
              {meta.map((m) => <div key={m} style={{ display: "flex", fontSize: 22, color: "#94a3b8" }}>{m}</div>)}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 200, fontWeight: 700, color: `rgb(${accent.replace(/ /g, ",")})` }}>{glyph}</div>
        </div>
      </div>
    ),
    ogSize
  );
}
