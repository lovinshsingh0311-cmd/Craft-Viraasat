import { StaggerContainer, StaggerItem } from "@/components/motion";
import type { ProvenanceRecord } from "@/data/passport";

export function ProvenanceTimeline({ records }: { records: readonly ProvenanceRecord[] }) {
  return <StaggerContainer as="ol" trigger="mount" className="mt-6">
    {records.map((record, index) => <StaggerItem as="li" key={record.title} className="provenance-stop relative grid grid-cols-[auto_minmax(0,1fr)] gap-4 pb-7 last:pb-0">
      <span className="relative z-10 flex size-7 items-center justify-center rounded-full border border-gold/40 bg-card font-serif text-sm text-gold" aria-hidden="true">{index + 1}</span>
      <div><p className="passport-label text-gold">{record.date}</p><h4 className="mt-1 font-serif text-xl">{record.title}</h4><p className="type-caption mt-2 text-muted-foreground">{record.description}</p></div>
    </StaggerItem>)}
  </StaggerContainer>;
}
