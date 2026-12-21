import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { NewsletterSignup } from "@/components/common/newsletter-signup";
import { navLinkClass } from "@/components/layout/nav-link";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { primaryNavigation } from "@/data/navigation";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="footer-stage border-t border-border bg-background text-foreground">
      <div className="container-page section-y-sm">
        <FadeIn>
          <p className="type-display max-w-5xl">
            Made by hand. <span className="text-gold italic">Kept</span> for generations.
          </p>
        </FadeIn>
        <div className="mt-14 grid gap-(--grid-gap) border-t border-border py-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="max-w-md">
            <p className="type-label text-gold">A living inheritance</p>
            <p className="type-subheading mt-6">
              Preserving traditions. Empowering artisans. Connecting heritage with the world.
            </p>
            <p className="type-body mt-5 text-muted-foreground">
              Celebrating the knowledge held in Uttar Pradesh’s workshops, and the patient hands
              that carry it forward.
            </p>
          </div>
          <NewsletterSignup />
        </div>
        <div className="grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="type-caption mt-5 max-w-xs text-muted-foreground">{site.description}</p>
            <p className="type-label mt-6 text-gold">{site.programme}</p>
          </div>
          <nav aria-label="Footer explore">
            <h2 className="type-label text-gold">Explore</h2>
            <ul className="mt-5 space-y-1">
              {primaryNavigation
                .filter((item) => item.label !== "About")
                .map((item) => (
                  <li key={item.label}>
                    <Link {...item.link} className={navLinkClass}>
                      {item.label === "Explore"
                        ? "Discover Crafts"
                        : item.label === "Artisans"
                          ? "Artisan Stories"
                          : item.label === "Authenticity"
                            ? "Authenticity Verifier"
                            : item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
          <nav aria-label="Footer information">
            <h2 className="type-label text-gold">Information</h2>
            <ul className="mt-5 space-y-1">
              <li>
                <Link to="/about" className={navLinkClass}>
                  About CraftViraasat
                </Link>
              </li>
              <li>
                <Link to="/about" hash="mission" className={navLinkClass}>
                  Our Mission
                </Link>
              </li>
              <li>
                <Link to="/" hash="heritage" className={navLinkClass}>
                  ODOP Heritage
                </Link>
              </li>
              <li>
                <Link to="/about" hash="contact" className={navLinkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="type-label text-gold">Connect</h2>
            <a
              href={`mailto:${site.email}`}
              className="type-caption mt-5 flex min-h-11 items-center gap-2 break-all text-foreground/80 hover:text-gold"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              Email
            </a>
            <p className="type-caption mt-3 text-muted-foreground">
              Official social channels will be added when available.
            </p>
          </div>
        </div>
        <div className="type-caption mt-14 grid gap-6 border-t border-border pt-7 lg:grid-cols-[1fr_auto]">
          <div>
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p className="mt-2 text-muted-foreground">
              Celebrating the craftsmanship and cultural heritage of Uttar Pradesh.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-gold">
              Terms and Conditions
            </Link>
            <Button
              variant="ghost"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                });
                document.getElementById("main")?.focus({ preventScroll: true });
              }}
            >
              Back to Top <ArrowUp aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
