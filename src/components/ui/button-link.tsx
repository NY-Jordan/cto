"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";
import { buttonClasses, TrailingIcon, type CommonProps } from "./button";

interface ButtonLinkProps extends CommonProps, ComponentProps<typeof Link> {
  /** Suivi de conversion : nom du CTA et emplacement dans la page. */
  trackAs?: { cta: string; location: string };
}

export function ButtonLink({ variant, size, trailingIcon, trackAs, className, children, onClick, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={buttonClasses({ variant, size, className })}
      onClick={(event) => {
        if (trackAs) track("cta_click", trackAs);
        onClick?.(event);
      }}
      {...props}
    >
      {children}
      {trailingIcon && <TrailingIcon>{trailingIcon}</TrailingIcon>}
    </Link>
  );
}
