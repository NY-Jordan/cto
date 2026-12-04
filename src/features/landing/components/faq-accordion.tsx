"use client";

import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/content";

/** Accordéon accessible (WAI-ARIA disclosure) : bouton + région, navigation clavier native. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <ul className="border-t border-navy-900">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <li key={item.id} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`faq-${item.id}-button`}
                aria-expanded={isOpen}
                aria-controls={`faq-${item.id}-panel`}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="group flex w-full items-start justify-between gap-6 py-7 text-left"
              >
                <span className={cn("text-lg font-bold tracking-tight transition-colors sm:text-xl", isOpen ? "text-brand" : "text-navy-900 group-hover:text-brand")}>
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300",
                    isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-line text-navy-900 group-hover:border-navy-900",
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`faq-${item.id}-panel`}
                  role="region"
                  aria-labelledby={`faq-${item.id}-button`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pr-14 pb-8 leading-relaxed text-muted">{item.answer}</p>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
