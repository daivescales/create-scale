import { MARK_RED, MARK_SECONDARY, MARK_VIEWBOX } from "@/lib/mark";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadInterTight() {
  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/fontsource/fonts/inter-tight@latest/latin-700-normal.ttf",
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
          background: "#0D0D0F",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 6,
            height: "100%",
            background: "#E8272A",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: -2,
            color: "#F5F5F6",
            fontFamily: font ? "Inter Tight" : "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Create<span style={{ color: "#E8272A" }}>&</span>Scale
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 26,
            color: "#A0A0A8",
            maxWidth: 820,
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          {site.hero.headline}
        </div>
        <svg
          width="48"
          height="62"
          viewBox={MARK_VIEWBOX}
          fill="none"
          style={{ position: "absolute", right: 72, bottom: 72 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon fill="#E8272A" points={MARK_RED} />
          <polygon fill="#F5F5F6" points={MARK_SECONDARY} />
        </svg>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Inter Tight", data: font, style: "normal", weight: 700 }]
        : undefined,
    },
  );
}
