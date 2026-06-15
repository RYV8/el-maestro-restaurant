import { cn } from "@/lib/utils";

type AdinkraDividerProps = {
  className?: string;
};

/**
 * Decorative adinkra-inspired separator (Nyame Dua simplified): a square with
 * a central cross. Pure decoration, hidden from assistive tech.
 */
export function AdinkraDivider({ className }: AdinkraDividerProps) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("inline-block text-[var(--color-accent-secondary)]", className)}
    >
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 12h18" />
      <path d="M12 3v18" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
