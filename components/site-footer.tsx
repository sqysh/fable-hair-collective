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
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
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
