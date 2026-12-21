import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/layout/section";
import { SectionHeading, Eyebrow } from "@/components/common/section-heading";
import { MarketProductCard } from "@/components/common/market-product-card";
import { Overlay } from "@/components/common/overlay";
import { EmptyState } from "@/components/common/empty-state";
import { ImageFrame } from "@/components/common/image-frame";
import { CollectionGrid, CollectionItem } from "@/components/motion/collection-grid";
import { FadeIn, ParallaxImage, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { findArtisan, products } from "@/data/marketplace";
export const Route = createFileRoute("/artisans/$slug")({
  loader: ({ params }) => {
    const a = findArtisan(params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData: a }) => ({
    meta: [
      { title: `${a?.name ?? "Artisan not found"} | CraftViraasat` },
      { name: "description", content: a?.biography ?? "Explore sample artisan stories." },
      { property: "og:title", content: a?.name ?? "Artisan stories" },
      { property: "og:description", content: a?.biography ?? "CraftViraasat artisan stories" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(a
        ? [
            { property: "og:image", content: a.workshop.src },
            { name: "twitter:image", content: a.workshop.src },
          ]
        : [{ name: "robots", content: "noindex" }]),
    ],
  }),
  component: ArtisanStory,
  notFoundComponent: () => <Missing />,
  errorComponent: () => <Missing />,
});
function Missing() {
  return (
    <Section className="market-page">
      <EmptyState
        title="This studio story is not in the collection."
        action={
          <Button asChild>
            <Link to="/marketplace">Explore the collection</Link>
          </Button>
        }
      />
    </Section>
  );
}
function ArtisanStory() {
  const a = Route.useLoaderData();
  const [support, setSupport] = useState(false);
  const signature = products.filter((p) => p.artisanId === a.id);
  return (
    <>
      <Section className="market-page">
        <Link to="/marketplace" className="type-label text-gold">
          Back to the collection
        </Link>
        <div className="mt-8 grid items-center gap-(--grid-gap) lg:grid-cols-2">
          <div>
            <Eyebrow>Stories from the workshop</Eyebrow>
            <TextReveal as="h1" text={a.name} trigger="mount" className="type-display mt-8" />
            <p className="type-label mt-6 text-gold">
              {a.district} · {a.specialization}
            </p>
            <p className="type-lead mt-6 text-muted-foreground">
              A quiet devotion to material, memory and the handmade.
            </p>
            <p className="type-caption mt-5">Fictional demonstration studio · {a.village}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/marketplace" search={{ artisan: a.id }}>
                  Explore Artisan's Collection
                </Link>
              </Button>
              <Button variant="outline" onClick={() => setSupport(true)}>
                Support This Artisan
              </Button>
            </div>
          </div>
          <ParallaxImage
            {...a.workshop}
            priority
            quietOnSmall
            ratio="portrait"
            className="rounded-lg"
          />
        </div>
        <p className="type-caption mt-6 text-muted-foreground">
          Generated workshop illustration. No authentic artisan portrait has been supplied; this is
          not a real maker's identity.
        </p>
      </Section>
      <Section tone="surface">
        <div className="grid gap-(--grid-gap) lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="A life in making" title="Tradition, held in patient hands." />
          <FadeIn>
            <p className="type-lead text-muted-foreground">{a.biography}</p>
            <p className="type-caption mt-6 text-gold">
              Sample biography · No experience or identity claims
            </p>
            <blockquote className="type-heading mt-12">“{a.quote}”</blockquote>
            <p className="type-caption mt-4 text-muted-foreground">
              A sample quotation written for this demonstration.
            </p>
          </FadeIn>
        </div>
      </Section>
      <Section label="Signature collection">
        <SectionHeading
          eyebrow="Signature collection"
          title="Objects with a story to tell."
          description="Three illustrative pieces, drawn from the same shared collection."
        />
        <CollectionGrid>
          {signature.map((p) => (
            <CollectionItem key={p.id}>
              <MarketProductCard product={p} />
            </CollectionItem>
          ))}
        </CollectionGrid>
      </Section>
      <Section tone="surface">
        <SectionHeading eyebrow="The rhythm of making" title="Material. Gesture. Finish." />
        <div className="mt-10 grid gap-(--grid-gap) lg:grid-cols-2">
          <ImageFrame {...a.workshop} ratio="landscape" className="rounded-lg" />
          <ol className="space-y-8">
            {a.process.map((step, i) => (
              <li key={step.title}>
                <FadeIn>
                  <p className="type-label text-gold">0{i + 1} · Sample process</p>
                  <h3 className="type-subheading mt-3">{step.title}</h3>
                  <p className="type-caption mt-4 text-muted-foreground">{step.description}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Overlay
        open={support}
        onOpenChange={setSupport}
        title="Support the hands behind the craft"
        description="This studio is fictional. No donation or payment can be made to it."
      >
        <p className="type-caption mt-6">
          For real purchases, seek a maker's identity, material details, provenance and fair payment
          terms. Here, you can explore or save sample pieces to understand the experience.
        </p>
        <Button asChild className="mt-6">
          <Link to="/marketplace" search={{ artisan: a.id }} onClick={() => setSupport(false)}>
            Explore the Sample Collection
          </Link>
        </Button>
      </Overlay>
    </>
  );
}
