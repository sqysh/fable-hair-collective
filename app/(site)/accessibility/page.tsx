import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { formatPhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `How ${site.name} makes this website usable for everyone, and how to tell us about a problem.`,
};

const reviewedDate = "December 22, 2026";

export default function AccessibilityPage() {
  const { telephone, address } = site.business;

  return (
    <>
      <PageHeader
        title="Accessibility"
        intro={`Last reviewed ${reviewedDate}`}
      />
      <Container className="py-12 sm:py-16">
        <div className="text-muted [&_a]:text-foreground flex max-w-2xl flex-col gap-10 [&_a]:underline [&_a]:underline-offset-4">
          <p>
            {site.name} is a salon for everyone, and we want this website to be
            the same. We aim for it to meet the Web Content Accessibility
            Guidelines (WCAG) 2.2 at level AA.
          </p>

          <Section title="What we do">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                Everything on the site works with a keyboard alone, and a
                &ldquo;Skip to content&rdquo; link at the top of each page jumps
                past the menu.
              </li>
              <li>
                Pages are built to read clearly with screen readers like
                VoiceOver and NVDA, with labeled links, buttons and headings.
              </li>
              <li>
                Text has strong contrast against its background, and the site
                works when zoomed in to 200% or on narrow phone screens.
              </li>
              <li>
                The site follows your device&rsquo;s &ldquo;reduce motion&rdquo;
                setting. You can also stop everything that moves on its own with
                the &ldquo;Pause animations&rdquo; button at the bottom of every
                page.
              </li>
              <li>
                The illustrated storefront and its little surprises, like the
                hydrant and the back room, are decoration. Everything you need,
                from our services to booking and directions, is also available
                as plain links and text.
              </li>
            </ul>
          </Section>

          <Section title="Booking">
            <p>
              Appointments are booked through GlossGenius, a separate service
              with its own accessibility. If you have any trouble booking
              online, call us and we&rsquo;ll book you in.
            </p>
          </Section>

          <Section title="Tell us about a problem">
            <p>
              If anything on this site is hard to use, or you need information
              in a different format, please let us know and we&rsquo;ll fix it
              or help another way.
            </p>
            {(telephone || address) && (
              <p>
                {telephone && (
                  <>
                    Call us at{" "}
                    <a href={`tel:${telephone}`}>{formatPhone(telephone)}</a>
                    {address ? ", or " : "."}
                  </>
                )}
                {address && (
                  <>
                    visit us at {address.street}, {address.city},{" "}
                    {address.region}.
                  </>
                )}
              </p>
            )}
          </Section>
        </div>
      </Container>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-foreground text-xl tracking-wide uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
