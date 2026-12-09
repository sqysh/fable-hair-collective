import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Fable Hair Collective.",
};

export default function AboutPage() {
  return <PageHeader title="About" intro="The story behind the salon." />;
}
