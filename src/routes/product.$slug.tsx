import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/common/section-heading";
import { ProductGallery } from "@/components/common/product-gallery";
import { DigitalPassport } from "@/components/common/passport/digital-passport";
import { Overlay } from "@/components/common/overlay";
import { EmptyState } from "@/components/common/empty-state";
import { ImageFrame } from "@/components/common/image-frame";
import { TextReveal, FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { findProduct, findArtisan, money } from "@/data/marketplace";
import { demoPassport } from "@/data/passport";
import { useCommerce } from "@/hooks/use-commerce";
export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = findProduct(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => ({
    meta: [
      { title: `${p?.name ?? "Product not found"} | CraftViraasat` },
      {
        name: "description",
        content: p?.description ?? "Explore the illustrative craft collection.",
      },
      { property: "og:title", content: p?.name ?? "The Collection" },
      { property: "og:description", content: p?.description ?? "CraftViraasat sample collection" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(p?.images[0]
        ? [
            { property: "og:image", content: p.images[0].src },
            { name: "twitter:image", content: p.images[0].src },
          ]
        : [{ name: "robots", content: "noindex" }]),
    ],
  }),
  component: ProductDetail,
  notFoundComponent: () => <Missing />,
  errorComponent: () => <Missing />,
});
function Missing() {
  return (
    <Section className="market-page">
      <EmptyState
        title="This piece is not in the collection."
        action={
          <Button asChild>
            <Link to="/marketplace">Explore the collection</Link>
          </Button>
        }
      />
    </Section>
  );
}
function ProductDetail() {
  const p = Route.useLoaderData();
  const artisan = findArtisan(p.artisanId);
  const c = useCommerce();
  const [ar, setAr] = useState(false);
  return (
    <>
      <Section className="market-page product-page">
        <Link
          to="/marketplace"
          search={{ craft: p.craftId }}
          className="type-label inline-flex min-h-11 items-center gap-3 text-gold"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to the collection
        </Link>
        <div className="mt-8 grid items-start gap-(--grid-gap) lg:grid-cols-2">
          <ProductGallery product={p} />
          <div>
            <Eyebrow>{p.location} · Uttar Pradesh</Eyebrow>
            <TextReveal as="h1" text={p.name} trigger="mount" className="type-display mt-6" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge>Handcrafted · Sample</Badge>
              {p.passportId && <Badge>Demo Passport</Badge>}
            </div>
            <p className="type-heading mt-8 text-gold">{money(p.price)}</p>
            <p className="type-caption mt-2 text-muted-foreground">
              Sample price · Not an offer for sale
            </p>
            <FadeIn>
              <p className="type-lead mt-8 text-muted-foreground">{p.description}</p>
            </FadeIn>
            <p className="type-caption mt-5">By {artisan?.name} · Fictional studio</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Button onClick={() => c.add(p)}>Add to Cart</Button>
              <Button variant="outline" onClick={() => c.add(p, true)}>
                Buy Now
              </Button>
              <Button
                variant="ghost"
                aria-pressed={c.wishlist.includes(p.id)}
                onClick={() => c.toggleWish(p)}
              >
                <Heart aria-hidden="true" />
                {c.wishlist.includes(p.id) ? "Saved to Wishlist" : "Add to Wishlist"}
              </Button>
              <Button variant="ghost" onClick={() => setAr(true)}>
                View in AR · Preview
              </Button>
            </div>
            <p className="type-caption mt-5 text-muted-foreground">
              In-session demonstration cart. No payments, orders or verified certifications.
            </p>
            <Accordion type="multiple" className="mt-8">
              {[
                ["Material", p.material],
                ["Technique", p.technique],
                ["Dimensions", p.dimensions],
                ["Care", p.careInstructions],
                [
                  "Provenance & Story",
                  `Illustrative origin: ${p.location}. ${artisan?.biography ?? "Sample craft story."} No independently verified provenance is attached.`,
                ],
              ].map(([title, body]) => (
                <AccordionItem key={title} value={title ?? "details"}>
                  <AccordionTrigger className="type-label min-h-14">{title}</AccordionTrigger>
                  <AccordionContent className="type-caption text-muted-foreground">
                    {body}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
        {artisan && (
          <FadeIn>
            <div className="mt-(--section-y) grid items-center gap-(--grid-gap) border-y border-border py-12 md:grid-cols-[1fr_2fr]">
              <ImageFrame {...artisan.workshop} ratio="landscape" className="rounded-lg" />
              <div>
                <Eyebrow>The hands behind the heritage</Eyebrow>
                <h2 className="type-heading mt-5">{artisan.name}</h2>
                <p className="type-caption mt-4 text-gold">
                  Fictional studio · {artisan.district} · {artisan.specialization}
                </p>
                <p className="type-caption mt-4 text-muted-foreground">{artisan.biography}</p>
                <blockquote className="type-lead mt-5">“{artisan.quote}”</blockquote>
                <p className="type-caption mt-2 text-muted-foreground">
                  Sample quotation · Workshop image is generated, not an artisan portrait.
                </p>
                <Button asChild className="mt-6">
                  <Link to="/artisans/$slug" params={{ slug: artisan.slug }}>
                    View Artisan Profile
                  </Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        )}
        {p.passportId && (
          <div className="mt-(--section-y) grid gap-(--grid-gap) lg:grid-cols-2">
            <div>
              <Eyebrow>A digital record of craft</Eyebrow>
              <h2 className="type-heading mt-5">The heritage passport.</h2>
              <p className="type-lead mt-6 text-muted-foreground">
                This existing Banarasi Silk sample passport illustrates the craft's origin. It does
                not authenticate this demonstration saree or establish its product identity.
              </p>
              <p className="type-caption mt-5 text-gold">Reference ID · {p.passportId}</p>
              <Button asChild className="mt-8">
                <Link to="/passports/$passportId" params={{ passportId: p.passportId }}>
                  View Full Passport
                </Link>
              </Button>
            </div>
            <div className="authenticity-stage rounded-xl p-3">
              <DigitalPassport passport={demoPassport} />
            </div>
          </div>
        )}
      </Section>
      <div className="mobile-purchase lg:hidden">
        <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div>
            <p className="type-caption truncate">{p.name}</p>
            <p className="type-label text-gold">{money(p.price)} · Sample</p>
          </div>
          <Button aria-label="Add to Cart from purchase bar" onClick={() => c.add(p)}>
            Add to Cart
          </Button>
        </div>
      </div>
      <Overlay
        open={ar}
        onOpenChange={setAr}
        title="AR is a future experience"
        description="This is a clearly labelled feature preview, not an AR viewer."
      >
        <p className="type-caption mt-6">
          A real spatial preview needs a measured 3D model of the actual product. No model or camera
          experience is available for these sample records.
        </p>
      </Overlay>
    </>
  );
}
