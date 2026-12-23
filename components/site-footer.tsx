import { cacheLife } from "next/cache";
import Link from "next/link";
import { FooterRoom } from "@/components/footer-room/footer-room";
import { LinkBody } from "@/components/link-body";
import { Logo } from "@/components/logo";
import { MotionToggle } from "@/components/motion-toggle";
import { Container } from "@/components/ui/container";
import { formatPhone, site } from "@/lib/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter() {
  const { address, telephone, instagram } = site.business;

  return (
    // The footer is the salon's wash room: the room along the top, and its dark wood floor
    // carrying on down underneath the details and links
    <footer className="mt-auto">
      {/* Cropped to a fixed height on narrower screens; from laptop width up it keeps the
          drawing's own proportions so nothing is cut off */}
      <FooterRoom className="h-48 w-full sm:h-60 lg:aspect-16/3 lg:h-auto" />
      <div className="bg-[repeating-linear-gradient(to_bottom,#4a3527_0,#4a3527_17px,#3a291e_17px,#3a291e_18px)] text-[#efe8d6]">
        {(address || telephone || instagram) && (
          <Container className="flex flex-wrap items-center gap-x-12 gap-y-4 pt-10 text-sm">
            <Logo label={site.name} className="h-20 text-[#efe8d6]" />
            {address && (
              <address className="not-italic">
                {address.street}
                <br />
                {address.city}, {address.region} {address.postalCode}
              </address>
            )}
            <div className="flex flex-col gap-1">
              {telephone && (
                <a href={`tel:${telephone}`} className="hover:text-[#e0b452]">
                  {formatPhone(telephone)}
                </a>
              )}
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e0b452]"
                >
                  Instagram
                </a>
              )}
            </div>
          </Container>
        )}
        <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[#cdbfa8]">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {site.nav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-[#efe8d6]">
                    <LinkBody>{label}</LinkBody>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy" className="hover:text-[#efe8d6]">
                  <LinkBody>Privacy</LinkBody>
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-[#efe8d6]">
                  <LinkBody>Accessibility</LinkBody>
                </Link>
              </li>
              <li>
                <MotionToggle className="hover:text-[#efe8d6]" />
              </li>
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
