import { Camera, ScanLine, Link2, BookOpen, type LucideIcon } from "lucide-react";
import { StaggerContainer, StaggerItem, HoverCard } from "@/components/motion";

const steps: readonly { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Capture", description: "Upload a photograph of the craft.", icon: Camera },
  { title: "Analyze", description: "Explore its patterns, materials and craft characteristics in a simulated sequence.", icon: ScanLine },
  { title: "Connect", description: "Discover illustrative artisan and regional provenance records.", icon: Link2 },
  { title: "Preserve", description: "Explore and share a Digital Passport demonstration.", icon: BookOpen },
];

export function HowItWorks() {
  return <div className="mt-(--section-y-sm) border-t border-gold/20 pt-12"><h3 className="type-subheading">From Craft to Confidence</h3><p className="type-caption mt-3 text-muted-foreground">Four steps. One illustrative journey. No authenticity claims.</p>
    <StaggerContainer as="ol" className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, description, icon: Icon }, index) => <StaggerItem as="li" key={title}><HoverCard className="how-step h-full border-t border-gold/25 pt-5"><div className="flex items-center justify-between"><span className="font-serif text-3xl text-gold">0{index + 1}</span><Icon className="size-5 text-gold" strokeWidth={1.25} aria-hidden="true" /></div><h4 className="type-label mt-6">{title}</h4><p className="type-caption mt-3 max-w-xs text-muted-foreground">{description}</p></HoverCard></StaggerItem>)}
    </StaggerContainer>
  </div>;
}
