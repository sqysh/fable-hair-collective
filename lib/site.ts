import type { Route } from "next";

const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Fable Hair Collective",
  shortName: "Fable",
  description:
    "An inclusive hair salon in downtown Portsmouth, NH. Haircuts, color and curls, with no fuss. Book online with Fable Hair Collective.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionUrl ? `https://${productionUrl}` : "http://localhost:3000"),
  // The salon books through GlossGenius; NEXT_PUBLIC_BOOKING_URL can override it
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://fablehc.glossgenius.com",
  nav: [
    { href: "/services", label: "Services" },
    { href: "/stylists", label: "Stylists" },
    { href: "/gallery", label: "Gallery" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ] satisfies { href: Route; label: string }[],
  // From the salon's Google Business Profile and Instagram; only set fields are published in structured data
  business: {
    telephone: "+1-603-205-9407" as string | undefined,
    email: undefined as string | undefined,
    address: {
      street: "92 Pleasant St",
      city: "Portsmouth",
      region: "NH",
      postalCode: "03801",
      country: "US",
    } as
      | {
          street: string;
          city: string;
          region: string;
          postalCode: string;
          country: string;
        }
      | undefined,
    instagram: "https://www.instagram.com/fablehaircollective/" as
      string | undefined,
  },
};
