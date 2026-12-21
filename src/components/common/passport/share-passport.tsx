import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDemoPassportPath } from "@/lib/authenticity-demo";
import type { DemoPassport } from "@/data/passport";

export function SharePassport({ passport }: { passport: DemoPassport }) {
  const [message, setMessage] = useState("");
  const [manualUrl, setManualUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  async function share() {
    setSharing(true); setMessage(""); setManualUrl("");
    const url = new URL(getDemoPassportPath(passport.id), window.location.origin).href;
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: `${passport.craft} — Demo Digital Craft Passport`, text: "An illustrative CraftViraasat passport, not proof of authenticity.", url });
          setMessage("Demonstration passport shared."); return;
        } catch (error) {
          if (typeof error === "object" && error !== null && "name" in error && error.name === "AbortError") return;
        }
      }
      try { await navigator.clipboard.writeText(url); setMessage("Demonstration passport link copied."); }
      catch { setManualUrl(url); setMessage("Copy the demonstration link below."); }
    } finally { setSharing(false); }
  }
  return <div><Button variant="outline" onClick={share} disabled={sharing} className="w-full"><Share2 aria-hidden="true" />{sharing ? "Sharing…" : "Share Passport"}</Button>
    <p role="status" className="type-caption mt-2 text-muted-foreground">{message}</p>
    {manualUrl && <label className="type-caption block text-muted-foreground">Demonstration passport link<input readOnly value={manualUrl} onFocus={(event) => event.currentTarget.select()} className="mt-2 w-full rounded-sm border border-input bg-background p-3 text-foreground" /></label>}
  </div>;
}
