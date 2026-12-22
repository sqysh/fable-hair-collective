import { BookLink } from "@/components/book-link";

// The closing invitation, back on the moss wall
export function Epilogue() {
  return (
    <section aria-labelledby="epilogue-title" className="bg-wall text-on-wall">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 py-32 text-center sm:py-40">
        <p className="text-wall-muted text-xs font-semibold tracking-[0.24em] uppercase">
          Epilogue
        </p>
        <h2
          id="epilogue-title"
          className="font-editorial text-6xl leading-[0.92] tracking-tight sm:text-8xl"
        >
          The next chapter
          <br />
          <span className="italic">stars you.</span>
        </h2>
        <BookLink className="bg-on-wall text-wall mt-3 inline-flex min-h-14 items-center px-8 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-90">
          Book a chair
        </BookLink>
      </div>
    </section>
  );
}
