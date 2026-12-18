import { ImageResponse } from "next/og";

export const alt = "Leonardo Web Services — Diseño, desarrollo y marketing web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: "#080808",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 15, height: 15, background: "#2896a4", borderRadius: 999 }} />
          <div style={{ display: "flex", fontSize: 29, fontWeight: 800, letterSpacing: -1.2 }}>LEONARDO</div>
          <div style={{ display: "flex", fontSize: 15, color: "#a5a5a5", letterSpacing: 2, marginLeft: 8 }}>WEB SERVICES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", fontSize: 87, lineHeight: 1.05, fontWeight: 900, letterSpacing: -4 }}>
            <span style={{ color: "#d13439" }}>IDEAS</span>&nbsp;QUE
          </div>
          <div style={{ display: "flex", fontSize: 87, lineHeight: 1.05, fontWeight: 900, letterSpacing: -4 }}>SE HACEN</div>
          <div style={{ display: "flex", fontSize: 87, lineHeight: 1.05, fontWeight: 900, letterSpacing: -4 }}>
            <span style={{ color: "#e6b72e" }}>REALIDAD</span><span style={{ color: "#ea743c" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", width: "100%", justifyContent: "space-between", borderTop: "1px solid #444", paddingTop: 20, fontSize: 18, color: "#d5d5d5" }}>
          <span>Diseño · Desarrollo · Marketing</span>
          <span style={{ color: "#65c3ce" }}>Argentina ↗</span>
        </div>
      </div>
    ),
    size
  );
}
