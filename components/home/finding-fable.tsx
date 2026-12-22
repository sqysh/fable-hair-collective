import { ChapterHeading } from "@/components/home/chapter-heading";
import { TownMap } from "@/components/home/town-map";
import { OpenStatus } from "@/components/open-status";
import { Container } from "@/components/ui/container";
import { hoursSummary } from "@/lib/hours";
import { formatPhone, site } from "@/lib/site";

// Where to find the salon: hours and address beside an illustrated map of downtown Portsmouth
export function FindingFable() {
  const { address, telephone, hours } = site.business;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    [site.name, address?.street, address?.city, address?.region]
      .filter(Boolean)
      .join(", "),
  )}`;

  return (
    <section
      aria-labelledby="visit-title"
      id="visit"
      className="border-border border-t py-24 sm:py-36"
    >
      <Container className="flex flex-col gap-12 lg:gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <ChapterHeading
            id="visit-title"
            chapter="Chapter IV"
            title={
              <>
                Finding <span className="italic">Fable</span>
              </>
            }
          />
          <p className="text-muted max-w-sm text-lg">
            Downtown Portsmouth, on Pleasant Street. Walk-ins welcome, and
            there&apos;s always something to drink while you wait.
          </p>
        </div>

        {/* The map across the full width, with the details on its key card */}
        <TownMap directionsUrl={directionsUrl}>
          <div className="flex flex-col gap-5">
            <p className="font-editorial text-3xl italic">Finding us</p>
            {hours.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <OpenStatus className="font-medium text-[#3f4a1f]" />
                <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1">
                  <dt className="pt-1 text-xs font-semibold tracking-[0.24em] text-[#565d33] uppercase">
                    Hours
                  </dt>
                  <dd>
                    {hoursSummary(hours).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </dl>
              </div>
            )}
            <address className="flex flex-col gap-0.5 text-lg not-italic">
              {address && (
                <>
                  <span>{address.street}</span>
                  <span>
                    {address.city}, {address.region} {address.postalCode}
                  </span>
                </>
              )}
              {telephone && (
                <a href={`tel:${telephone}`} className="hover:opacity-70">
                  {formatPhone(telephone)}
                </a>
              )}
            </address>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-[#565d33] px-6 text-xs font-semibold tracking-[0.24em] text-[#f4f3ec] uppercase hover:opacity-90"
            >
              Get directions
            </a>
          </div>
        </TownMap>
      </Container>
    </section>
  );
}
