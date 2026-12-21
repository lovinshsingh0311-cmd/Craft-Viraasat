import { cn } from "@/lib/utils";

/** Shared look for text navigation links: a gold rule draws in on hover. */
export const navLinkClass = cn(
  "type-label relative py-2 text-foreground/80 transition-colors duration-500 ease-cinematic hover:text-foreground",
  "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-cinematic",
  "aria-[current=page]:text-gold aria-[current=page]:after:scale-x-100 hover:after:origin-left hover:after:scale-x-100 focus-visible:after:scale-x-100",
);
