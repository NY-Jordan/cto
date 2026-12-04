"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/shared/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { mainNav } from "@/content";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = mainNav.map((item) => item.href.split("#")[1]).filter(Boolean);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        // backdrop-filter rendrait le header « containing block » du panneau mobile fixe : désactivé menu ouvert.
        open
          ? "border-b border-line bg-white"
          : scrolled
            ? "border-b border-line bg-white/95 backdrop-blur-md"
            : "border-b border-transparent bg-white",
      )}
    >
      <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => {
              const isActive = active === item.href.split("#")[1];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative py-2 text-sm font-medium transition-colors hover:text-navy-900",
                      isActive ? "text-navy-900" : "text-muted",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brand transition-transform duration-500 ease-[var(--ease-editorial)]",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/#candidats" className="link-underline hidden text-sm font-semibold text-navy-900 lg:inline">
            Espace candidats
          </Link>
          <ButtonLink
            href="/#demande-recrutement"
            size="md"
            className="hidden sm:inline-flex"
            trailingIcon={<ArrowRight className="h-4 w-4" />}
            trackAs={{ cta: "parlons-de-vos-recrutements", location: "header" }}
          >
            Parlons de vos recrutements
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-navy-900 transition-colors hover:border-navy-900 xl:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-navy-900 text-white lg:top-20 xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-editorial flex min-h-full flex-col py-10">
              <ul className="flex flex-col">
                {mainNav.map((item, index) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.08, duration: 0.4 }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 text-[1.75rem] font-bold tracking-tight"
                    >
                      {item.label}
                      <span className="font-mono text-xs text-white/40">0{index + 1}</span>
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <ButtonLink
                  href="/#demande-recrutement"
                  size="lg"
                  onClick={() => setOpen(false)}
                  trailingIcon={<ArrowRight className="h-4 w-4" />}
                  trackAs={{ cta: "parlons-de-vos-recrutements", location: "menu-mobile" }}
                >
                  Parlons de vos recrutements
                </ButtonLink>
                <ButtonLink href="/#candidats" size="lg" variant="outline-inverse" onClick={() => setOpen(false)}>
                  Espace candidats
                </ButtonLink>
                <p className="mt-6 text-sm text-white/50">{siteConfig.tagline}</p>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
