import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Services & prices at Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Services & prices",
    title: "The full",
    accent: "menu.",
  });
}
