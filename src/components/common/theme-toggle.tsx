import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

/** Switches between the dark and light themes. */
export function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch colour theme"
      className={cn(
        "flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-500 ease-cinematic hover:border-gold hover:text-gold",
        className,
      )}
    >
      {/* Both icons render; the theme class decides which shows, so server and browser agree. */}
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}
