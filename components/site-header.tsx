import Link from "next/link";
import { BookLink } from "@/components/book-link";
import { LinkBody } from "@/components/link-body";
import { MobileNav } from "@/components/mobile-nav";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-border relative border-b">
      <Container className="flex items-center gap-x-4 py-4 md:gap-x-8">
        <Link href="/" className="mr-auto flex flex-col leading-none">
          <span className="text-2xl font-medium tracking-tight">
            {site.shortName}
          </span>
          <span className="text-muted mt-1 text-[10px] font-medium tracking-[0.22em] uppercase">
            Hair Collective
          </span>
        </Link>

        {/* Inline on wider screens; phones get the Menu button instead */}
        <nav aria-label="Main" className="hidden md:block">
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
        <MobileNav className="md:hidden" />
      </Container>
    </header>
  );
}
