import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/common/section-heading";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
const title = "About & Our Mission | CraftViraasat";
const description =
  "Preserving traditions, empowering artisans and connecting Uttar Pradesh’s living heritage with the world.";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
function About() {
  return (
    <>
      <Section className="market-page">
        <SectionHeading
          as="h1"
          eyebrow="About CraftViraasat"
          title="Heritage is a living practice."
          description={description}
        />
        <FadeIn>
          <p className="type-lead mt-10 max-w-3xl text-muted-foreground">
            Viraasat means inheritance. CraftViraasat brings district craft traditions, the stories
            of making and an exploration of digital provenance into one cultural exhibition. This
            hackathon prototype demonstrates what a thoughtful bridge between heritage and
            technology could look like.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/" hash="crafts">
                Discover Crafts
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/artisans">Artisan Stories</Link>
            </Button>
          </div>
        </FadeIn>
      </Section>
      <Section id="mission" tone="surface">
        <SectionHeading
          eyebrow="Our mission"
          title="Preserve the skill. Celebrate the maker."
          description="Make traditional craftsmanship easier to discover without separating an object from its cultural context."
        />
        <div className="mt-10 grid gap-(--grid-gap) md:grid-cols-3">
          {[
            {
              title: "Preserving traditions",
              body: "Celebrate techniques, materials and district identities as living knowledge, not just objects to collect.",
            },
            {
              title: "Empowering artisans",
              body: "Our vision is a future where makers are seen, fairly represented and connected with people who value their work.",
            },
            {
              title: "Honest technology",
              body: "Verification here is simulated. Products, prices and studio profiles are illustrative. No GI certification, real orders or payments are claimed.",
            },
          ].map((item) => (
            <article key={item.title} className="border-t border-border pt-6">
              <h2 className="type-subheading">{item.title}</h2>
              <p className="type-body mt-4 text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="contact">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s keep the conversation alive."
          description="For questions about CraftViraasat, reach us directly by email."
        />
        <a
          href={`mailto:${site.email}`}
          className="type-lead mt-8 inline-flex min-h-11 break-all text-gold underline underline-offset-8"
        >
          {site.email}
        </a>
        <p className="type-caption mt-5 text-muted-foreground">
          This opens your email app. No message is submitted through this website.
        </p>
      </Section>
    </>
  );
}
