import { MARK_RED, MARK_SECONDARY, MARK_VIEWBOX } from "@/lib/mark";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0B0C",
        }}
      >
        <svg
          width="108"
          height="140"
          viewBox={MARK_VIEWBOX}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon fill="#E8272A" points={MARK_RED} />
          <polygon fill="#FFFFFF" points={MARK_SECONDARY} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
