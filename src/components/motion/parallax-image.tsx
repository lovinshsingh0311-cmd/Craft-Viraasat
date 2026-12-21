import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { ease, heroMotion, parallax } from "@/animations";
import { ImageFrame, imageRatios, type ImageRatio } from "@/components/common/image-frame";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  ratio?: ImageRatio;
  /** Travel as a share of the image height (see `parallax` tokens). Max 12. */
  strength?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  width?: number;
  height?: number;
  zoomOnHover?: boolean;
  featured?: boolean;
  quietOnSmall?: boolean;
}

/** An image that drifts slightly slower than the page as it scrolls past. */
export function ParallaxImage({
  src,
  alt,
  ratio = "landscape",
  strength = parallax.base,
  priority = false,
  sizes,
  className,
  width,
  height,
  zoomOnHover = false,
  featured = false,
  quietOnSmall = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [small, setSmall] = useState(true);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setSmall(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const active = ready && !reduce && !(quietOnSmall && small);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : parallax.range(Math.min(strength, parallax.strong)),
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", imageRatios[ratio], className)}>
      <motion.div style={{ y: active ? y : "0%" }} className="absolute inset-x-0 -inset-y-[14%]">
        <motion.div
          className="h-full w-full"
          initial={false}
          whileInView={{ scale: active && featured ? heroMotion.zoomEnd : 1 }}
          viewport={{ once: true }}
          transition={{ duration: heroMotion.zoomDuration, ease: ease.cinematic }}
        >
        <ImageFrame
          src={src}
          alt={alt}
          ratio="fill"
          priority={priority}
          zoomOnHover={zoomOnHover}
          {...(width ? { width } : {})}
          {...(height ? { height } : {})}
          {...(sizes ? { sizes } : {})}
        />
        </motion.div>
      </motion.div>
    </div>
  );
}
