import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Run the Salon, a tiny salon sim from Fable Hair Collective";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "Coming soon", title: "Run the Salon" });
}
