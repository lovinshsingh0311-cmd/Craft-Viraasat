import { motion } from "framer-motion";
import { useMemo } from "react";

import { stagger, textReveal, viewport } from "@/animations";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** Reveal word by word, or character by character for short display lines. */
  by?: "word" | "char";
  delay?: number;
  interval?: number;
  trigger?: "view" | "mount";
  /** Words set in the italic accent style. Punctuation is ignored when matching. */
  accentWords?: readonly string[];
}

const mask = "inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] pt-[0.06em] -mt-[0.06em] align-bottom";

function bare(word: string) {
  return word.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
}

/**
 * Masked line reveal. Screen readers get the plain sentence once; the
 * animated pieces are hidden from them.
 */
export function TextReveal({
  text,
  as: Tag = "span",
  className,
  by = "word",
  delay = 0,
  interval,
  trigger = "view",
  accentWords,
}: TextRevealProps) {
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const step = interval ?? (by === "char" ? stagger.tight / 2 : stagger.tight * 1.4);
  const container = useMemo(() => textReveal.container(step, delay), [step, delay]);
  const accents = useMemo(() => new Set((accentWords ?? []).map(bare)), [accentWords]);

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        variants={container}
        initial="hidden"
        {...(trigger === "mount"
          ? { animate: "visible" }
          : { whileInView: "visible", viewport: { ...viewport, amount: 0.4 } })}
      >
        {words.map((word, index) => {
          const accent = accents.has(bare(word));
          return (
            <span key={`${word}-${index}`}>
              {by === "char" ? (
                <span className="inline-block whitespace-nowrap">
                  {Array.from(word).map((char, charIndex) => (
                    <span key={charIndex} className={mask}>
                      <motion.span
                        className={cn("inline-block", accent && "text-gold italic")}
                        variants={textReveal.item}
                      >
                        {char}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ) : (
                <span className={mask}>
                  <motion.span
                    className={cn("inline-block", accent && "text-gold italic pr-[0.06em]")}
                    variants={textReveal.item}
                  >
                    {word}
                  </motion.span>
                </span>
              )}
              {index < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
