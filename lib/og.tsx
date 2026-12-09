import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/AlbertSans-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/AlbertSans-Medium.ttf")),
]);

// Shared design for every page's social share image
export async function renderOgImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const [regular, medium] = await fonts;
  const domain = new URL(site.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f5f5f5",
          color: "#111111",
          fontFamily: "Albert Sans",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.01em" }}>
            {site.shortName}
          </span>
          <span style={{ fontSize: 18, letterSpacing: "0.22em", color: "#666666" }}>
            HAIR COLLECTIVE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow && (
            <span style={{ fontSize: 22, letterSpacing: "0.18em", color: "#666666" }}>
              {eyebrow.toUpperCase()}
            </span>
          )}
          <span
            style={{
              fontSize: 92,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              maxWidth: 1000,
            }}
          >
            {title}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            paddingTop: 28,
            borderTop: "2px solid #111111",
            fontSize: 24,
            color: "#3d3d3d",
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 6, background: "#1f4fd8" }} />
          {domain}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Albert Sans", data: regular, style: "normal", weight: 400 },
        { name: "Albert Sans", data: medium, style: "normal", weight: 500 },
      ],
    },
  );
}
