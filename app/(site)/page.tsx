import Link from "next/link";
import { PiArrowRight } from "react-icons/pi";
import { BookLink } from "@/components/book-link";
import { GoogleReviews } from "@/components/google-reviews";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Container className="flex flex-col gap-6 py-20 sm:py-28">
        <h1 className="font-display max-w-3xl text-5xl leading-[1.05] tracking-wide uppercase sm:text-7xl">
          {site.name}
        </h1>
        <p className="text-muted max-w-xl text-lg">{site.description}</p>
        <div className="flex flex-wrap gap-3">
          <BookLink className="bg-accent text-accent-contrast rounded-md px-5 py-3 font-medium hover:opacity-90" />
          <Link
            href="/services"
            className="border-border hover:bg-surface rounded-md border px-5 py-3 font-medium"
          >
            <LinkBody endIcon={<PiArrowRight />}>View services</LinkBody>
          </Link>
        </div>
      </Container>
      <GoogleReviews />
    </>
  );
}
