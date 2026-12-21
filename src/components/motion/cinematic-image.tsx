import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { ease, heroMotion } from "@/animations";
import { ImageFrame } from "@/components/common/image-frame";
import type { CraftImage } from "@/data/crafts";

/** One slow settling zoom, with restrained scroll travel and a stable server render. */
export function CinematicImage({ image }: { image: CraftImage }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${heroMotion.travel}%`]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div className="absolute -inset-y-[8%] inset-x-0" style={{ y: ready && !reduce ? y : "0%" }}>
        <motion.div
          className="h-full w-full"
          initial={false}
          animate={{ scale: ready && !reduce ? heroMotion.zoomEnd : heroMotion.zoomStart }}
          transition={{ duration: reduce ? 0 : heroMotion.zoomDuration, ease: ease.cinematic }}
        >
          <ImageFrame {...image} alt="" ratio="fill" priority sizes="100vw" imgClassName="hero-image" />
        </motion.div>
      </motion.div>
    </div>
  );
}
