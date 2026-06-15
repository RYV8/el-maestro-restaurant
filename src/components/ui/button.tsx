import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-accent)] text-[var(--color-surface)] shadow-sm hover:-translate-y-0.5 hover:bg-[#74191e] hover:shadow-md",
        secondary:
          "bg-[var(--color-accent-secondary)] text-[var(--color-primary)] shadow-sm hover:-translate-y-0.5 hover:bg-[#c99b34] hover:shadow-md",
        outline:
          "border border-[var(--color-subtle)] bg-[var(--color-surface)]/75 text-[var(--color-primary)] hover:-translate-y-0.5 hover:bg-[var(--color-surface)]",
        outlineLight:
          "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/20",
        ghost: "bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-subtle)]/40",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
