import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Cuts, color and styling by the Fable Hair Collective team.",
};

export default function GalleryPage() {
  return <PageHeader title="Gallery" intro="Recent work from the team." />;
}
