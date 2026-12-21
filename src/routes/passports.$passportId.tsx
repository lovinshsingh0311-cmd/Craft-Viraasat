import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DigitalPassport } from "@/components/common/passport/digital-passport";
import { EmptyState } from "@/components/common/empty-state";
import { SectionHeading } from "@/components/common/section-heading";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { demoDisclosure, demoPassport } from "@/data/passport";
import { site } from "@/data/site";

export const Route = createFileRoute("/passports/$passportId")({
  loader: ({ params }) => {
    if (params.passportId !== demoPassport.id) throw notFound();
    return demoPassport;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.craft} — Demo Digital Passport | ${site.name}` : `Passport not found | ${site.name}`;
    const description = "Explore an illustrative Banarasi Silk digital craft passport. Sample provenance only, not independent authentication.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData ? [{ property: "og:image", content: loaderData.image.src }, { name: "twitter:image", content: loaderData.image.src }] : [{ name: "robots", content: "noindex" }])] };
  },
  component: PassportPage,
  notFoundComponent: () => <Section className="pt-[calc(var(--header-h)+4rem)]"><EmptyState title="This passport is not in the demonstration." description="Only the illustrative Banarasi Silk passport is available." action={<Button asChild><Link to="/" hash="authenticity">Try the demonstration</Link></Button>} /></Section>,
  errorComponent: (_props: ErrorComponentProps) => <Section className="pt-[calc(var(--header-h)+4rem)]"><EmptyState title="The demonstration passport could not load." action={<Button asChild><Link to="/" hash="authenticity">Return to the verifier</Link></Button>} /></Section>,
});

function PassportPage() {
  const passport = Route.useLoaderData();
  return <Section className="authenticity-stage min-h-screen pt-[calc(var(--header-h)+var(--section-y-sm))]">
    <Link to="/" hash="authenticity" className="type-label inline-flex min-h-11 items-center gap-3 text-gold"><ArrowLeft className="size-4" aria-hidden="true" />Back to the verifier</Link>
    <div className="mt-10 grid items-start gap-12 lg:grid-cols-2">
      <div><SectionHeading as="h1" eyebrow="Digital heritage · demonstration" title="A living legacy. A digital soul." accentWords={["soul"]} description="An illustrative passport for Banarasi Silk, from the cultural heart of Varanasi." /><p className="type-body mt-8 rounded-sm border border-gold/25 bg-gold/5 p-5 text-muted-foreground">{demoDisclosure}</p><p className="type-caption mt-5 text-muted-foreground">This shared page always shows the same public sample. No visitor photograph, private record or individual analysis is included.</p><Button asChild className="mt-8"><Link to="/collections/$craftId" params={{ craftId: passport.craftId }}>Explore This Craft<ArrowUpRight aria-hidden="true" /></Link></Button></div>
      <DigitalPassport passport={passport} defaultExpanded priority />
    </div>
  </Section>;
}
