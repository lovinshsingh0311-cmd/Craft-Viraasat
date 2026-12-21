import { useId, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PassportSurface, PassportExpansion } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { PassportFront } from "./passport-front";
import { PassportDetails } from "./passport-details";
import { SharePassport } from "./share-passport";
import type { DemoPassport } from "@/data/passport";

export function DigitalPassport({ passport, defaultExpanded = false, priority = false }: { passport: DemoPassport; defaultExpanded?: boolean; priority?: boolean }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const id = useId();
  return <PassportSurface>
    <PassportFront passport={passport} priority={priority} />
    <div className="px-6 pb-6 sm:px-8"><Button variant="secondary" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} aria-controls={id} className="w-full">{expanded ? "Hide Full Provenance" : "View Full Provenance"}{expanded ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}</Button></div>
    <PassportExpansion open={expanded} id={id}><PassportDetails passport={passport} /></PassportExpansion>
    <div className="border-t border-gold/25 px-6 py-6 sm:px-8"><SharePassport passport={passport} /><p className="type-caption mt-1 text-muted-foreground">Shares this public sample only. Your photograph is not saved or included.</p></div>
  </PassportSurface>;
}
