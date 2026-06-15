"use client";

import { useEffect, useState } from "react";

type OpenNowBadgeProps = {
  /** HH:MM 24h opening time. */
  openTime?: string;
  /** HH:MM 24h closing time. */
  closeTime?: string;
  /** IANA timezone string. Defaults to Benin (Africa/Porto-Novo, UTC+1). */
  timezone?: string;
  className?: string;
};

function parseHm(value: string): { h: number; m: number } {
  const [rawH, rawM] = value.split(":");
  const h = rawH ? Number.parseInt(rawH, 10) : 0;
  const m = rawM ? Number.parseInt(rawM, 10) : 0;
  return { h: Number.isFinite(h) ? h : 0, m: Number.isFinite(m) ? m : 0 };
}

function isOpenNow(
  date: Date,
  open: { h: number; m: number },
  close: { h: number; m: number },
  timezone: string,
): boolean {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: timezone,
  });
  const parts = formatter.formatToParts(date);
  const hour = Number.parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  const minute = Number.parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);
  const now = hour * 60 + minute;
  const start = open.h * 60 + open.m;
  const end = close.h * 60 + close.m;
  return now >= start && now < end;
}

export function OpenNowBadge({
  openTime = "08:00",
  closeTime = "21:00",
  timezone = "Africa/Porto-Novo",
  className,
}: OpenNowBadgeProps) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const open = parseHm(openTime);
    const close = parseHm(closeTime);
    const compute = () => setOpen(isOpenNow(new Date(), open, close, timezone));
    compute();
    const interval = window.setInterval(compute, 60_000);
    return () => window.clearInterval(interval);
  }, [openTime, closeTime, timezone]);

  // Avoid hydration mismatch: render a neutral label during SSR / first paint.
  const label = open === null ? "Horaires" : open ? "Ouvert" : "Fermé";
  const dotCls = open === false ? "bg-[var(--color-accent)]" : "bg-emerald-500";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className ?? ""}`}
      suppressHydrationWarning
    >
      <span aria-hidden="true" className={`relative inline-flex h-2 w-2 rounded-full ${dotCls}`}>
        {open ? (
          <span className="absolute inset-0 inline-flex animate-[blink_1.6s_ease-in-out_infinite] rounded-full bg-emerald-500/60" />
        ) : null}
      </span>
      {label}
    </span>
  );
}
