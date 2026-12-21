import { ProvenanceTimeline } from "./provenance-timeline";
import { PassportQRCode } from "./passport-qr-code";
import type { DemoPassport } from "@/data/passport";

export function PassportDetails({ passport }: { passport: DemoPassport }) {
  return <div className="border-t border-gold/25 p-6 sm:p-8">
    <p className="type-label text-gold">The story within · sample details</p>
    <dl className="mt-6 grid gap-5 sm:grid-cols-2">
      <div><dt className="passport-label text-muted-foreground">Material composition</dt><dd className="type-caption mt-2">{passport.material}</dd></div>
      <div><dt className="passport-label text-muted-foreground">Crafting technique</dt><dd className="type-caption mt-2">{passport.technique}</dd></div>
    </dl>
    <h4 className="type-subheading mt-8">The hands behind the heritage</h4><p className="type-caption mt-3 text-muted-foreground">{passport.story}</p>
    <h4 className="type-subheading mt-8">Provenance timeline</h4><p className="type-caption mt-2 text-muted-foreground">All dates and product records below are demonstration information, not verified history.</p>
    <ProvenanceTimeline records={passport.timeline} />
    <PassportQRCode passport={passport} />
  </div>;
}
