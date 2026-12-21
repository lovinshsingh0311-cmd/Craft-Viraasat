import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/common/section-heading";
import { AuthenticityVerifier } from "./authenticity/authenticity-verifier";
import { HowItWorks } from "./authenticity/how-it-works";

export function AuthenticitySection() {
  return <Section id="authenticity" label="AI authenticity demonstration" className="authenticity-stage overflow-hidden border-y border-gold/20">
    <div className="authenticity-motif" aria-hidden="true" />
    <div className="relative z-10">
      <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><SectionHeading eyebrow="AI AUTHENTICITY" title="Every craft deserves a digital soul." accentWords={["soul"]} description="Beyond beauty lies a story worth protecting. Discover the origin, craftsmanship and identity behind every creation through an intelligent digital provenance experience." className="max-w-3xl" /><p className="passport-label max-w-40 border-l border-gold/40 pl-4 text-gold">Heritage meets possibility.<br /><span className="mt-2 block text-muted-foreground">Hackathon prototype</span></p></div>
      <AuthenticityVerifier />
      <HowItWorks />
    </div>
  </Section>;
}
