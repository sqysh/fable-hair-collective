import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "About Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "About", title: "The story behind the salon" });
}
