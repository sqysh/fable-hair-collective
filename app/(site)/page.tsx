import Link from "next/link";
import { PiArrowRight } from "react-icons/pi";
import { BookLink } from "@/components/book-link";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-6 py-20 sm:py-28">
      <h1 className="max-w-3xl font-display text-5xl leading-[1.05] tracking-wide uppercase sm:text-7xl">{site.name}</h1>
      <p className="max-w-xl text-lg text-muted">{site.description}</p>
      <div className="flex flex-wrap gap-3">
        <BookLink className="rounded-md bg-accent px-5 py-3 font-medium text-accent-contrast hover:opacity-90" />
        <Link href="/services" className="rounded-md border border-border px-5 py-3 font-medium hover:bg-surface">
          <LinkBody endIcon={<PiArrowRight />}>View services</LinkBody>
        </Link>
      </div>
    </Container>
  );
}
