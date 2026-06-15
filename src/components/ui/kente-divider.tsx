import { cn } from "@/lib/utils";

type KenteDividerProps = {
  className?: string;
};

/**
 * Decorative tricolor strip evoking a kente weave: bordeaux / gold / terracotta.
 * Pure decoration: hidden from assistive tech.
 */
export function KenteDivider({ className }: KenteDividerProps) {
  return (
    <div aria-hidden="true" className={cn("flex h-1.5 w-full", className)}>
      <div className="flex-1 bg-[var(--color-accent)]" />
      <div className="flex-1 bg-[var(--color-accent-secondary)]" />
      <div className="flex-1 bg-[var(--color-terracotta)]" />
    </div>
  );
}
