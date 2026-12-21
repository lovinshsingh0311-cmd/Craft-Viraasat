import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "type-label inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.62rem] transition-colors",
  {
    variants: {
      variant: {
        default: "border-gold/45 bg-transparent text-gold",
        solid: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        terracotta: "border-transparent bg-terracotta text-ivory",
        indigo: "border-transparent bg-indigo text-indigo-foreground",
        /* For use on top of photography, in either theme. */
        overlay: "border-ivory/25 bg-charcoal/55 text-ivory backdrop-blur-md",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-border text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
