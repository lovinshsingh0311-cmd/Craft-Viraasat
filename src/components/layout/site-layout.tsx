import type { ReactNode } from "react";

import { CartPreview } from "@/components/common/cart-preview";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CustomCursor, PageTransition, ScrollProgress } from "@/components/motion";

/** The frame every page sits in: progress bar, header, page transition, footer. */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="type-button sr-only z-[80] rounded-full bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-hidden">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter />
      <CartPreview />
    </>
  );
}
