import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          borderRadius: 42,
          background: "linear-gradient(135deg, #0B3B2B 0%, #072319 55%, #04120D 100%)",
        }}
      >
        <svg width="118" height="118" viewBox="0 0 512 512" fill="none">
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
    ),
    { ...size },
  );
}
