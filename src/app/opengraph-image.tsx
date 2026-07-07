import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Alvarez Webworks — a dusk-lit window with rain, and the words 'We make the web work for you.' Frankenmuth, Michigan.";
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
          position: "relative",
          background:
            "linear-gradient(180deg, #1f1f29 0%, #46304a 45%, #6e3b5c 68%, #c96f4a 100%)",
          fontFamily: "serif",
        }}
      >
        {/* window frame suggestion */}
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 780,
            width: 340,
            height: 420,
            borderRadius: 18,
            border: "6px solid rgba(240,237,230,0.35)",
            display: "flex",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              right: 0,
              height: 6,
              background: "rgba(240,237,230,0.28)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: 6,
              background: "rgba(240,237,230,0.28)",
            }}
          />
          {/* rain streaks */}
          {[40, 95, 150, 205, 260].map((x) => (
            <div
              key={x}
              style={{
                position: "absolute",
                top: -20,
                left: x,
                width: 3,
                height: 300,
                background: "rgba(224,238,246,0.32)",
                transform: "rotate(12deg)",
              }}
            />
          ))}
        </div>

        {/* text block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            padding: "0 80px 76px 80px",
          }}
        >
          <div
            style={{
              fontSize: 76,
              color: "#f0ede6",
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            alvarez webworks
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 32,
              color: "#e8c9b0",
              display: "flex",
            }}
          >
            We make the web work for you.
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 24,
              color: "rgba(240,237,230,0.7)",
              display: "flex",
            }}
          >
            Frankenmuth, Michigan
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
