import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Gallery of work by Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "Gallery", title: "Recent work from the team" });
}
