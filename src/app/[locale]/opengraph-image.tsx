import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const alt = "Samra Roastery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#F6EFE4",
          padding: 90,
          color: "#2E1F1A",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, color: "#C4552D" }}>
          SAMRA ROASTERY
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.1, marginTop: 24 }}>
          Saudi coffee, world-class mood
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#3F5D45" }}>
          From Jazan&apos;s terraces to your cup
        </div>
      </div>
    ),
    size,
  );
}
