import type { ImageProps } from "next/image";
import type { ReactNode } from "react";
import { ParallaxImage } from "@/components/motion/parallax";

type ParallaxBandProps = {
  src: ImageProps["src"];
  alt: string;
  title: ReactNode;
  subtitle?: ReactNode;
  // Band height, e.g. "h-[70vh] min-h-105"
  className?: string;
  offset?: number;
  priority?: boolean;
};

// Full-width photo band that scrolls slower than the page, with a centered heading over it
export function ParallaxBand({
  src,
  alt,
  title,
  subtitle,
  className = "h-[70vh] min-h-105",
  offset = 90,
  priority,
}: ParallaxBandProps) {
  return (
    <section
      className={`relative isolate flex items-center justify-center overflow-hidden text-center text-white ${className}`}
    >
      <div className="absolute inset-0 -z-10">
        <ParallaxImage
          src={src}
          alt={alt}
          offset={offset}
          priority={priority}
          className="h-full w-full"
        />
      </div>
      {/* Keeps white text readable over any photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
      <div className="flex max-w-3xl flex-col items-center gap-4 px-4">
        <h2 className="font-display text-4xl leading-tight tracking-wide uppercase sm:text-6xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs font-medium tracking-[0.3em] text-white/80 uppercase">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
