import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { duration, ease } from "@/animations";
import { cn } from "@/lib/utils";

interface OverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Announced to screen readers; shown as the heading in the "modal" variant. */
  title: string;
  description?: string;
  /** "modal" is a centred panel, "fullscreen" covers the window (menus, viewers). */
  variant?: "modal" | "fullscreen";
  children: ReactNode;
  className?: string;
}

/**
 * Foundation for every modal, menu and full-screen layer. Handles focus
 * trapping, Escape, scroll locking and the open / close motion.
 */
export function Overlay({
  open,
  onOpenChange,
  title,
  description,
  variant = "modal",
  children,
  className,
}: OverlayProps) {
  const fullscreen = variant === "fullscreen";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.base, ease: ease.smooth }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              {...(description ? {} : { "aria-describedby": undefined })}
            >
              <motion.div
                className={cn(
                  "fixed z-50 bg-background text-foreground outline-hidden",
                  fullscreen
                    ? "inset-0 overflow-y-auto"
                    : "top-1/2 left-1/2 max-h-[85svh] w-[min(92vw,36rem)] overflow-y-auto rounded-xl border border-border p-8 shadow-lift",
                  className,
                )}
                initial={
                  fullscreen
                    ? { opacity: 0, y: "-4%" }
                    : { opacity: 0, x: "-50%", y: "-46%", scale: 0.97 }
                }
                animate={
                  fullscreen ? { opacity: 1, y: "0%" } : { opacity: 1, x: "-50%", y: "-50%", scale: 1 }
                }
                exit={
                  fullscreen
                    ? { opacity: 0, y: "-4%" }
                    : { opacity: 0, x: "-50%", y: "-46%", scale: 0.97 }
                }
                transition={{ duration: duration.base, ease: ease.cinematic }}
              >
                <Dialog.Title className={fullscreen ? "sr-only" : "type-subheading pr-10"}>
                  {title}
                </Dialog.Title>
                {description ? (
                  <Dialog.Description
                    className={fullscreen ? "sr-only" : "type-body mt-3 text-muted-foreground"}
                  >
                    {description}
                  </Dialog.Description>
                ) : null}
                {children}
                <Dialog.Close
                  className={cn(
                    "absolute flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-500 ease-cinematic hover:border-gold hover:text-gold",
                    fullscreen ? "top-[1.1rem] right-(--gutter)" : "top-5 right-5",
                  )}
                >
                  <X className="size-4" aria-hidden="true" />
                  <span className="sr-only">Close</span>
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
