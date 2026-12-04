"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type AnalyticsEventMap, type AnalyticsEventName } from "@/lib/analytics";

type TrackedLinkProps<E extends AnalyticsEventName> = ComponentProps<typeof Link> & {
  event: E;
  payload: AnalyticsEventMap[E];
};

/** Lien qui émet un événement analytics au clic — utilisable depuis un Server Component. */
export function TrackedLink<E extends AnalyticsEventName>({ event, payload, onClick, ...props }: TrackedLinkProps<E>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track(event, payload);
        onClick?.(e);
      }}
    />
  );
}
