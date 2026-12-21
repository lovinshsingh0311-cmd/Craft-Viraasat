import { Link } from "@tanstack/react-router";
import { Fingerprint, ArrowUpRight, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DemoPassport } from "@/data/passport";

export function VerificationResult({ passport, onReset }: { passport: DemoPassport; onReset: () => void }) {
  return <div><div className="mb-6 flex size-16 items-center justify-center rounded-full border border-gold/35 bg-gold/5"><Fingerprint className="size-8 text-gold" strokeWidth={1.25} aria-hidden="true" /></div>
    <Badge className="mb-5">Demo Verification</Badge><h3 className="type-heading">A story worth preserving.</h3>
    <p role="status" className="type-body mt-4 text-muted-foreground">Your demonstration passport is ready. This is a predefined Banarasi Silk example, not a finding about your uploaded photograph.</p>
    <dl className="mt-7 divide-y divide-border border-y border-border">{[["Craft", passport.craft], ["Region", passport.region], ["Craft category", passport.category], ["Craft identity", passport.identity], ["Material", passport.material]].map(([label, value]) => <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 py-4"><dt className="type-caption text-muted-foreground">{label}</dt><dd className="type-caption">{value}</dd></div>)}</dl>
    <p className="type-caption mt-5 text-muted-foreground">No independent authentication, material testing, artisan verification or GI certification has taken place.</p>
    <div className="mt-7 flex flex-col gap-3"><Button asChild><Link to="/collections/$craftId" params={{ craftId: passport.craftId }}>Explore This Craft<ArrowUpRight aria-hidden="true" /></Link></Button><Button variant="outline" onClick={onReset}><RotateCcw aria-hidden="true" />Verify Another Craft</Button></div>
  </div>;
}
