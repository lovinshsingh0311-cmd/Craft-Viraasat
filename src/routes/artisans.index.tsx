import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/common/section-heading";
import { ImageFrame } from "@/components/common/image-frame";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { artisans } from "@/data/marketplace";

const title = "Artisan Stories | CraftViraasat";
const description =
  "Explore six fictional demonstration studios celebrating the living crafts of Uttar Pradesh.";
export const Route = createFileRoute("/artisans/")({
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
  component: ArtisanDirectory,
});
function ArtisanDirectory() {
  return (
    <Section className="market-page">
      <SectionHeading
        as="h1"
        eyebrow="The hands behind the heritage"
        title="Stories from the workshop."
        description="A tribute to patient making, material knowledge and traditions passed between generations."
      />
      <p className="type-caption mt-6 max-w-2xl text-muted-foreground">
        These six studio profiles are fictional demonstrations, not registered artisans. Workshop
        images are generated illustrations, not portraits of real makers.
      </p>
      <StaggerContainer as="ul" className="collection-grid">
        {artisans.map((artisan) => (
          <StaggerItem as="li" key={artisan.id}>
            <Link
              to="/artisans/$slug"
              params={{ slug: artisan.slug }}
              className="group block rounded-lg"
            >
              <ImageFrame {...artisan.workshop} ratio="landscape" zoomOnHover />
              <p className="type-label mt-6 text-gold">
                {artisan.district} · {artisan.specialization}
              </p>
              <h2 className="type-subheading mt-3">{artisan.name}</h2>
              <p className="type-caption mt-3 text-muted-foreground">Read the studio story →</p>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
