type MapsEmbedProps = {
  /** Google Maps embed URL (must start with `https://www.google.com/maps/embed`). */
  src?: string;
  /** Accessible iframe title. */
  title: string;
  /** Optional className passthrough. */
  className?: string;
};

const DEFAULT_EMBED =
  "https://www.google.com/maps/embed/v1/place?key=&q=Carrefour+Houeto+Abomey-Calavi+Benin";

/**
 * Hardened Google Maps iframe.
 *
 * - `sandbox` only grants `allow-scripts`, `allow-same-origin`, `allow-popups`
 *   (NO `allow-forms`, NO `allow-top-navigation`).
 * - `loading="lazy"` defers the third-party JS to first scroll.
 * - `referrerPolicy="strict-origin-when-cross-origin"` keeps the path private.
 *
 * If a future audit re-evaluates Google's data collection, swap the `src`
 * for an OpenStreetMap embed without touching the rest of the page.
 */
export function MapsEmbed({ src = DEFAULT_EMBED, title, className }: MapsEmbedProps) {
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      sandbox="allow-scripts allow-same-origin allow-popups"
      className={
        className ??
        "h-96 w-full border border-[var(--color-subtle)] bg-[var(--color-surface)] shadow-sm"
      }
    />
  );
}
