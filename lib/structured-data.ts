import { openingHoursSpecification } from "@/lib/hours";
import { site } from "@/lib/site";

// schema.org HairSalon for Google's local results. Only confirmed details are included.
export function hairSalonJsonLd() {
  const { telephone, email, address, instagram, hours } = site.business;

  const data = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/logo.png`,
    ...(telephone && { telephone }),
    ...(email && { email }),
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.city,
        addressRegion: address.region,
        postalCode: address.postalCode,
        addressCountry: address.country,
      },
    }),
    ...(hours.length > 0 && {
      openingHoursSpecification: openingHoursSpecification(hours),
    }),
    ...(instagram && { sameAs: [instagram] }),
  };

  // Escape "<" so the JSON can't close the <script> tag early
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
