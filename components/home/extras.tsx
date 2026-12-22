import { Marquee } from "@/components/motion/marquee";
import { Container } from "@/components/ui/container";
import { PhotoSlot } from "@/components/ui/photo-slot";

// Optional home sections, switched on in site.home.extras

const chapters = [
  { num: "I", title: "The Menu", href: "#menu" },
  { num: "II", title: "The Characters", href: "#characters" },
  { num: "III", title: "Letters to Fable", href: "#letters" },
  { num: "IV", title: "Finding Fable", href: "#visit" },
];

// A strip of the home page's chapters, right under the door
export function ContentsStrip() {
  return (
    <nav aria-label="Contents" className="border-foreground border-b">
      <Container className="flex flex-wrap">
        <p className="flex items-center py-6 pr-8 text-xs font-semibold tracking-[0.24em] uppercase">
          Contents
        </p>
        {chapters.map(({ num, title, href }) => (
          <a
            key={href}
            href={href}
            className="border-border flex flex-[1_1_170px] items-baseline gap-3 border-l px-5 py-4 hover:opacity-75"
          >
            <span className="font-editorial text-accent text-3xl leading-none">
              {num}
            </span>
            <span className="text-sm font-medium">{title}</span>
          </a>
        ))}
      </Container>
    </nav>
  );
}

const words = [
  { text: "Cut", className: "uppercase" },
  { text: "Color", className: "italic" },
  { text: "Curls", className: "uppercase" },
  { text: "no fuss", className: "italic" },
  {
    text: "Everyone",
    className:
      "uppercase text-transparent [-webkit-text-stroke:1px_var(--foreground)]",
  },
];

export function WordMarquee() {
  return (
    <div aria-hidden className="border-border border-b py-10">
      <Marquee duration={50}>
        {words.map(({ text, className }) => (
          <span
            key={text}
            className="font-editorial flex items-center gap-14 pr-14 text-8xl leading-none whitespace-nowrap"
          >
            <span className={className}>{text}</span>
            <span className="text-accent text-4xl">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

// Full-width salon photo with "Everyone is welcome here"; worth turning on once there's a real photo
export function EveryoneBand() {
  return (
    <section
      aria-label="Everyone is welcome here"
      className="relative flex h-160 items-center justify-center overflow-hidden"
    >
      <PhotoSlot
        label="Wide photo of the salon"
        className="absolute inset-0 items-start justify-end"
      />
      <div aria-hidden className="absolute inset-0 bg-black/45" />
      <div className="relative px-4 text-center text-[#f4f3ec]">
        <p className="font-editorial text-8xl leading-[0.85] tracking-tight text-transparent uppercase [-webkit-text-stroke:1.5px_#f4f3ec] sm:text-[180px]">
          Everyone
        </p>
        <p className="font-editorial text-4xl leading-tight italic sm:text-6xl">
          is welcome here.
        </p>
      </div>
    </section>
  );
}
