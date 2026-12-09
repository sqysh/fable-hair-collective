import Link from "next/link";
import { LinkBody } from "@/components/link-body";
import { site } from "@/lib/site";

// Goes to the external booking platform once NEXT_PUBLIC_BOOKING_URL is set
export function BookLink({ className, children = "Book now" }: { className?: string; children?: React.ReactNode }) {
  if (!site.bookingUrl) {
    return (
      <Link href="/contact" className={className}>
        <LinkBody>{children}</LinkBody>
      </Link>
    );
  }

  return (
    <a href={site.bookingUrl} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
