"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PiListBold, PiXBold } from "react-icons/pi";
import { FigTree } from "@/components/home/storefront";
import { StylistMirror } from "@/components/home/stylist-mirror";
import { WoodFloor } from "@/components/home/waiting-room";
import { LinkBody } from "@/components/link-body";
import { OpenStatus } from "@/components/open-status";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

// The site nav on phones: the Menu button opens a full-screen moss-green room. It grows out of
// the button as a circle, the links rise in one after another, the wood floor slides up with
// the stylists' mirrors and chairs on it (tap one to book), and a fiddle-leaf fig grows up from
// its pot in the corner with a little rustle; closing plays it all back into the button.
// Picking a link, pressing Escape or tapping ✕ closes it.
export function MobileNav({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  // Where the circle grows from: the middle of the Menu button
  const [origin, setOrigin] = useState("calc(100% - 2rem) 2.5rem");
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function toggle(next: boolean) {
    const box = menuButton.current?.getBoundingClientRect();
    if (box) {
      setOrigin(
        `${Math.round(box.left + box.width / 2)}px ${Math.round(box.top + box.height / 2)}px`,
      );
    }
    setOpen(next);
  }

  // While open: Escape closes, the page behind can't scroll, and focus starts on ✕.
  // Closing hands focus back to the Menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const page = document.documentElement;
    const overflow = page.style.overflow;
    page.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeButton.current?.focus();
    const button = menuButton.current;
    return () => {
      page.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <div className={className}>
      <button
        ref={menuButton}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => toggle(true)}
        className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-md hover:opacity-80"
      >
        <span className="sr-only">Menu</span>
        <PiListBold aria-hidden className="size-6" />
      </button>

      <div
        id="mobile-nav"
        inert={!open}
        style={{
          clipPath: open
            ? `circle(150% at ${origin})`
            : `circle(0px at ${origin})`,
        }}
        className={`bg-wall text-on-wall fixed inset-0 z-50 flex flex-col overflow-hidden transition-[clip-path,visibility] ease-[cubic-bezier(0.7,0,0.3,1)] motion-reduce:transition-none ${
          open
            ? "visible duration-700"
            : "invisible delay-[150ms,650ms] duration-500"
        }`}
      >
        {/* The salon's wood floor slides up for the stylists' chairs to stand on */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 transition-[translate] ease-out motion-reduce:transition-none ${
            open
              ? "translate-y-0 delay-200 duration-500"
              : "translate-y-full duration-300"
          }`}
        >
          <WoodFloor />
        </div>
        {/* The fig in the corner, growing up from its pot */}
        <div
          aria-hidden
          className={`pointer-events-none absolute right-[-6%] bottom-12 h-[48%] w-[46%] origin-bottom transition-[scale,opacity] ease-out motion-reduce:transition-none [@media(max-height:560px)]:hidden ${
            open
              ? "scale-y-100 opacity-100 delay-300 duration-700"
              : "scale-y-0 opacity-0 duration-300"
          }`}
        >
          <div
            className={`h-full w-full origin-bottom ${open ? "motion-safe:animate-rustle [animation-delay:1s]" : ""}`}
          >
            <FigTree className="h-full w-full" />
          </div>
        </div>

        <Container className="relative flex items-center py-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="mr-auto flex flex-col leading-none"
          >
            <span className="text-2xl font-medium tracking-tight">
              {site.shortName}
            </span>
            <span className="text-wall-muted mt-1 text-[10px] font-medium tracking-[0.22em] uppercase">
              Hair Collective
            </span>
          </Link>
          <button
            ref={closeButton}
            type="button"
            onClick={() => setOpen(false)}
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-md hover:opacity-80"
          >
            <span className="sr-only">Close menu</span>
            <PiXBold aria-hidden className="size-6" />
          </button>
        </Container>

        <Container className="relative flex flex-1 flex-col justify-between pt-2 pb-12">
          <div className="flex flex-col gap-4">
            <nav aria-label="Main">
              {/* Two columns on very short screens, like a phone on its side, so the links clear the floor */}
              <ul className="flex flex-col [@media(max-height:420px)]:grid [@media(max-height:420px)]:w-fit [@media(max-height:420px)]:grid-cols-[auto_auto] [@media(max-height:420px)]:gap-x-8">
                {site.nav.map(({ href, label }, i) => (
                  <li
                    key={href}
                    style={{
                      transitionDelay: open ? `${250 + i * 60}ms` : "0ms",
                    }}
                    className={`transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
                      open
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className="font-editorial inline-flex min-h-12 items-center text-5xl leading-[1.15] hover:italic [@media(max-height:560px)]:min-h-9! [@media(max-height:560px)]:text-3xl! [@media(max-height:700px)]:min-h-10 [@media(max-height:700px)]:text-4xl"
                    >
                      <LinkBody>{label}</LinkBody>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <OpenStatus
              className={`text-on-wall text-sm font-medium transition-opacity duration-500 motion-reduce:transition-none ${
                open ? "opacity-100 delay-700" : "opacity-0"
              }`}
            />
          </div>

          {/* Book a chair: Kristin's and Jenica's stations, standing on the floor. On short
              landscape screens they move over to the right, beside the links, and the fig steps out */}
          <div
            onClick={() => setOpen(false)}
            className={`flex origin-bottom-left flex-col items-start gap-1 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none [@media(max-height:560px)]:absolute [@media(max-height:560px)]:right-6 [@media(max-height:560px)]:bottom-12 [@media(max-height:700px)]:scale-85 ${
              open
                ? "translate-y-0 opacity-100 delay-500"
                : "translate-y-6 opacity-0"
            }`}
          >
            <p aria-hidden className="font-hand text-2xl">
              pick a chair ↓
            </p>
            <ul className="flex gap-4">
              {site.stylists.map((stylist, i) => (
                <li key={stylist.name}>
                  <StylistMirror stylist={stylist} shelf={i} small />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </div>
  );
}
