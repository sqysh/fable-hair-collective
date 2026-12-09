import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Products",
  description: "The hair care and styling products we use and sell at Fable Hair Collective.",
};

export default function ProductsPage() {
  return <PageHeader title="Products" intro="The products we use in the salon, available to take home." />;
}
