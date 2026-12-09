import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Stylists",
  description: "Meet the stylists at Fable Hair Collective and book directly with the one who suits your hair.",
};

export default function StylistsPage() {
  return <PageHeader title="Stylists" intro="Meet the team and book with the stylist who suits you." />;
}
