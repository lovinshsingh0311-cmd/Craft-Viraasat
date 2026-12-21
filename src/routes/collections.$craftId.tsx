import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Eyebrow } from "@/components/common/section-heading";
import { Section } from "@/components/layout/section";
import { FadeIn, ParallaxImage, TextReveal } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { craftCategories, findCraft } from "@/data/crafts";
import { site } from "@/data/site";

export const Route = createFileRoute("/collections/$craftId")({
  loader: ({ params }) => {
    const craft = findCraft(params.craftId);
    if (!craft) throw notFound();
    return craft;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — ${loaderData.district} | ${site.name}` : `Craft not found | ${site.name}`;
    const description = loaderData?.description ?? "Explore the handcrafted heritage of Uttar Pradesh.";
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
    ] };
  },
  component: CraftStory,
  notFoundComponent: () => <Section className="pt-[calc(var(--header-h)+4rem)]"><EmptyState title="This craft is not in the collection." action={<Button asChild><Link to="/" hash="crafts">Explore the crafts</Link></Button>} /></Section>,
  errorComponent: ({ error }: ErrorComponentProps) => <Section className="pt-[calc(var(--header-h)+4rem)]"><EmptyState title="This story could not load." description={error instanceof Error ? "Please return to the exhibition and try again." : "Please try again."} action={<Button asChild><Link to="/" hash="crafts">Back to the crafts</Link></Button>} /></Section>,
});

function CraftStory() {
  const craft = Route.useLoaderData();
  const category = craftCategories.find((item) => item.id === craft.category)?.label;
  return (
    <Section className="pt-[calc(var(--header-h)+var(--section-y-sm))]">
      <Link to="/" search={{ category: craft.category }} hash="crafts" className="type-label inline-flex min-h-11 items-center gap-3 text-gold"><ArrowLeft aria-hidden="true" className="size-4" />Back to the exhibition</Link>
      <div className="mt-10 grid items-center gap-(--grid-gap) lg:grid-cols-2">
        <ParallaxImage {...craft.image} ratio="portrait" priority sizes="(min-width: 1024px) 45vw, 92vw" quietOnSmall className="rounded-lg shadow-lift" />
        <div>
          <FadeIn><Eyebrow>{craft.district} · Uttar Pradesh</Eyebrow></FadeIn>
          <TextReveal as="h1" text={craft.name} trigger="mount" className="type-display mt-8" />
          <Badge className="mt-6">Traditional Craft</Badge>
          <FadeIn><p className="type-lead mt-8 text-muted-foreground">{craft.description}</p></FadeIn>
          <dl className="type-caption mt-10 grid grid-cols-2 gap-6 border-y border-border py-6">
            <div><dt className="type-label text-muted-foreground">Origin</dt><dd className="mt-2">{craft.district}, Uttar Pradesh</dd></div>
            <div><dt className="type-label text-muted-foreground">Discipline</dt><dd className="mt-2">{craft.discipline}</dd></div>
          </dl>
          <p className="type-caption mt-6 text-muted-foreground">Collection story · {category}</p>
          <Button asChild className="mt-8"><Link to="/marketplace" search={{ craft: craft.id }}>Explore this collection<ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </Section>
  );
}