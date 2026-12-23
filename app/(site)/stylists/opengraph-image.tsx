import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "The stylists at Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Stylists",
    title: "Meet your",
    accent: "stylists.",
  });
}
