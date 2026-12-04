"use client";

import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";

type Channel = "phone" | "whatsapp" | "email";

const events = { phone: "phone_click", whatsapp: "whatsapp_click", email: "email_click" } as const;

/** Lien téléphone / WhatsApp / email avec suivi de conversion. */
export function ContactLink({ channel, location, onClick, ...props }: ComponentProps<"a"> & { channel: Channel; location: string }) {
  return (
    <a
      {...props}
      {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(event) => {
        track(events[channel], { location });
        onClick?.(event);
      }}
    />
  );
}
