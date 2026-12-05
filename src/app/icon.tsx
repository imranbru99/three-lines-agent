import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#f6f1e6",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "6px 5px",
          gap: 3,
        }}
      >
        <div style={{ height: 2, width: 18, background: "#b0893e" }} />
        <div style={{ height: 1, width: 22, background: "#2a2418" }} />
        <div style={{ height: 1, width: 22, background: "#2a2418" }} />
        <div style={{ height: 1, width: 22, background: "#2a2418" }} />
      </div>
    ),
    size,
  );
}
