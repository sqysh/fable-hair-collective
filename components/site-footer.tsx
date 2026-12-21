import { cacheLife } from "next/cache";
import Link from "next/link";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter() {
  const { address, telephone, instagram } = site.business;

  return (
    <footer className="border-border mt-auto border-t">
      {(address || telephone || instagram) && (
        <Container className="flex flex-wrap gap-x-12 gap-y-4 pt-10 text-sm">
          {address && (
            <address className="not-italic">
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </address>
          )}
          <div className="flex flex-col gap-1">
            {telephone && (
              <a href={`tel:${telephone}`} className="hover:text-accent">
                {formatPhone(telephone)}
              </a>
            )}
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Instagram
              </a>
            )}
          </div>
        </Container>
      )}
      <Container className="text-muted flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <p>
          © <CurrentYear /> {site.name}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-foreground">
                  <LinkBody>{label}</LinkBody>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                <LinkBody>Privacy</LinkBody>
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}

// "+1-603-205-9407" → "(603) 205-9407"
function formatPhone(telephone: string) {
  const digits = telephone.replace(/\D/g, "").slice(-10);
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
