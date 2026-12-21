import { Link, useLocation } from "@tanstack/react-router";

import { StaggerContainer, StaggerItem } from "@/components/motion";
import { activeNavigationLabel } from "@/lib/navigation-active";
import { Logo } from "@/components/common/logo";
import { Overlay } from "@/components/common/overlay";
import { Button } from "@/components/ui/button";
import { primaryAction, primaryNavigation } from "@/data/navigation";
import { site } from "@/data/site";

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Full-screen menu for phones and tablets. */
export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const location = useLocation();
  const active = activeNavigationLabel(location.pathname, location.hash);
  const close = () => onOpenChange(false);

  return (
    <Overlay open={open} onOpenChange={onOpenChange} title="Menu" variant="fullscreen">
      <div className="container-page flex min-h-dvh flex-col pb-10">
        <div className="flex h-(--header-h) items-center">
          <Logo />
        </div>

        <nav aria-label="Primary" className="flex flex-1 flex-col justify-center">
          <StaggerContainer as="ul" trigger="mount" className="flex flex-col">
            {primaryNavigation.map((item, index) => (
              <StaggerItem as="li" key={item.label} className="border-b border-border">
                <Link
                  {...item.link}
                  activeProps={{}}
                  onClick={close}
                  aria-current={active === item.label ? "page" : undefined}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-6 py-4 aria-[current=page]:text-gold"
                >
                  <span className="type-label text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 type-heading transition-colors duration-500 group-hover:text-gold">
                    {item.label}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-8">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link {...primaryAction.link} onClick={close}>
                {primaryAction.label}
              </Link>
            </Button>
          </div>
        </nav>

        <p className="type-caption text-muted-foreground">
          {site.programme} · {site.region}
        </p>
      </div>
    </Overlay>
  );
}
