"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/shared/icon";
import { Photo } from "@/components/shared/photo";
import { buttonClasses } from "@/components/ui/button";
import { NeedLink } from "@/features/recruitment-request/components/need-link";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/content";

/**
 * Index interactif des expertises.
 * Desktop : liste à gauche, panneau éditorial à droite.
 * Mobile : chaque expertise se déploie sous son intitulé.
 */
export function ExpertisesExplorer({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const active = services[activeIndex];

  const select = (index: number) => {
    setActiveIndex(index);
    track("service_view", { service: services[index].slug, location: "landing" });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
      <ul className="border-t border-navy-900 lg:col-span-5">
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={service.slug} className="border-b border-line">
              <button
                type="button"
                id={`${baseId}-tab-${index}`}
                aria-expanded={isActive}
                aria-controls={`${baseId}-panel-${index}`}
                onClick={() => select(index)}
                onMouseEnter={() => window.matchMedia("(min-width: 1024px)").matches && setActiveIndex(index)}
                className="group flex w-full items-center gap-5 py-6 text-left"
              >
                <span className={cn("font-mono text-xs transition-colors", isActive ? "text-brand" : "text-muted")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl",
                    isActive ? "text-navy-900" : "text-navy-900/45 group-hover:text-navy-900",
                  )}
                >
                  {service.title}
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn(
                    "hidden h-5 w-5 shrink-0 transition-all duration-300 lg:block",
                    isActive ? "translate-x-0 text-brand opacity-100" : "-translate-x-2 opacity-0",
                  )}
                />
                <Plus aria-hidden className={cn("h-5 w-5 shrink-0 text-muted transition-transform lg:hidden", isActive && "rotate-45 text-brand")} />
              </button>

              {/* Panneau mobile */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <m.div
                    id={`${baseId}-panel-${index}`}
                    role="region"
                    aria-labelledby={`${baseId}-tab-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="pb-8">
                      <ServicePanel service={service} compact />
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Panneau desktop */}
      <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
        <div className="sticky top-32">
          <AnimatePresence mode="wait">
            <m.div
              key={active.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServicePanel service={active} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ServicePanel({ service, compact }: { service: Service; compact?: boolean }) {
  return (
    <article className="bg-white">
      <div className={cn("relative", compact ? "aspect-[16/9]" : "aspect-[16/10]")}>
        <Photo photo={service.photo} tone="navy" compact={compact} sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0" />
        <span className="absolute top-0 left-0 flex h-14 w-14 items-center justify-center bg-brand text-white">
          <Icon name={service.icon} className="h-6 w-6" />
        </span>
      </div>
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        {!compact && <h3 className="text-subtitle font-bold text-navy-900">{service.title}</h3>}
        <p className="text-lg leading-relaxed text-ink/80">{service.summary}</p>
        <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/expertises/${service.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900"
            aria-label={`En savoir plus sur : ${service.title}`}
          >
            <span className="link-underline">En savoir plus</span>
            <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <NeedLink need={service.requestNeed} location={`expertise-${service.slug}`} className={buttonClasses({ size: "md" })}>
            Exprimer ce besoin
          </NeedLink>
        </div>
      </div>
    </article>
  );
}
