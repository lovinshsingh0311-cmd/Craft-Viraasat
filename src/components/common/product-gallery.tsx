import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { ImageFrame } from "./image-frame";
import { Overlay } from "./overlay";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";
import type { Product } from "@/data/marketplace";
export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const image = product.images[index];
  if (!image) return null;
  const previous = () => setIndex((i) => (i + product.images.length - 1) % product.images.length);
  const next = () => setIndex((i) => (i + 1) % product.images.length);
  const controls = (
    <div className="mt-4 flex items-center justify-between gap-3">
      <Button variant="outline" aria-label="Previous gallery image" onClick={previous}>
        <ChevronLeft aria-hidden="true" />
      </Button>
      <p className="type-caption" aria-live="polite">
        {index + 1} / {product.images.length} · {index === 0 ? "Craft context" : "Workshop context"}
      </p>
      <Button variant="outline" aria-label="Next gallery image" onClick={next}>
        <ChevronRight aria-hidden="true" />
      </Button>
    </div>
  );
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") previous();
      }}
    >
      <div className="relative">
        <FadeIn key={index} direction="none">
          <ImageFrame {...image} priority ratio="portrait" className="rounded-lg" />
        </FadeIn>
        <Button
          variant="secondary"
          aria-label="Enlarge gallery image"
          className="absolute bottom-5 right-5"
          onClick={() => setLightbox(true)}
        >
          <Maximize aria-hidden="true" />
        </Button>
      </div>
      {controls}
      <div className="mt-5 flex gap-3">
        {product.images.map((img, i) => (
          <button
            key={img.src}
            aria-label={`View gallery image ${i + 1}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={
              i === index
                ? "w-20 rounded border-2 border-gold"
                : "w-20 rounded border-2 border-transparent"
            }
          >
            <ImageFrame {...img} ratio="square" />
          </button>
        ))}
      </div>
      <p className="type-caption mt-5 text-muted-foreground">
        Generated context images, not photographs or alternate angles of this sample product.
      </p>
      <Overlay
        open={lightbox}
        onOpenChange={setLightbox}
        title="Gallery image viewer"
        variant="fullscreen"
      >
        <div className="mx-auto max-w-4xl px-6 py-20">
          <ImageFrame {...image} priority ratio="landscape" />
          {controls}
          <p className="type-caption mt-5">{image.alt}</p>
        </div>
      </Overlay>
    </div>
  );
}
