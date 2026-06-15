"use client";

import type { HTMLAttributes, ReactNode } from "react";

import { useReveal } from "@/lib/use-reveal";

type RevealOnScrollProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function RevealOnScroll({ children, className, ...rest }: RevealOnScrollProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>();
  const cls = ["reveal-on-scroll", revealed ? "is-revealed" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div ref={ref} className={cls} {...rest}>
      {children}
    </div>
  );
}
