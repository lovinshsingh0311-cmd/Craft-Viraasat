import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { duration, ease, heroMotion } from "@/animations";
import { CartControl } from "@/components/common/cart-preview";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navLinkClass } from "@/components/layout/nav-link";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { primaryAction, primaryNavigation } from "@/data/navigation";
import { site } from "@/data/site";
import { useScrollHeader } from "@/hooks/use-scroll-header";
import { activeNavigationLabel } from "@/lib/navigation-active";
import { cn } from "@/lib/utils";

/** Fixed site navigation: clears on scroll down, returns on scroll up. */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const onOpening = location.pathname === "/";
  const active = activeNavigationLabel(location.pathname, location.hash);
  const { scrolled, hidden, reveal } = useScrollHeader({ locked: menuOpen });

  return (
    <>
      <motion.header
        onFocusCapture={reveal}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: duration.base, ease: ease.cinematic }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-700 ease-cinematic",
          scrolled && "site-header-compact",
          scrolled || !onOpening
            ? "border-border bg-background/80 backdrop-blur-md"
            : "hero-chrome border-transparent",
        )}
      >
        <div className="container-page grid site-header-row grid-cols-[minmax(0,1fr)_auto] items-center gap-4 xl:grid-cols-[1fr_auto_1fr]">
          <Link to="/" aria-label={`${site.name} home`} className="min-w-0 justify-self-start">
            <FadeIn delay={heroMotion.brand} direction="none">
              <Logo />
            </FadeIn>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-5">
              {primaryNavigation.map((item) => (
                <li key={item.label}>
                  <Link
                    {...item.link}
                    activeProps={{}}
                    aria-current={active === item.label ? "page" : undefined}
                    className={navLinkClass}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-3 justify-self-end">
            <ThemeToggle />
            <CartControl />
            <Button asChild variant="outline" className="hidden xl:inline-flex">
              <Link {...primaryAction.link}>{primaryAction.label}</Link>
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border transition-colors duration-500 ease-cinematic hover:border-gold hover:text-gold xl:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNav open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
