import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Starion AI — Autonomous Revenue Systems for Selected Partners";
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
          padding: "72px 84px",
          background: "radial-gradient(circle at 80% 25%, #0c2738 0%, #050507 62%)",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              background: "#22d3ee",
            }}
          />
          <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.28em" }}>
            STARION AI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.26em",
              color: "#67e8f9",
            }}
          >
            INVITATION-ONLY AI REVENUE INFRASTRUCTURE
          </span>
          <div style={{ fontSize: "64px", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Autonomous Revenue Systems for Selected Partners.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94a3b8",
            letterSpacing: "0.14em",
          }}
        >
          <span>STARBOT · STARPIPELINE · STARFLOW · STARION CORE</span>
          <span style={{ color: "#22d3ee" }}>STARION.SITE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
