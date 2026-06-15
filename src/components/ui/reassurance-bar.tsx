import type { ReactNode } from "react";

import type { QuickInfo } from "@/data/quick-infos";

type ReassuranceBarProps = {
  items: QuickInfo[];
  /**
   * Visual treatment.
   * - "light" renders on canvas (default for in-page sections).
   * - "dark" renders on dark hero backdrops.
   */
  tone?: "light" | "dark";
  className?: string;
  /**
   * Optional slot rendered below the value of a specific card, keyed by the
   * card label. Useful e.g. to inject an "Open now" live badge in the hours card.
   */
  slots?: Record<string, ReactNode>;
};

export function ReassuranceBar({ items, tone = "light", className, slots }: ReassuranceBarProps) {
  const cardCls =
    tone === "dark"
      ? "border-white/12 bg-[var(--color-ink)]/90 text-white shadow-lg backdrop-blur-md"
      : "border-[var(--color-subtle)] bg-[var(--color-surface)]/95 text-[var(--color-primary)] shadow-sm";
  const labelCls = tone === "dark" ? "text-white/72" : "text-[var(--color-muted-stronger)]";
  const valueCls = tone === "dark" ? "text-white" : "text-[var(--color-primary)]";

  const cards = items.map(({ icon: Icon, label, value, href }) => {
    const slot = slots?.[label];
    const inner = (
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-secondary)] text-[var(--color-primary)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className={`text-xs font-semibold tracking-wider uppercase ${labelCls}`}>{label}</p>
          <p className={`mt-1 truncate text-base font-semibold ${valueCls}`}>{value}</p>
          {slot ? <div className={`mt-1 text-xs font-semibold ${labelCls}`}>{slot}</div> : null}
        </div>
      </div>
    );

    const baseCls = `border p-5 ${cardCls}`;

    if (href) {
      const external = href.startsWith("http");
      return (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`${baseCls} block transition-colors hover:bg-[var(--color-canvas)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:outline-none`}
        >
          {inner}
        </a>
      );
    }
    return (
      <div key={label} className={baseCls}>
        {inner}
      </div>
    );
  });

  return <div className={`grid gap-3 md:grid-cols-4 ${className ?? ""}`}>{cards}</div>;
}
