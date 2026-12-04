"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { Photo } from "@/components/shared/photo";
import { cn } from "@/lib/utils";
import type { Sector } from "@/types/content";

/**
 * Liste typographique des secteurs ; la photographie associée change au survol / focus.
 * Sur mobile : bandeau photographique défilant horizontalement.
 */
export function SectorsShowcase({ sectors }: { sectors: Sector[] }) {
  const [active, setActive] = useState(0);
  const current = sectors[active];

  return (
    <>
      {/* Mobile & tablette */}
      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
        {sectors.map((sector, index) => (
          <li key={sector.id} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
            <div className="relative aspect-[4/5]">
              <Photo photo={sector.photo} tone="navy" compact sizes="80vw" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono text-[0.68rem] text-brand-bright">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-xl font-bold leading-tight">{sector.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{sector.note}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {sectors.map((sector, index) => {
            const isActive = index === active;
            return (
              <li key={sector.id} className="border-b border-white/10 first:border-t">
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  className="group flex w-full items-baseline gap-6 py-5 text-left"
                >
                  <span className={cn("w-8 font-mono text-xs transition-colors", isActive ? "text-brand-bright" : "text-white/35")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-[clamp(1.5rem,2.4vw,2.4rem)] font-bold tracking-tight transition-all duration-500 ease-[var(--ease-editorial)]",
                      isActive ? "translate-x-2 text-white" : "text-white/35 group-hover:text-white/70",
                    )}
                  >
                    {sector.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="lg:col-span-5">
          <div className="sticky top-32">
            <div className="relative aspect-[4/5] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Photo photo={current.photo} tone="navy" sizes="38vw" className="absolute inset-0" />
                </m.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex gap-6 border-l border-brand-bright pl-6" aria-live="polite">
              <div>
                <p className="text-lg font-bold">{current.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{current.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
