import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadAnton() {
  try {
    const response = await fetch(
      "https://fonts.gstatic.com/s/anton/v25/1Ptgg87LROyAm3Kz-C8CSKlv.ttf",
    );
    if (!response.ok) return null;
    return await response.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const anton = await loadAnton();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080808",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -40,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(232,39,42,0.28)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 8,
            height: "100%",
            background: "#E8272A",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 120,
              color: "#FFFFFF",
              letterSpacing: -4,
              fontFamily: anton ? "Anton" : "Impact, sans-serif",
            }}
          >
            DAIVE
          </div>
          <div style={{ marginTop: 16, fontSize: 28, color: "#8A8A93", maxWidth: 800 }}>
            {site.brand.tagline}
          </div>
        </div>
        <div
          style={{
            fontSize: 18,
            color: "#8A8A93",
            letterSpacing: 8,
            textTransform: "uppercase",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          Creator Product Scaling
        </div>
      </div>
    ),
    {
      ...size,
      fonts: anton
        ? [{ name: "Anton", data: anton, style: "normal", weight: 400 }]
        : undefined,
    },
  );
}
