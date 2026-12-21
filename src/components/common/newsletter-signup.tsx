import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { z } from "zod";

const emailSchema = z.email();
/** Deliberately local: no address is stored or submitted to a mailing service. */
export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "demo">("idle");
  function submit(event: FormEvent) {
    event.preventDefault();
    setStatus(emailSchema.safeParse(email.trim()).success ? "demo" : "invalid");
  }
  return (
    <div>
      <h2 className="type-heading">
        Stories worth <span className="text-gold italic">preserving.</span>
      </h2>
      <p className="type-body mt-5 max-w-xl text-muted-foreground">
        Discover remarkable crafts, artisan stories and the living heritage of Uttar Pradesh.
      </p>
      <form noValidate onSubmit={submit} className="mt-7" aria-label="Newsletter demonstration">
        <label htmlFor="newsletter-email" className="type-label">
          Email address
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setStatus("idle");
            }}
            aria-invalid={status === "invalid"}
            aria-describedby="newsletter-feedback newsletter-disclosure"
            className="min-h-12 min-w-0 flex-1"
            placeholder="Your email address"
          />
          <Button type="submit" size="lg">
            Subscribe
          </Button>
        </div>
        <p
          id="newsletter-feedback"
          role={status === "invalid" ? "alert" : "status"}
          className="type-caption mt-3 min-h-5 text-gold"
        >
          {status === "invalid"
            ? "Enter a valid email address to try the demonstration."
            : status === "demo"
              ? "Demo complete. Your email was not saved or subscribed to a mailing list."
              : ""}
        </p>
        <p id="newsletter-disclosure" className="type-caption mt-2 text-muted-foreground">
          Frontend demonstration only. No emails are sent and no address is stored.
        </p>
      </form>
    </div>
  );
}
