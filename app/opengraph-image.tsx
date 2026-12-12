import { ImageResponse } from "next/og";

export const alt = "Bio Store — Official Store Links & Curated Picks";
export const size = {
  width: 1200,
  height: 630,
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
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          background:
            "radial-gradient(circle at 20% 15%, #0E4D38 0%, #071A14 52%, #040B09 100%)",
          color: "#ECFFF7",
          fontFamily: "sans-serif",
          padding: "48px 64px",
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #0E4D38 0%, #062118 100%)",
            border: "2px solid rgba(159, 253, 211, 0.25)",
          }}
        >
          <svg width="72" height="72" viewBox="0 0 512 512" fill="none">
            <path
              d="M256 70 C368 138 418 248 368 352 C326 432 256 456 256 456 C256 456 186 432 144 352 C94 248 144 138 256 70 Z"
              fill="#4ADE9F"
            />
            <path
              d="M256 456 V196 M256 296 L332 224 M256 342 L180 270"
              stroke="#042F23"
              strokeOpacity="0.55"
              strokeWidth="16"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ECFFF7",
            }}
          >
            Bio Store
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 400,
              color: "#9FD6BE",
              maxWidth: 820,
            }}
          >
            Official Store Links &amp; Curated Shopping Picks
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 24px",
            borderRadius: 999,
            background: "rgba(16, 185, 129, 0.14)",
            border: "1px solid rgba(110, 231, 183, 0.35)",
            fontSize: 20,
            color: "#9FFDD3",
          }}
        >
          Verified Links · Copy &amp; Open Safely in Chrome or Safari
        </div>
      </div>
    ),
    { ...size },
  );
}
