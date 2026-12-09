import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about a service or booking? Send Fable Hair Collective a message.",
};

export default function ContactPage() {
  return <PageHeader title="Contact" intro="Questions about a service or booking? Send us a message." />;
}
