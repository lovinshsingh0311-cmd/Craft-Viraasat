import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { heroMotion } from "@/animations";
import { Eyebrow } from "@/components/common/section-heading";
import { Section } from "@/components/layout/section";
import { CinematicVideo, FadeIn, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { crafts } from "@/data/crafts";
import { openingVideo } from "@/data/opening";

/** The opening exhibition, composed entirely from the shared foundation. */
export function CinematicHero() {
  const image = crafts[0]?.image;
  return (
    <Section id="opening" label="The living heritage of Uttar Pradesh" spacing="none" bleed className="hero-stage isolate overflow-hidden">
      {image ? <CinematicVideo image={image} src={openingVideo.src} /> : null}
      <div className="hero-shade absolute inset-0" aria-hidden="true" />
      <div className="container-page relative z-10 flex min-h-svh flex-col justify-center pt-(--hero-top) pb-(--hero-bottom)">
        <div className="max-w-4xl">
          <FadeIn delay={heroMotion.eyebrow} distance={16}>
            <Eyebrow>The living heritage of Uttar Pradesh</Eyebrow>
          </FadeIn>
          <TextReveal as="h1" text="Trace the Hands. Trust the Craft." accentWords={["Hands", "Craft"]} trigger="mount" delay={heroMotion.headline} className="type-hero mt-8 max-w-3xl" />
          <FadeIn delay={heroMotion.description} distance={24}>
            <p className="type-lead mt-8 max-w-xl text-ivory/85">
              Discover the living heritage of Uttar Pradesh through extraordinary ODOP crafts. Meet the artisans, explore their stories and bring home creations rooted in generations of tradition.
            </p>
          </FadeIn>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <FadeIn delay={heroMotion.primary} distance={24}>
              <Button asChild size="lg" className="hero-action w-full hover:-translate-y-1 hover:scale-[1.02] hover:shadow-glow sm:w-auto">
                <Link to="/" hash="crafts">Explore Collections<ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            </FadeIn>
            <FadeIn delay={heroMotion.secondary} distance={24}>
              <Button asChild size="lg" variant="outline" className="hero-action w-full hover:-translate-y-1 hover:scale-[1.02] sm:w-auto">
                <Link to="/" hash="heritage">Discover Our Heritage<ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            </FadeIn>
          </div>
        </div>
        <FadeIn delay={heroMotion.cue} direction="none" className="hero-bottom absolute inset-x-(--gutter) bottom-8 flex items-end justify-between gap-6 border-t border-ivory/20 pt-5">
          <Link to="/" hash="crafts" className="type-label group flex min-h-11 items-center gap-5 text-ivory/80 hover:text-gold">
            <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-500 ease-cinematic group-hover:translate-y-1" />
            Scroll to discover
          </Link>
          <p className="type-caption hidden text-right text-ivory/70 sm:block">Banarasi silk · Varanasi<br /><span className="type-label text-gold">One District One Product</span></p>
        </FadeIn>
      </div>
    </Section>
  );
}
