import { linkOptions } from "@tanstack/react-router";

/**
 * Primary navigation. Each entry is a type-checked link, so a route must
 * exist before it can be listed here. Add new pages as they are built.
 */
export const primaryNavigation = [
  { label: "Explore", link: linkOptions({ to: "/", hash: "crafts" }) },
  { label: "Marketplace", link: linkOptions({ to: "/marketplace" }) },
  { label: "Authenticity", link: linkOptions({ to: "/", hash: "authenticity" }) },
  { label: "Artisans", link: linkOptions({ to: "/artisans" }) },
  { label: "About", link: linkOptions({ to: "/about" }) },
] as const;

export const primaryAction = {
  label: "Verify a Craft",
  link: linkOptions({ to: "/", hash: "authenticity" }),
} as const;
