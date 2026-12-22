import Link from "next/link";
import { BookLink } from "@/components/book-link";
import { LinkBody } from "@/components/link-body";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeSwitch } from "@/components/theme-switch";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-border relative border-b">
      <Container className="flex items-center gap-x-2.5 py-4 min-[400px]:gap-x-4 md:gap-x-5 lg:gap-x-8">
        <Link href="/" className="mr-auto flex flex-col leading-none">
          <span className="text-2xl font-medium tracking-tight">
            {site.shortName}
          </span>
          <span className="text-muted mt-1 text-[10px] font-medium tracking-[0.22em] whitespace-nowrap uppercase">
            Hair Collective
          </span>
        </Link>

        {/* Inline on wider screens; phones get the Menu button instead */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm lg:gap-x-6">
            {site.nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-muted">
                  <LinkBody>{label}</LinkBody>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeSwitch className="min-[400px]:-mx-2" />
        <BookLink className="bg-accent text-accent-contrast rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap hover:opacity-90 min-[400px]:px-4" />
        <MobileNav className="md:hidden" />
      </Container>
    </header>
  );
}
