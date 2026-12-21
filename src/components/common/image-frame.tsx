import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** The aspect ratios used across the site. Add new ones here, not inline. */
export const imageRatios = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[3/2]",
  wide: "aspect-video",
  cinema: "aspect-[21/9]",
  /** Fills a positioned parent that sets its own size. */
  fill: "h-full w-full",
} as const;

export type ImageRatio = keyof typeof imageRatios;

export interface ImageFrameProps {
  src: string;
  alt: string;
  ratio?: ImageRatio;
  /** The first image a visitor sees: loaded eagerly at high priority, no fade. */
  priority?: boolean;
  /** Responsive `sizes` hint, e.g. "(min-width: 1024px) 33vw, 100vw". */
  sizes?: string;
  width?: number;
  height?: number;
  /** Slow zoom when a parent with the `group` class is hovered. */
  zoomOnHover?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * The one way images are shown: fixed aspect ratio (no layout shift), lazy
 * loading, a shimmering placeholder, and a soft scale-in once loaded.
 */
export function ImageFrame({
  src,
  alt,
  ratio = "portrait",
  priority = false,
  sizes,
  width,
  height,
  zoomOnHover = false,
  className,
  imgClassName,
}: ImageFrameProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(priority);
  const [failed, setFailed] = useState(false);

  // The image may finish loading before React attaches onLoad.
  useEffect(() => {
    setFailed(false);
    setLoaded(priority);
    if (ref.current?.complete) {
      setLoaded(true);
      setFailed(ref.current.naturalWidth === 0);
    }
  }, [src, priority]);

  return (
    <div className={cn("relative overflow-hidden bg-muted", imageRatios[ratio], className)}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className="type-label text-gold">Image unavailable</span>
          <span className="type-caption text-muted-foreground">
            The craft story continues below.
          </span>
        </div>
      ) : null}
      {loaded || failed ? null : <div aria-hidden="true" className="shimmer absolute inset-0" />}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => {
          setLoaded(true);
          setFailed(false);
        }}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        {...(sizes ? { sizes } : {})}
        {...(width ? { width } : {})}
        {...(height ? { height } : {})}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-cinematic",
          failed ? "hidden" : loaded ? "scale-100 opacity-100" : "scale-105 opacity-0",
          zoomOnHover && "group-hover:scale-[1.06]",
          imgClassName,
        )}
      />
    </div>
  );
}
