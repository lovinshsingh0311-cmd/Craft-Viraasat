import type { ReactNode } from "react";

import { ImageFrame, type ImageRatio } from "@/components/common/image-frame";
import { HoverCard } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  title: string;
  /** Where it is made, e.g. the district. */
  origin: string;
  image: { src: string; alt: string; width?: number; height?: number };
  description?: string;
  badge?: string;
  /** Position in a list, shown as "01". */
  index?: number;
  /** Formatted price, when the card is used for something on sale. */
  price?: string;
  ratio?: ImageRatio;
  sizes?: string;
  /** Extra content under the copy, such as a link or button. */
  footer?: ReactNode;
  className?: string;
}

/** Editorial card for a craft or product: photograph, origin, title and details. */
export function ProductCard({
  title,
  origin,
  image,
  description,
  badge,
  index,
  price,
  ratio = "portrait",
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw",
  footer,
  className,
}: ProductCardProps) {
  return (
    <HoverCard as="article" className={cn("flex h-full flex-col", className)}>
      <div className="relative overflow-hidden rounded-lg shadow-soft transition-shadow duration-700 ease-cinematic group-hover:shadow-lift">
        <ImageFrame
          src={image.src}
          alt={image.alt}
          ratio={ratio}
          sizes={sizes}
          zoomOnHover
          {...(image.width ? { width: image.width } : {})}
          {...(image.height ? { height: image.height } : {})}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/55 via-transparent to-transparent"
        />
        {badge ? (
          <Badge variant="overlay" className="absolute top-4 left-4">
            {badge}
          </Badge>
        ) : null}
        {index !== undefined ? (
          <span className="absolute right-5 bottom-4 font-serif text-3xl leading-none text-ivory/90 italic">
            {String(index).padStart(2, "0")}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
          <p className="type-label min-w-0 text-gold">{origin}</p>
          {price ? <p className="type-caption shrink-0 font-semibold">{price}</p> : null}
        </div>
        <h3 className="type-subheading mt-3">{title}</h3>
        <span
          aria-hidden="true"
          className="mt-4 block h-px w-full origin-left scale-x-[0.18] bg-gold/70 transition-transform duration-700 ease-cinematic group-hover:scale-x-100"
        />
        {description ? (
          <p className="type-caption mt-4 max-w-sm text-muted-foreground">{description}</p>
        ) : null}
        {footer ? <div className="mt-5">{footer}</div> : null}
      </div>
    </HoverCard>
  );
}
