"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

type WhatsAppFABProps = {
  /** Scroll offset in pixels after which the FAB appears. */
  revealAfter?: number;
  href?: string;
};

export function WhatsAppFAB({
  revealAfter = 300,
  href = RESERVATION_TEMPLATE_HREF,
}: WhatsAppFABProps) {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > revealAfter;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [revealAfter]);

  useEffect(() => {
    if (!visible) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setTimeout(() => setPulse(true), 3000);
    const stop = window.setTimeout(() => setPulse(false), 5000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(stop);
    };
  }, [visible]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Réserver sur WhatsApp"
      title="Réserver sur WhatsApp"
      className={`fixed right-5 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-secondary)] text-[var(--color-primary)] shadow-[var(--shadow-fab)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c99b34] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)] focus-visible:outline-none md:right-8 md:bottom-8 ${
        visible ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
      } ${pulse ? "animate-[fab-pulse_1.4s_ease-out_1]" : ""}`}
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
