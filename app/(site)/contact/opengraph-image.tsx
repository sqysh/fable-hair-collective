import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Contact Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "Contact", title: "Questions? Send us a message" });
}
