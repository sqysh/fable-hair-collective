import Link from "next/link";
import { BookLink } from "@/components/book-link";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-border border-b">
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
        <Link href="/" className="mr-auto flex flex-col leading-none">
          <span className="text-2xl font-medium tracking-tight">
            {site.shortName}
          </span>
          <span className="text-muted mt-1 text-[10px] font-medium tracking-[0.22em] uppercase">
            Hair Collective
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="order-last w-full sm:order-0 sm:w-auto"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {site.nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-muted">
                  <LinkBody>{label}</LinkBody>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <BookLink className="bg-accent text-accent-contrast rounded-md px-4 py-2.5 text-sm font-medium hover:opacity-90" />
      </Container>
    </header>
  );
}
