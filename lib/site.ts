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
    // From the salon's Google Business Profile. Days: 0 = Sunday; times are local (America/New_York), 24h
    hours: [{ days: [2, 3, 4, 5, 6], opens: "10:00", closes: "18:00" }] as {
      days: number[];
      opens: string;
      closes: string;
    }[],
  },
  // From the salon's Instagram; to be confirmed with the salon, then moved to the Stylist table.
  // Photos are in /public/stylists, cropped from their own Instagram photos for now: `photo` is
  // square, for the mirrors; `portrait` is 3:4, for the arched frames in the Characters section
  stylists: [
    {
      name: "Kristin Beaton",
      photo: "/stylists/kristin.jpg",
      portrait: "/stylists/kristin-portrait.jpg",
      instagram: "kristin.fablehair",
    },
    {
      name: "Jenica Hale",
      photo: "/stylists/jenica.jpg",
      portrait: "/stylists/jenica-portrait.jpg",
      instagram: "jenica.fablehair",
    },
  ] as {
    name: string;
    photo?: string;
    portrait?: string;
    // Their work account's handle, without the @
    instagram?: string;
  }[],
  home: {
    // A short, silent loop of the salon for the room behind the front door (a file in /public)
    salonVideo: undefined as string | undefined,
    // Extra home sections, built but off until there's content to earn them
    extras: { contents: false, marquee: false, everyoneBand: false },
  },
};

// "+1-603-205-9407" → "(603) 205-9407"
export function formatPhone(telephone: string) {
  const digits = telephone.replace(/\D/g, "").slice(-10);
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
