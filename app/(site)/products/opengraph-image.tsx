import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Products at Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "Products", title: "Take the salon home" });
}
