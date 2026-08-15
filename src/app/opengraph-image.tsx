import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadInterTight() {
  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/fontsource/fonts/inter-tight@latest/latin-800-normal.ttf",
    );
    if (!response.ok) return null;
    return await response.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const font = await loadInterTight();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#FAFAF9",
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
            background: "rgba(232,39,42,0.12)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 6,
            height: "100%",
            background: "#D91F22",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: -3,
            color: "#0B0B0C",
            fontFamily: font ? "Inter Tight" : "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Create<span style={{ color: "#D91F22" }}>&</span>Scale
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            color: "#56565F",
            maxWidth: 820,
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          {site.brand.tagline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Inter Tight", data: font, style: "normal", weight: 800 }]
        : undefined,
    },
  );
}
