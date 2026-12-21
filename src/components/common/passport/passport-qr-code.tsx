import { Link } from "@tanstack/react-router";
import { QrCode, ArrowUpRight } from "lucide-react";
import type { DemoPassport } from "@/data/passport";

/** Deliberately decorative; the adjacent link is the actual reference. */
export function PassportQRCode({ passport }: { passport: DemoPassport }) {
  return <div className="mt-8 flex items-center gap-4 border-t border-gold/20 pt-6">
    <QrCode className="size-16 shrink-0 rounded-sm border border-gold/30 p-2 text-gold" aria-hidden="true" strokeWidth={1} />
    <div><p className="passport-label text-gold">Digital Passport Reference</p><p className="type-caption mt-1 text-muted-foreground">Decorative QR placeholder · not scannable</p><Link to="/passports/$passportId" params={{ passportId: passport.id }} className="type-caption mt-2 inline-flex min-h-11 items-center gap-2 text-gold underline underline-offset-4">Open the demonstration reference<ArrowUpRight className="size-3" aria-hidden="true" /></Link></div>
  </div>;
}
