import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Services & prices",
  description: "Cuts, color, styling and treatments at Fable Hair Collective, with prices and how long each takes.",
};

export default function ServicesPage() {
  return <PageHeader title="Services & prices" intro="Cuts, color, styling and treatments." />;
}
