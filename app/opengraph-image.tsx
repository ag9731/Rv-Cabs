import { ImageResponse } from "next/og";

export const alt = "RV Cabs — Innova, Tempo Traveller and bus rental in Bangalore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#10292e",
          color: "#f6f4ec",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              background: "#3f8a4c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              color: "#dfe8a2",
            }}
          >
            RV
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>RV CABS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
            Innova, Tempo Traveller &amp; Bus Rental in Bangalore
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#dfe8a2" }}>Your Safety is Our Destination.</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: "#dfe8a2", opacity: 0.3 + i * 0.08 }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
