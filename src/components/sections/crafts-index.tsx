import { getRouteApi } from "@tanstack/react-router";

import { CraftCard } from "@/components/common/craft-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Section } from "@/components/layout/section";
import { ExhibitionGrid, ExhibitionItem, FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { craftCategories, filterCrafts, normalizeCraftCategory } from "@/data/crafts";

const home = getRouteApi("/");

/** The ODOP crafts at the heart of the platform. */
export function CraftsIndex() {
  const { category } = home.useSearch();
  const navigate = home.useNavigate();
  const selected = normalizeCraftCategory(category);
  const visible = filterCrafts(selected);
  return (
    <Section id="crafts" label="Explore the crafts" tone="surface" className="exhibition-stage border-t border-border">
      <SectionHeading
        eyebrow="Explore the crafts"
        title="From the hands of Uttar Pradesh to the world."
        accentWords={["hands", "world"]}
        description="Discover extraordinary creations shaped by generations of artisans. Every weave, carving and fragrance carries a story of heritage, skill and identity."
      />
      <FadeIn distance={16} className="mt-(--section-y-sm)">
        <div role="group" aria-label="Filter crafts by category" className="flex flex-wrap gap-3 border-y border-border py-6">
          {craftCategories.map((item) => (
            <Button key={item.id} variant={selected === item.id ? "default" : "outline"} aria-pressed={selected === item.id} onClick={() => void navigate({ to: ".", search: (previous) => ({ ...previous, category: item.id === "all" ? undefined : item.id }), hash: "crafts", resetScroll: false })}>
              {item.label}
            </Button>
          ))}
        </div>
      </FadeIn>
      <p role="status" aria-live="polite" className="type-label mt-6 text-muted-foreground">{visible.length} {visible.length === 1 ? "craft" : "crafts"} · {craftCategories.find((item) => item.id === selected)?.label}</p>
      <ExhibitionGrid>
        {visible.map((craft, index) => (
          <ExhibitionItem key={craft.id} index={index} featured={craft.id === "banarasi-silk"}>
            <CraftCard craft={craft} featured={craft.id === "banarasi-silk"} index={index} />
          </ExhibitionItem>
        ))}
      </ExhibitionGrid>
    </Section>
  );
}
