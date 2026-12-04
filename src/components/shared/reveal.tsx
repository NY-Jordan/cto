"use client";

import { m, type HTMLMotionProps } from "framer-motion";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  /** Décalage vertical initial en pixels. */
  offset?: number;
}

/** Apparition progressive au défilement, une seule fois. */
export function Reveal({ delay = 0, offset = 24, children, ...props }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </m.div>
  );
}

/** Révélation de photographie : léger zoom arrière et dévoilement. */
export function PhotoReveal({ delay = 0, children, ...props }: RevealProps) {
  return (
    <m.div
      initial={{ clipPath: "inset(8% 0% 0% 0%)", scale: 1.04, opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </m.div>
  );
}
