import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
};

const effectiveDate = "December 22, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" intro={`Effective ${effectiveDate}`} />
      <Container className="py-12 sm:py-16">
        <div className="flex max-w-2xl flex-col gap-10 text-muted [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
          <p>
            This policy explains what information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through
            this website, how we use it, and the choices you have.
          </p>

          <Section title="Information we collect">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong className="text-foreground">Messages you send us.</strong> If you contact us through the site,
                we keep your name, email address, phone number (if you give it) and your message so we can reply.
              </li>
              <li>
                <strong className="text-foreground">Account sign-in.</strong> If you sign in with Google or with an
                email link, we store your name, email address and profile photo to keep you signed in.
              </li>
              <li>
                <strong className="text-foreground">Usage data.</strong> We use Google Tag Manager and Google&rsquo;s
                analytics tools to understand how visitors use the site. They may set cookies and collect information
                such as pages viewed, device and browser type, and approximate location. We also use Vercel Web
                Analytics, which counts page views without cookies and without identifying you.
              </li>
            </ul>
          </Section>

          <Section title="Booking appointments">
            <p>
              Appointments are booked through a third-party booking service. Information you enter there is handled
              under that service&rsquo;s own privacy policy.
            </p>
          </Section>

          <Section title="Google reviews">
            <p>
              We show reviews that customers have publicly posted about the salon on Google, including the
              reviewer&rsquo;s name and profile photo as they appear on Google. To have a review removed or changed,
              edit or delete it on Google and the site will update.
            </p>
          </Section>

          <Section title="Google user data">
            <p>
              When a salon account is connected to Google, we use that access only to read and respond to the
              salon&rsquo;s own Google Business Profile reviews. Access tokens are stored securely and never shared
              or sold. Our use of information received from Google APIs adheres to the{" "}
              <a href="https://developers.google.com/terms/api-services-user-data-policy">
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </Section>

          <Section title="How we use and share information">
            <p>
              We use your information to answer your questions, run and improve the site, and keep it secure. We
              don&rsquo;t sell your personal information. We share it only with the service providers that help us
              run the site (hosting, database, email delivery and analytics), and only as needed for them to do that
              work, or when the law requires it.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can block or delete cookies in your browser settings. You can ask us to see, correct or delete the
              information we hold about you, and we&rsquo;ll keep it only as long as we need it for the purposes
              above.
            </p>
          </Section>

          <Section title="Children">
            <p>This site isn&rsquo;t directed at children under 13, and we don&rsquo;t knowingly collect their information.</p>
          </Section>

          <Section title="Changes and questions">
            <p>
              If we change this policy, we&rsquo;ll update the date at the top of this page. Questions or requests?{" "}
              <Link href="/contact">Get in touch</Link>.
            </p>
          </Section>
        </div>
      </Container>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-xl tracking-wide text-foreground uppercase">{title}</h2>
      {children}
    </section>
  );
}
