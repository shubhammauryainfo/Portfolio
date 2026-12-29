import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Shubham Maurya — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630
};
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
          background: "#fffef1",
          padding: "56px",
          border: "14px solid #111111",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div
            style={{
              background: "#ffd400",
              border: "4px solid #111111",
              boxShadow: "6px 6px 0 #111111",
              padding: "10px 20px",
              fontSize: 22,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#111111"
            }}
          >
            Full-Stack Developer
          </div>
          <div
            style={{
              background: "#111111",
              color: "#ffd400",
              padding: "10px 20px",
              fontSize: 20,
              fontWeight: 700
            }}
          >
            Mumbai, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: "#111111",
              lineHeight: 1.0,
              textTransform: "uppercase"
            }}
          >
            Shubham Maurya
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: "#333333"
            }}
          >
            MERN · Next.js · TypeScript · Redis · Laravel
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "4px solid #111111",
            paddingTop: "20px",
            fontSize: 24,
            fontWeight: 700,
            color: "#111111"
          }}
        >
          <span>shubhammaurya.tech</span>
          <span>developer.shubhaminfo@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
