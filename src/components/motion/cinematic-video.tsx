import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ImageFrame } from "@/components/common/image-frame";
import { Button } from "@/components/ui/button";
import type { CraftImage } from "@/data/crafts";

/** Muted opening footage with a stable poster and an explicit motion control. */
export function CinematicVideo({ image, src }: { image: CraftImage; src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReady(true);
    setEnabled(!preference.matches);
    const update = () => {
      if (preference.matches) {
        ref.current?.pause();
        setEnabled(false);
      }
    };
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function toggle() {
    if (!enabled) {
      setEnabled(true);
    } else if (playing) {
      ref.current?.pause();
    } else {
      void ref.current?.play().catch(() => setPlaying(false));
    }
  }

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <ImageFrame {...image} alt="" ratio="fill" priority sizes="100vw" imgClassName="hero-image" />
        {enabled && !failed ? (
          <video
            ref={ref}
            src={src}
            poster={image.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => { setFailed(true); setPlaying(false); }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
      </div>
      {ready && !failed ? (
        <Button
          type="button"
          variant="outline"
          onClick={toggle}
          className="absolute top-[calc(var(--header-h)+1rem)] right-(--gutter) z-20 bg-background/60 backdrop-blur-sm"
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "Pause video" : "Play video"}
        </Button>
      ) : null}
    </>
  );
}