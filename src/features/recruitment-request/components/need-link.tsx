"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";
import type { RecruitmentNeed } from "@/types/content";
import { dispatchPrefill, requestHref } from "../prefill";

/** Lien vers le formulaire entreprise avec le besoin pré-sélectionné. */
export function NeedLink({ need, location, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { need: RecruitmentNeed; location: string }) {
  return (
    <Link
      href={requestHref(need)}
      scroll={false}
      onClick={(event) => {
        track("cta_click", { cta: `besoin-${need}`, location });
        if (window.location.pathname === "/") {
          event.preventDefault();
          dispatchPrefill(need);
          document.getElementById("demande-recrutement")?.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", "#demande-recrutement");
        }
        onClick?.(event);
      }}
      {...props}
    />
  );
}
