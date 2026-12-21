import { Link } from "@tanstack/react-router";
import { ArrowDownRight } from "lucide-react";

import { Eyebrow } from "@/components/common/section-heading";
import { Section } from "@/components/layout/section";
import { FadeIn, ParallaxImage, StaggerContainer, StaggerItem, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { crafts } from "@/data/crafts";
import { site } from "@/data/site";

/** Opening statement of the home page. */
export function Prelude() {
  const lead = crafts[0];
  const districts = Array.from(new Set(crafts.map((craft) => craft.district)));

  return (
    <Section spacing="none" className="pt-[calc(var(--header-h)+clamp(2.5rem,7vw,6rem))] pb-(--section-y-sm)">
      <div className="grid items-end gap-(--grid-gap) lg:grid-cols-12">
        <div className="lg:col-span-7 lg:pb-6">
          <FadeIn distance={16}>
            <Eyebrow>
              {site.programme} · {site.region}
            </Eyebrow>
          </FadeIn>

          <TextReveal
            as="h1"
            trigger="mount"
            delay={0.15}
            text="Heritage, made by hand in Uttar Pradesh."
            accentWords={["hand"]}
            className="type-display mt-8"
          />

          <FadeIn delay={0.7} distance={24}>
            <p className="type-lead mt-8 max-w-xl text-muted-foreground">
              {site.name} brings the state's master crafts and the artisans behind them to a
              single place — told with care, and made to be found by the world.
            </p>
          </FadeIn>

          <FadeIn delay={0.85} distance={24} className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link to="/" hash="crafts">
                Explore the crafts
                <ArrowDownRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/" hash="heritage">
                Our heritage
              </Link>
            </Button>
          </FadeIn>
        </div>

        {lead ? (
          <FadeIn as="figure" delay={0.3} direction="none" duration={1.4} className="lg:col-span-5">
            <ParallaxImage
              src={lead.image.src}
              alt={lead.image.alt}
              ratio="portrait"
              strength={6}
              priority
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="rounded-lg shadow-lift"
            />
            <figcaption className="type-caption mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4 text-muted-foreground">
              <span className="min-w-0">{lead.name}</span>
              <span className="shrink-0 text-gold">{lead.district}</span>
            </figcaption>
          </FadeIn>
        ) : null}
      </div>

      <StaggerContainer
        as="ul"
        trigger="mount"
        delay={1}
        interval={0.07}
        className="mt-(--section-y-sm) flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-6"
      >
        {districts.map((district) => (
          <StaggerItem as="li" key={district} className="type-label text-muted-foreground">
            {district}
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
