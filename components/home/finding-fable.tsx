import { ChapterHeading } from "@/components/home/chapter-heading";
import { OpenStatus } from "@/components/open-status";
import { Container } from "@/components/ui/container";
import { hoursSummary } from "@/lib/hours";
import { formatPhone, site } from "@/lib/site";

// Where to find the salon, with the address written on a postcard
export function FindingFable() {
  const { address, telephone, hours } = site.business;

  return (
    <section
      aria-labelledby="visit-title"
      id="visit"
      className="border-border border-t py-24 sm:py-36"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="flex flex-col gap-6">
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
          {hours.length > 0 && (
            <div className="flex flex-col gap-2">
              <OpenStatus className="text-accent font-medium" />
              <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1">
                <dt className="text-accent pt-1 text-xs font-semibold tracking-[0.24em] uppercase">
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
        </div>

        <div className="flex -rotate-1 flex-wrap bg-[#fbfaf5] text-[#1b1c16] shadow-[0_1px_2px_rgba(0,0,0,.12),0_14px_36px_rgba(0,0,0,.1)]">
          <div className="flex flex-[1_1_220px] flex-col justify-between gap-6 border-[#d6d8cc] p-8 sm:border-r">
            <p className="font-hand text-3xl leading-tight">
              Can&apos;t wait to hear your story.
            </p>
            <p className="font-hand text-3xl">— everyone at {site.shortName}</p>
          </div>
          <div className="flex flex-[1_1_240px] flex-col gap-3 px-8 pt-6 pb-8">
            <div
              aria-hidden
              className="flex h-24 w-20 items-center justify-center self-end border-2 border-dashed border-[#9b9d90]"
            >
              <span className="font-editorial text-4xl text-[#565d33] italic">
                F
              </span>
            </div>
            <address className="flex flex-col text-lg not-italic">
              <span className="border-b border-[#d6d8cc] py-2">
                {site.name}
              </span>
              {address && (
                <>
                  <span className="border-b border-[#d6d8cc] py-2">
                    {address.street}
                  </span>
                  <span className="border-b border-[#d6d8cc] py-2">
                    {address.city}, {address.region} {address.postalCode}
                  </span>
                </>
              )}
              {telephone && (
                <a
                  href={`tel:${telephone}`}
                  className="border-b border-[#d6d8cc] py-2 hover:opacity-70"
                >
                  {formatPhone(telephone)}
                </a>
              )}
            </address>
          </div>
        </div>
      </Container>
    </section>
  );
}
