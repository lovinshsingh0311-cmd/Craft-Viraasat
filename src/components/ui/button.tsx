import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/* The hover "fill" rises from the bottom edge through the ::before layer. */
const fill =
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-cinematic hover:before:scale-y-100";

const buttonVariants = cva(
  "type-button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full whitespace-nowrap transition-[color,background-color,border-color,transform] duration-500 ease-cinematic focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-cinematic hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        default: cn(
          "bg-primary text-primary-foreground before:bg-foreground hover:text-background",
          fill,
        ),
        outline: cn(
          "border border-foreground/25 text-foreground before:bg-foreground hover:border-foreground hover:text-background",
          fill,
        ),
        secondary: cn(
          "bg-secondary text-secondary-foreground before:bg-accent",
          fill,
        ),
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "h-auto rounded-none px-0 text-foreground underline-offset-8 hover:text-gold hover:underline",
      },
      size: {
        default: "h-11 px-6",
        xs: "h-7 gap-1 px-3 text-[0.65rem] [&_svg]:size-3",
        sm: "h-9 px-4",
        lg: "h-13 px-8",
        icon: "h-11 w-11",
        "icon-xs": "h-7 w-7 [&_svg]:size-3",
        "icon-sm": "h-9 w-9",
        "icon-lg": "h-13 w-13",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
