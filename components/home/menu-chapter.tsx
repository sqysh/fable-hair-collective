import { BookLink } from "@/components/book-link";
import { ChapterHeading } from "@/components/home/chapter-heading";
import { Container } from "@/components/ui/container";
import { departments, seasonal } from "@/lib/menu";

export function MenuChapter() {
  return (
    <section aria-labelledby="menu-title" id="menu" className="py-24 sm:py-36">
      <Container className="flex flex-col gap-16">
        <ChapterHeading
          id="menu-title"
          chapter="Chapter I"
          title={
            <>
              The <span className="italic">Menu</span>
            </>
          }
          intro="Every visit starts with a conversation about you: your hair, your routine and the story you want it to tell."
        />
        <div className="grid gap-14 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {departments.map(({ title, dek, services }) => (
            <article
              key={title}
              className="border-foreground flex flex-col gap-4 border-t pt-6"
            >
              <h3 className="font-editorial text-5xl leading-none uppercase">
                {title}
              </h3>
              <p className="font-editorial text-xl leading-snug italic">
                {dek}
              </p>
              {services.length > 0 && (
                <ul className="mt-1">
                  {services.map(([service, price]) => (
                    <li
                      key={service}
                      className="border-border flex items-baseline justify-between gap-6 border-b py-2.5"
                    >
                      {service}
                      <span className="text-muted shrink-0 tabular-nums">
                        {price}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        <div className="text-muted flex flex-col gap-2 text-lg">
          {seasonal.services.length > 0 && (
            <p>
              <span className="text-foreground font-editorial text-xl italic">
                {seasonal.name}:
              </span>{" "}
              {seasonal.services
                .map(([service, price]) => `${service} ${price}`)
                .join(" · ")}
            </p>
          )}
          <p>
            Not sure where to start? Haircut and color consultations are free.
          </p>
        </div>
        <BookLink className="text-accent border-accent self-start border-b py-2 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-80">
          Book online
        </BookLink>
      </Container>
    </section>
  );
}
