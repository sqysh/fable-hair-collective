import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "About Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "About",
    title: "Where every story",
    accent: "is celebrated.",
  });
}
