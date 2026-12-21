import { Fingerprint, MapPin, Sparkles } from "lucide-react";
import { ImageFrame } from "@/components/common/image-frame";
import { Badge } from "@/components/ui/badge";
import type { DemoPassport } from "@/data/passport";

export function PassportFront({ passport, priority = false }: { passport: DemoPassport; priority?: boolean }) {
  return <>
    <div className="flex items-center justify-between gap-4 border-b border-gold/25 p-6 sm:px-8">
      <div><p className="type-label text-gold">CraftViraasat</p><p className="type-caption mt-1 text-muted-foreground">A living legacy, preserved.</p></div>
      <Fingerprint className="size-10 shrink-0 text-gold" strokeWidth={1} aria-hidden="true" />
    </div>
    <div className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="type-label text-gold">Digital Craft Passport</p><Badge variant="outline" className="border-gold/40 text-gold">DEMO PASSPORT</Badge></div>
      <div className="passport-photo mt-6"><ImageFrame {...passport.image} priority={priority} ratio="landscape" className="rounded-sm" /><span className="type-caption absolute bottom-3 left-3 rounded-sm bg-charcoal/90 px-3 py-1 text-ivory">Illustrative imagery · AI-generated</span></div>
      <h3 className="type-heading mt-6">{passport.craft}</h3>
      <p className="type-caption mt-2 flex items-center gap-2 text-muted-foreground"><MapPin className="size-3.5 text-gold" aria-hidden="true" />{passport.region}</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-gold/20 py-5">
        {[["Artisan", passport.artisan], ["District", passport.district], ["Artisan village · sample", passport.village], ["Craft category", passport.category]].map(([label, value]) => <div key={label} className="min-w-0"><dt className="passport-label text-muted-foreground">{label}</dt><dd className="type-caption mt-2">{value}</dd></div>)}
      </dl>
      <div className="mt-5 flex items-center gap-3"><Sparkles className="size-4 shrink-0 text-gold" aria-hidden="true" /><div className="min-w-0"><p className="passport-label text-muted-foreground">Passport identification</p><p className="type-caption mt-1 break-all tracking-wider">{passport.id}</p></div></div>
      <p className="type-caption mt-5 text-muted-foreground">Illustrative sample information. Not proof of authenticity, origin, artisan identity or GI certification.</p>
    </div>
  </>;
}
