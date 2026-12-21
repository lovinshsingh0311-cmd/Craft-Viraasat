import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "./product-card";
import { Overlay } from "./overlay";
import { ImageFrame } from "./image-frame";
import { Button } from "@/components/ui/button";
import { findArtisan, money, type Product } from "@/data/marketplace";
import { useCommerce } from "@/hooks/use-commerce";
export function MarketProductCard({ product }: { product: Product }) {
  const [quick, setQuick] = useState(false);
  const commerce = useCommerce();
  const artisan = findArtisan(product.artisanId);
  const image = product.images[0];
  if (!image) return null;
  return (
    <>
      <ProductCard
        title={product.name}
        origin={product.location}
        image={image}
        price={money(product.price)}
        badge="Handcrafted · Sample"
        description={`${artisan?.name ?? "Sample studio"} · Fictional profile`}
        footer={
          <>
            <p className="type-caption mb-4 text-muted-foreground">
              Sample price · Generated craft imagery{product.passportId ? " · Demo passport" : ""}
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link to="/product/$slug" params={{ slug: product.slug }}>
                Discover the piece
              </Link>
            </Button>
            <div className="mt-2 flex justify-between gap-2">
              <Button variant="ghost" onClick={() => setQuick(true)}>
                Quick View<span className="sr-only"> {product.name}</span>
              </Button>
              <Button
                variant="ghost"
                aria-label={`Save ${product.name}`}
                aria-pressed={commerce.wishlist.includes(product.id)}
                onClick={() => commerce.toggleWish(product)}
              >
                <Heart
                  aria-hidden="true"
                  className={commerce.wishlist.includes(product.id) ? "fill-gold text-gold" : ""}
                />
              </Button>
            </div>
          </>
        }
      />
      <Overlay
        open={quick}
        onOpenChange={setQuick}
        title={product.name}
        description="Demonstration product · Sample price · Generated context imagery"
      >
        <ImageFrame {...image} ratio="landscape" className="mt-6 rounded-lg" />
        <p className="type-lead mt-5">{money(product.price)}</p>
        <p className="type-caption my-5 text-muted-foreground">{product.description}</p>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => {
              setQuick(false);
              commerce.add(product);
            }}
          >
            Add to Cart
          </Button>
          <Button asChild variant="outline">
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              onClick={() => setQuick(false)}
            >
              View Product
            </Link>
          </Button>
        </div>
      </Overlay>
    </>
  );
}
