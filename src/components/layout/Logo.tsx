import Image from "next/image";

import { SITE_CONFIG } from "@/lib/site";

type LogoProps = {
  /** Rendered logo size in pixels (both width and height). The source PNG is
   *  square so this drives both axes. */
  size?: number;
  className?: string;
  /** When true the image is requested with `priority` (Header / hero use). */
  priority?: boolean;
};

/**
 * Brand mark for EL MAESTRO. Reads from `/brand/logo.png` so a future logo
 * refresh only requires swapping a single asset. Always paired with a visible
 * wordmark for accessibility (the image carries the `alt` attribute).
 */
export function Logo({ size = 40, className, priority = false }: LogoProps) {
  return (
    <Image
      src={SITE_CONFIG.logo}
      alt={`${SITE_CONFIG.legalName} - logo`}
      width={size}
      height={size}
      priority={priority}
      sizes={`${size}px`}
      className={className}
    />
  );
}
