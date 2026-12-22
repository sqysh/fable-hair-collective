import { BookLink } from "@/components/book-link";
import { ChapterHeading } from "@/components/home/chapter-heading";
import { Container } from "@/components/ui/container";

// The salon's GlossGenius services and prices (checked 2026-12-21), with each stylist's copy of
// the same service merged and the time-based variants grouped. Where the stylists charge
// differently, or the price depends on your hair, it's the lowest, as "from"
const departments = [
  {
    title: "The Cut",
    dek: "For every length and every texture, finished the way you'll actually wear it.",
    services: [
      ["New Client Haircut", "from $126"],
      ["Haircut with Blowdry", "from $101"],
      ["Haircut, no Blowdry", "from $75"],
      ["30-Minute Cut", "$50"],
      ["Bang Trim & Neck Clean-up", "from $25"],
    ],
  },
  {
    title: "Curls",
    dek: "Wavy, curly and coily hair, cut and cared for as it is, with a routine to take home.",
    services: [
      ["Curly Transformation Cut + Style", "$130"],
      ["Curly Maintenance Cut + Style", "$90"],
    ],
  },
  {
    title: "Color",
    dek: "From a soft gloss to a full highlight, planned around your skin tone and your routine.",
    services: [
      ["Lived-in Color", "from $295"],
      ["Full Highlight, Cut + Gloss", "from $345"],
      ["Partial Foil", "from $245"],
      ["Mini Highlight", "from $195"],
      ["All-Over Color", "from $185"],
      ["Root Color & Grey Coverage", "from $95"],
      ["Shine Gloss", "from $150"],
      ["Color All-Inclusive, booked by time", "from $144"],
      ["Creative & Corrective Color", "from $395"],
    ],
  },
  {
    title: "Styling & Care",
    dek: "Blowouts, smoothing and treatments to keep your hair at its best between visits.",
    services: [
      ["Wash & Blowdry", "from $76"],
      ["Blowdry with Iron Work", "$105"],
      ["Smoothing Treatment", "$350"],
      ["Deep Conditioning, Repair or Scalp Detox add-on", "$25"],
    ],
  },
];

// This season's specials on the booking page; set to an empty list when they come down
const seasonal = {
  name: "Winter menu",
  services: [
    ["Mulled Wine", "from $345"],
    ["Teddy Bear Bronde", "from $345"],
    ["Limitless Copper", "from $345"],
    ["Beat the Winter Blues", "$100"],
  ],
};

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
