import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { z } from "zod";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Overlay } from "@/components/common/overlay";
import { EmptyState } from "@/components/common/empty-state";
import { MarketProductCard } from "@/components/common/market-product-card";
import { CollectionGrid, CollectionItem } from "@/components/motion/collection-grid";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { craftCategories } from "@/data/crafts";
import { selectProducts } from "@/data/marketplace";
import { useCommerce } from "@/hooks/use-commerce";
export const Route = createFileRoute("/marketplace")({
  validateSearch: z.object({
    category: z.string().optional(),
    craft: z.string().optional(),
    artisan: z.string().optional(),
    min: z.number().optional().catch(undefined),
    max: z.number().optional().catch(undefined),
    gi: z.boolean().optional().catch(undefined),
    handmade: z.boolean().optional().catch(undefined),
    passport: z.boolean().optional().catch(undefined),
    saved: z.boolean().optional().catch(undefined),
    sort: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "The Collection | CraftViraasat" },
      {
        name: "description",
        content: "Explore illustrative ODOP products, sample prices and the stories of craft.",
      },
      { property: "og:title", content: "The CraftViraasat Collection" },
      { property: "og:description", content: "Crafted by Heritage. Chosen for a Lifetime." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Marketplace,
});
const market = getRouteApi("/marketplace");
function Filters() {
  const search = market.useSearch();
  const navigate = market.useNavigate();
  const update = (patch: Partial<typeof search>) =>
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, ...patch }),
      resetScroll: false,
    });
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Collection categories">
        {craftCategories.map((category) => (
          <Button
            key={category.id}
            variant={(search.category ?? "all") === category.id ? "default" : "outline"}
            aria-pressed={(search.category ?? "all") === category.id}
            onClick={() =>
              update({
                category: category.id === "all" ? undefined : category.id,
                craft: undefined,
              })
            }
          >
            {category.id === "all" ? "All Collections" : category.label}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-5">
        <label className="type-caption">
          Minimum price (₹)
          <input
            className="market-input mt-2 block"
            type="number"
            min="0"
            value={search.min ?? ""}
            onChange={(e) =>
              update({ min: e.target.value === "" ? undefined : Number(e.target.value) })
            }
          />
        </label>
        <label className="type-caption">
          Maximum price (₹)
          <input
            className="market-input mt-2 block"
            type="number"
            min="0"
            value={search.max ?? ""}
            onChange={(e) =>
              update({ max: e.target.value === "" ? undefined : Number(e.target.value) })
            }
          />
        </label>
        {(
          [
            ["gi", "GI Tagged"],
            ["handmade", "Handcrafted"],
            ["passport", "Verified Passport"],
            ["saved", "Wishlist"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="type-caption flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              checked={search[key] ?? false}
              onChange={(e) => update({ [key]: e.target.checked || undefined })}
              className="size-4 accent-primary"
            />
            {label}
          </label>
        ))}
        <Button
          variant="ghost"
          onClick={() => void navigate({ to: ".", search: {}, resetScroll: false })}
        >
          Clear Filters
        </Button>
      </div>
      <p className="type-caption text-muted-foreground">
        No sample is GI-certified or independently passport-verified. Those filters correctly return
        no matches.
      </p>
    </div>
  );
}
function Marketplace() {
  const search = market.useSearch();
  const navigate = market.useNavigate();
  const [drawer, setDrawer] = useState(false);
  const c = useCommerce();
  const filters = Object.fromEntries(
    Object.entries(search).filter(([, value]) => value !== undefined),
  );
  const visible = selectProducts(filters, c.wishlist);
  return (
    <Section className="market-page">
      <SectionHeading
        as="h1"
        eyebrow="The CraftViraasat Collection"
        title="Crafted by Heritage. Chosen for a Lifetime."
        accentWords={["Heritage.", "Lifetime."]}
        description="Explore extraordinary creations shaped by generations of Uttar Pradesh's master artisans. Discover the stories, techniques and traditions behind every piece."
      />
      <FadeIn>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-border py-5">
          <p className="type-label text-gold">An illustrative collection · Not for sale</p>
          <p className="type-caption max-w-xl text-muted-foreground">
            All prices, products and studios are samples. Generated craft-context imagery is not
            product photography.
          </p>
        </div>
      </FadeIn>
      <div className="market-filter-bar mt-8 hidden lg:block">
        <Filters />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="type-label">
          {visible.length} matching products
        </p>
        <div className="flex gap-3">
          <Button variant="outline" className="lg:hidden" onClick={() => setDrawer(true)}>
            <SlidersHorizontal aria-hidden="true" />
            Filters
          </Button>
          <Select
            value={search.sort ?? "featured"}
            onValueChange={(sort) =>
              void navigate({
                to: ".",
                search: (previous) => ({ ...previous, sort }),
                resetScroll: false,
              })
            }
          >
            <SelectTrigger aria-label="Sort products" className="h-11 w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[
                ["featured", "Featured"],
                ["newest", "Newest"],
                ["price-asc", "Price: Low to High"],
                ["price-desc", "Price: High to Low"],
              ].map(([id, label]) => (
                <SelectItem key={id} value={id ?? "featured"}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {(search.craft || search.artisan) && (
        <div className="mt-5 flex items-center gap-4">
          <p className="type-caption text-gold">
            Curated selection: {search.craft ?? search.artisan}
          </p>
          <Button
            variant="ghost"
            onClick={() => void navigate({ to: ".", search: {}, resetScroll: false })}
          >
            Show all products
          </Button>
        </div>
      )}
      {visible.length ? (
        <CollectionGrid>
          {visible.map((p) => (
            <CollectionItem key={p.id}>
              <MarketProductCard product={p} />
            </CollectionItem>
          ))}
        </CollectionGrid>
      ) : (
        <EmptyState
          title="A different discovery awaits."
          description="No products match these choices. Clear your filters to explore the sample collection."
          action={
            <Button onClick={() => void navigate({ to: ".", search: {}, resetScroll: false })}>
              Reset Filters
            </Button>
          }
        />
      )}
      <Overlay
        open={drawer}
        onOpenChange={setDrawer}
        title="Refine your collection"
        variant="fullscreen"
      >
        <div className="container-page py-24">
          <h2 className="type-heading mb-8">Refine your collection</h2>
          <Filters />
          <Button className="mt-8" onClick={() => setDrawer(false)}>
            Show {visible.length} Products
          </Button>
        </div>
      </Overlay>
    </Section>
  );
}
