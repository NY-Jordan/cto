import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Variant = "primary" | "secondary" | "ghost" | "inverse" | "outline-inverse";
export type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-editorial)] disabled:pointer-events-none disabled:opacity-60 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:text-brand",
  inverse: "bg-white text-navy-900 hover:bg-brand-soft",
  "outline-inverse": "border border-white/25 text-white hover:border-white hover:bg-white hover:text-navy-900",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-[0.95rem]",
};

export function buttonClasses({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Icône placée après le libellé, animée au survol. */
  trailingIcon?: ReactNode;
}

export function Button({ variant, size, trailingIcon, className, children, ...props }: CommonProps & ComponentProps<"button">) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {trailingIcon && <TrailingIcon>{trailingIcon}</TrailingIcon>}
    </button>
  );
}

export function TrailingIcon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="inline-flex transition-transform duration-300 ease-[var(--ease-editorial)] group-hover/btn:translate-x-1">
      {children}
    </span>
  );
}
