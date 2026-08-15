import { MARK_RED, MARK_SECONDARY, MARK_VIEWBOX } from "@/lib/mark";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          width="38"
          height="49"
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
