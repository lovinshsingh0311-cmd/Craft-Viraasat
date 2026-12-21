import { Fingerprint, Handshake, ScrollText, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/common/section-heading";
import { ParallaxImage, RevealSection, StaggerContainer, StaggerItem } from "@/components/motion";
import { heritageImage } from "@/data/crafts";

const principles: readonly { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Fingerprint,
    title: "Authenticity",
    body: "Each piece is tied to the district and the hands that made it, so the genuine article is never confused with an imitation.",
  },
  {
    icon: ScrollText,
    title: "Storytelling",
    body: "Technique, material and lineage are recorded alongside the work — the craft is presented with its history, not stripped of it.",
  },
  {
    icon: Handshake,
    title: "Fair commerce",
    body: "Modern, direct trade that keeps the artisan at the centre and lets traditional skill earn what it is worth.",
  },
];

/** Why the platform exists. */
export function HeritageStatement() {
  return (
    <RevealSection id="heritage" rule={false}>
      <ParallaxImage
        src={heritageImage.src}
        alt={heritageImage.alt}
        ratio="cinema"
        sizes="(min-width: 1400px) 1300px, 92vw"
        className="aspect-[4/3] rounded-lg shadow-lift sm:aspect-[21/9]"
      />

      <div className="mt-(--section-y-sm) grid gap-(--grid-gap) lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-6"
          eyebrow="Our heritage"
          title="A craft survives when its maker is seen."
          accentWords={["seen"]}
          description="Viraasat means inheritance. Ours is the knowledge held in workshops across Uttar Pradesh — and the responsibility to carry it forward with honesty."
        />

        <StaggerContainer
          as="ul"
          interval={0.14}
          className="lg:col-span-6 lg:col-start-7 lg:pt-14"
        >
          {principles.map(({ icon: Icon, title, body }) => (
            <StaggerItem
              as="li"
              key={title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-t border-border py-8 last:border-b"
            >
              <Icon className="mt-1 size-6 shrink-0 text-gold" strokeWidth={1.25} aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="type-subheading">{title}</h3>
                <p className="type-body mt-3 max-w-md text-muted-foreground">{body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </RevealSection>
  );
}
