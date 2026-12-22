import Image from "next/image";
import Link from "next/link";
import { ChapterHeading } from "@/components/home/chapter-heading";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { site } from "@/lib/site";

export function CharactersChapter() {
  return (
    <section
      aria-labelledby="characters-title"
      id="characters"
      className="border-border border-t py-24 sm:py-36"
    >
      <Container className="flex flex-col gap-16">
        <ChapterHeading
          id="characters-title"
          chapter="Chapter II"
          title={
            <>
              The <span className="italic">Characters</span>
            </>
          }
          intro="The people behind every chair at Fable."
        />
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {site.stylists.map(({ name, portrait }) => (
            <li key={name} className="flex flex-col gap-4">
              {portrait ? (
                <div className="relative aspect-3/4 w-full overflow-hidden rounded-t-full">
                  <Image
                    src={portrait}
                    alt={`Portrait of ${name}`}
                    fill
                    // Their real width in the grid inside the page container, so phones get a smaller file
                    sizes="(min-width: 1152px) 347px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc((100vw - 80px) / 2), calc(100vw - 32px)"
                    className="object-cover"
                  />
                </div>
              ) : (
                <PhotoSlot
                  label={`Portrait of ${name}`}
                  className="aspect-3/4 w-full rounded-t-full"
                />
              )}
              <p className="font-editorial text-3xl leading-tight">{name}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/stylists"
          className="text-accent border-accent self-start border-b py-2 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-80"
        >
          <LinkBody>Meet the stylists</LinkBody>
        </Link>
      </Container>
    </section>
  );
}
