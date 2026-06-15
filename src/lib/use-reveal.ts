"use client";

import { useEffect, useRef, useState } from "react";

type UseRevealOptions = {
  /** IntersectionObserver threshold. Defaults to 0.12. */
  threshold?: number;
  /** Margin around root. Defaults to "0px 0px -10% 0px". */
  rootMargin?: string;
  /** When true, the observer disconnects after the first reveal. Defaults true. */
  once?: boolean;
};

/**
 * Lightweight IntersectionObserver hook used to gate enter animations on
 * scroll. Honors `prefers-reduced-motion`: if the user opted out, the hook
 * reveals immediately and never starts an observer.
 */
export function useReveal<T extends Element = HTMLElement>({
  threshold = 0.12,
  rootMargin = "0px 0px -10% 0px",
  once = true,
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setRevealed(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, revealed } as const;
}
