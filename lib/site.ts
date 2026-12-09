import type { Route } from "next";

const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Fable Hair Collective",
  shortName: "Fable",
  description:
    "Fable Hair Collective is a hair salon offering cuts, color, styling and treatments. Book online or send us a question.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionUrl ? `https://${productionUrl}` : "http://localhost:3000"),
  // External booking platform (Vagaro, Square, Fresha…). Until it's set, "Book" goes to the contact page.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL,
  nav: [
    { href: "/services", label: "Services" },
    { href: "/stylists", label: "Stylists" },
    { href: "/gallery", label: "Gallery" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ] satisfies { href: Route; label: string }[],
  // Filled in once the salon confirms them; only set fields are published in structured data
  business: {
    telephone: undefined as string | undefined,
    email: undefined as string | undefined,
    address: undefined as
      | { street: string; city: string; region: string; postalCode: string; country: string }
      | undefined,
    instagram: undefined as string | undefined,
  },
};
