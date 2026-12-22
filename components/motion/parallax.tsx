"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { useLessMotion } from "@/lib/motion";

type ScrollLinkedOptions = {
  // Value when the element's top enters the bottom of the screen
  from: number;
  // Value when its bottom leaves the top
  to: number;
  // Light spring so mouse-wheel steps glide instead of jump
  smooth?: boolean;
};

// A px value that follows an element's journey through the viewport.
export function useScrollLinked<T extends HTMLElement>({
  from,
  to,
  smooth = true,
}: ScrollLinkedOptions) {
  const ref = useRef<T>(null);
  const reduceMotion = useLessMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const target = useTransform(scrollYProgress, [0, 1], [from, to]);

  // Server and first client render both sit at 0 so hydration matches; once mounted,
  // follow the scroll (or stay put with reduced motion)
  const value = useMotionValue(0);
  const smoothed = useSpring(value, { stiffness: 140, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion) {
      value.set(0);
      return;
    }
    value.set(target.get());
    return target.on("change", (next) => value.set(next));
  }, [reduceMotion, target, value]);

  return { ref, value: smooth ? smoothed : value };
}

type ParallaxOptions = {
  // How far (px) the content travels each way while the element crosses the screen
  offset?: number;
  smooth?: boolean;
};

export function useParallax<T extends HTMLElement>({
  offset = 60,
  smooth = true,
}: ParallaxOptions = {}) {
  const { ref, value } = useScrollLinked<T>({
    from: offset,
    to: -offset,
    smooth,
  });
  return { ref, y: value };
}

type ParallaxProps = ParallaxOptions & {
  children: ReactNode;
  className?: string;
};

// Drifts its children against the scroll. A negative offset moves them with it.
export function Parallax({ children, className, ...options }: ParallaxProps) {
  // The outer div is measured, the inner one moves, so the movement never feeds back into the measurement
  const { ref, y } = useParallax<HTMLDivElement>(options);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

type ParallaxImageProps = ParallaxOptions &
  Omit<ImageProps, "fill" | "width" | "height" | "className" | "style"> & {
    // Sizes the visible frame, e.g. "aspect-16/10 rounded-md"
    className?: string;
  };

// An image that slides slower than the page inside a fixed frame. The image is
// oversized by `offset` top and bottom so its edges never show.
export function ParallaxImage({
  offset = 60,
  smooth = true,
  className = "",
  sizes = "100vw",
  alt,
  ...image
}: ParallaxImageProps) {
  const { ref, y } = useParallax<HTMLDivElement>({ offset, smooth });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-x-0"
        style={{ y, top: `${-offset}px`, bottom: `${-offset}px` }}
      >
        <Image
          fill
          sizes={sizes}
          alt={alt}
          className="object-cover"
          {...image}
        />
      </motion.div>
    </div>
  );
}

type ScrollMarqueeProps = {
  children: ReactNode;
  // How far (px) the row slides while it crosses the screen
  distance?: number;
  reverse?: boolean;
  smooth?: boolean;
  className?: string;
};

// A row that slides sideways as you scroll, instead of on its own. Give it enough
// content to stay wider than the screen plus `distance`.
export function ScrollMarquee({
  children,
  distance = 400,
  reverse = false,
  smooth = true,
  className = "",
}: ScrollMarqueeProps) {
  const { ref, value: x } = useScrollLinked<HTMLDivElement>({
    from: reverse ? -distance : 0,
    to: reverse ? 0 : -distance,
    smooth,
  });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className="flex w-max" style={{ x }}>
        {children}
      </motion.div>
    </div>
  );
}
