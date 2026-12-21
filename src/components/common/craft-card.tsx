import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { exhibitionMotion } from "@/animations";

import { HoverCard, ParallaxImage } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import type { Craft } from "@/data/crafts";

/** An image-led exhibition entry, linked to the shared craft's collection story. */
export function CraftCard({ craft, featured, index }: { craft: Craft; featured: boolean; index: number }) {
  return (
    <HoverCard as="article" className="h-full">
      <Link to="/marketplace" search={{ craft: craft.id }} aria-label={`Explore ${craft.name} collection`} className="craft-card relative isolate block h-full overflow-hidden rounded-lg shadow-soft transition-shadow duration-700 ease-cinematic hover:shadow-lift focus-visible:ring-2 focus-visible:ring-gold">
        <ParallaxImage {...craft.image} ratio="fill" strength={featured ? exhibitionMotion.featuredParallax : exhibitionMotion.standardParallax} zoomOnHover featured={featured} quietOnSmall sizes={featured ? "(min-width: 1024px) 56vw, (min-width: 640px) 90vw, 92vw" : "(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 92vw"} className="absolute inset-0" />
        <div className="craft-shade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-x-6 top-6 flex items-center justify-between gap-4">
          <Badge variant="overlay">{featured ? "Featured · Handcrafted" : "Traditional Craft"}</Badge>
          <span className="font-serif text-2xl text-ivory/85 italic" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="craft-card-copy absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
          <p className="type-label text-ivory/80">{craft.district} · ODOP craft</p>
          <h3 className={featured ? "type-heading mt-3 text-ivory" : "type-subheading mt-3 text-ivory"}>{craft.name}</h3>
          <p className="type-caption mt-4 max-w-md text-ivory/85">{craft.description}</p>
          <span className="craft-card-cta type-button mt-6 flex min-h-11 items-center justify-between gap-4 border-t border-ivory/25 pt-5 text-ivory">Explore Collection<ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition-transform duration-700 ease-cinematic group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
        </div>
      </Link>
    </HoverCard>
  );
}