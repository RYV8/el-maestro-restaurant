"use client";

import { Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { Logo } from "@/components/layout/Logo";
import { NAV_ITEMS } from "@/data/nav";
import { SITE_CONFIG } from "@/lib/site";
import { QUICK_WHATSAPP_HREF } from "@/lib/whatsapp";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const labelId = useId();

  const close = useCallback(() => setOpen(false), []);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Focus trap + Escape close
  useEffect(() => {
    if (!open || !panelRef.current) return;

    const panel = panelRef.current;
    const focusables = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Return focus to trigger after close
  useEffect(() => {
    if (!open) {
      triggerRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        aria-controls={labelId}
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:outline-none md:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          className="fixed inset-0 z-50 md:hidden"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Fermer le menu"
            onClick={close}
            className="absolute inset-0 bg-[var(--color-ink)]/72 backdrop-blur-sm"
          />
          <div
            ref={panelRef}
            id={labelId}
            className="absolute inset-y-0 right-0 flex w-72 max-w-[88vw] flex-col gap-6 bg-[var(--color-ink)] p-6 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <span id={labelId} className="flex items-center gap-3">
                <Logo size={36} className="h-9 w-9" />
                <span className="font-display text-2xl font-bold tracking-tight">
                  {SITE_CONFIG.name}
                </span>
              </span>
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="rounded-md px-3 py-3 text-base font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:outline-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-6">
              <a
                href={QUICK_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent-secondary)] px-5 py-3 text-sm font-bold text-[var(--color-primary)] transition-colors hover:bg-[#c99b34]"
              >
                <MessageCircle className="h-4 w-4" />
                Réserver sur WhatsApp
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneCompact}`}
                onClick={close}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                Appeler
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
