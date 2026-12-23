import type { Metadata } from "next";
import { BookLink } from "@/components/book-link";
import { Epilogue } from "@/components/home/epilogue";
import { WoodFloor } from "@/components/home/waiting-room";
import { MenuBoard } from "@/components/services/menu-board";
import { Container } from "@/components/ui/container";
import { departments, seasonal } from "@/lib/menu";
import { formatPhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & prices",
  description:
    "Haircuts, curls, color, styling and care at Fable Hair Collective in Portsmouth, NH, with prices for every service.",
};

const NUMERALS = ["I", "II", "III", "IV"];

export default function ServicesPage() {
  const { telephone } = site.business;
  const stylists = site.stylists.map(({ name }) => name.split(" ")[0]);

  return (
    <>
      {/* The title on the moss wall, beside the sandwich board on the floor */}
      <section
        aria-labelledby="services-title"
        className="bg-wall text-on-wall relative overflow-hidden"
      >
        <div
          aria-hidden
          className="border-trim/40 absolute inset-x-6 top-6 bottom-13 hidden border sm:block"
        />
        {/* A two-column grid: the title runs across the top on phones, with the note and the board
            side by side underneath; from tablet width the board stands beside everything */}
        <Container className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-6 gap-y-5 pt-16 pb-10 sm:gap-x-12 sm:px-12 sm:pt-20 [@media(max-height:500px)]:pt-8">
          <div className="col-span-2 flex max-w-2xl flex-col gap-4 sm:col-span-1">
            <p className="text-wall-muted text-xs font-semibold tracking-[0.24em] uppercase">
              Services &amp; prices
            </p>
            <h1
              id="services-title"
              className="font-editorial text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl [@media(max-height:500px)]:text-4xl"
            >
              The full <span className="italic">menu.</span>
            </h1>
            <p className="text-wall-muted max-w-xl text-lg leading-relaxed">
              Every visit starts with a conversation about your hair, your
              routine and the story you want it to tell.
            </p>
          </div>
          <p className="font-hand col-start-1 -rotate-2 self-center pb-6 text-2xl sm:self-start sm:pb-16 sm:text-3xl [@media(max-height:500px)]:pb-6">
            not sure? consultations are free
          </p>
          <MenuBoard className="col-start-2 row-start-2 aspect-180/250 h-40 sm:row-span-2 sm:row-start-1 sm:h-64 lg:h-72 [@media(max-height:500px)]:h-44" />
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-10">
          <WoodFloor />
        </div>
      </section>

      <Container className="flex flex-col gap-16 py-16 sm:gap-24 sm:py-24">
        {/* This season's specials, as a card pinned to the page */}
        {seasonal.services.length > 0 && (
          <section
            aria-labelledby="seasonal-title"
            className="bg-surface border-border flex flex-wrap items-center gap-x-12 gap-y-6 border p-7 shadow-[0_14px_36px_rgba(0,0,0,0.08)] sm:rotate-[-0.6deg] sm:p-8"
          >
            <div className="flex flex-col gap-1.5">
              <p className="text-accent text-xs font-semibold tracking-[0.24em] uppercase">
                This season
              </p>
              <h2
                id="seasonal-title"
                className="font-editorial text-4xl italic"
              >
                {seasonal.name}
              </h2>
            </div>
            <ul className="grid flex-[1_1_26rem] gap-x-10 gap-y-2.5 sm:grid-cols-2">
              {seasonal.services.map(([service, price]) => (
                <li key={service} className="flex items-baseline gap-2.5">
                  {service}
                  <span
                    aria-hidden
                    className="border-muted/50 flex-1 -translate-y-1 border-b border-dotted"
                  />
                  <span className="text-accent shrink-0 font-medium tabular-nums">
                    {price}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* The four groups, each with its services and prices */}
        <div className="grid gap-14 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {departments.map(({ title, dek, services }, i) => (
            <section
              key={title}
              aria-labelledby={`menu-${i}`}
              className="flex flex-col gap-4"
            >
              <div className="border-foreground flex items-baseline gap-3.5 border-b pb-3">
                <span aria-hidden className="font-editorial text-muted">
                  {NUMERALS[i]}
                </span>
                <h2
                  id={`menu-${i}`}
                  className="font-editorial text-4xl tracking-tight sm:text-5xl"
                >
                  {title}
                </h2>
              </div>
              <p className="text-muted leading-relaxed">{dek}</p>
              <ul>
                {services.map(([service, price]) => (
                  <li
                    key={service}
                    className="border-border flex items-baseline justify-between gap-6 border-b py-3 text-lg"
                  >
                    {service}
                    <span className="text-accent shrink-0 font-medium tabular-nums">
                      {price}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="text-muted -mt-6 text-sm sm:-mt-12">
          Where a price says &ldquo;from&rdquo;, it depends on your hair and
          your stylist.
        </p>

        {/* For anyone who doesn't know where to start */}
        <section
          aria-labelledby="consult-title"
          className="bg-surface border-border flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border p-7 sm:p-10"
        >
          <div className="flex max-w-xl flex-col gap-2">
            <h2
              id="consult-title"
              className="font-editorial text-3xl sm:text-4xl"
            >
              Not sure what to book?
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Haircut and color consultations are free. Book one and talk it
              through with {stylists.join(" or ")}
              {telephone && (
                <>
                  , or call us at{" "}
                  <a
                    href={`tel:${telephone}`}
                    className="text-accent underline underline-offset-4 hover:opacity-80"
                  >
                    {formatPhone(telephone)}
                  </a>
                </>
              )}
              .
            </p>
          </div>
          <BookLink className="bg-accent text-accent-contrast inline-flex min-h-12 items-center px-7 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-90">
            Book online
          </BookLink>
        </section>
      </Container>

      <Epilogue />
    </>
  );
}
